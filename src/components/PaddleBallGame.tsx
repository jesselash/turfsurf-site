'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

export type GameOrigin = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type PaddleBallGameProps = {
  origin: GameOrigin;
  onClose: () => void;
};

type Scores = {
  player: number;
  computer: number;
};

type Winner = keyof Scores;
type GamePhase = 'launching' | 'countdown' | 'playing' | 'finished';

type GameState = {
  width: number;
  height: number;
  playerY: number;
  computerY: number;
  ball: {
    x: number;
    y: number;
    vx: number;
    vy: number;
  };
  scores: Scores;
  serveAt: number | null;
  serveDirection: -1 | 1;
  winner: Winner | null;
};

const LIME = '#CEFF00';
const PADDLE_WIDTH = 16;
const BALL_SIZE = 64;
export const GAME_BALL_IMAGE = '/game-ball-64@2x.png';
const WINNING_SCORE = 5;
const MIN_BALL_SPEED_MULTIPLIER = 1.5;
const MAX_BALL_SPEED_MULTIPLIER = 3;
const BASE_MAX_BALL_SPEED = 900;
const COMPUTER_SPEED_INCREASE = 0.1;
const COMPUTER_BASELINE_MULTIPLIER =
  1 + (WINNING_SCORE - 1) * COMPUTER_SPEED_INCREASE;
const MAX_COMPUTER_DIFFICULTY_MULTIPLIER = 3;
const COMPUTER_SPEED_MULTIPLIER = 0.75;
const PADDLE_HEIGHT_DECREASE = 0.1;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getPaddleHeight(viewportHeight: number) {
  return clamp(viewportHeight * 0.13, 88, 136);
}

function getDifficultyScore(playerScore: number) {
  return playerScore + 1;
}

function getPlayerPaddleHeight(
  viewportHeight: number,
  playerScore: number,
) {
  return (
    getPaddleHeight(viewportHeight) *
    (1 -
      getDifficultyScore(playerScore) *
        PADDLE_HEIGHT_DECREASE)
  );
}

function getPaddleInset(viewportWidth: number) {
  return clamp(viewportWidth * 0.055, 42, 92);
}

function getBallSpeedMultiplier(playerScore: number) {
  const scoreProgress =
    getDifficultyScore(playerScore) /
    (WINNING_SCORE - 1);
  return (
    MIN_BALL_SPEED_MULTIPLIER +
    scoreProgress *
      (MAX_BALL_SPEED_MULTIPLIER -
        MIN_BALL_SPEED_MULTIPLIER)
  );
}

function getBallSpeed(viewportWidth: number, playerScore: number) {
  return (
    clamp(viewportWidth * 0.46, 430, 680) *
    getBallSpeedMultiplier(playerScore)
  );
}

function getMaxBallSpeed(playerScore: number) {
  return BASE_MAX_BALL_SPEED * getBallSpeedMultiplier(playerScore);
}

function getComputerSpeed(viewportHeight: number, playerScore: number) {
  const baseSpeed = clamp(viewportHeight * 0.27, 190, 290);
  const difficultyScore = getDifficultyScore(playerScore);
  const scoreProgress =
    difficultyScore / (WINNING_SCORE - 1);
  const difficultyMultiplier =
    1 +
    scoreProgress *
      (MAX_COMPUTER_DIFFICULTY_MULTIPLIER - 1);
  return (
    baseSpeed *
    COMPUTER_BASELINE_MULTIPLIER *
    (1 + difficultyScore * COMPUTER_SPEED_INCREASE) *
    difficultyMultiplier *
    COMPUTER_SPEED_MULTIPLIER
  );
}

function resetBall(game: GameState, direction: -1 | 1, delayUntil = 0) {
  game.ball.x = game.width / 2;
  game.ball.y = game.height / 2;
  game.ball.vx = 0;
  game.ball.vy = 0;
  game.serveAt = delayUntil;
  game.serveDirection = direction;

  if (delayUntil === 0) {
    serveBall(game);
  }
}

function serveBall(game: GameState) {
  const speed = getBallSpeed(game.width, game.scores.player);
  const angle = (Math.random() * 0.3 + 0.15) * (Math.random() > 0.5 ? 1 : -1);

  game.ball.vx = Math.cos(angle) * speed * game.serveDirection;
  game.ball.vy = Math.sin(angle) * speed;
  game.serveAt = null;
}

function createGame(width: number, height: number): GameState {
  const playerPaddleHeight = getPlayerPaddleHeight(height, 0);
  const computerPaddleHeight = getPaddleHeight(height);
  const game: GameState = {
    width,
    height,
    playerY: (height - playerPaddleHeight) / 2,
    computerY: (height - computerPaddleHeight) / 2,
    ball: { x: width / 2, y: height / 2, vx: 0, vy: 0 },
    scores: { player: 0, computer: 0 },
    serveAt: null,
    serveDirection: 1,
    winner: null,
  };

  resetBall(game, 1);
  return game;
}

export default function PaddleBallGame({
  origin,
  onClose,
}: PaddleBallGameProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameState | null>(null);
  const ballImageRef = useRef<HTMLImageElement | null>(null);
  const keysRef = useRef({ up: false, down: false });
  const pointerYRef = useRef<number | null>(null);
  const animationRef = useRef<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [phase, setPhase] = useState<GamePhase>('launching');
  const [countdown, setCountdown] = useState(3);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scores, setScores] = useState<Scores>({ player: 0, computer: 0 });
  const [winner, setWinner] = useState<Winner | null>(null);
  const ready = phase !== 'launching';

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const scrollPosition = { x: window.scrollX, y: window.scrollY };
    const desktopMedia = window.matchMedia('(min-width: 768px)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const shouldReduceMotion = motionMedia.matches;
    let firstFrame = 0;
    let secondFrame = 0;

    setReducedMotion(shouldReduceMotion);
    document.body.style.overflow = 'hidden';
    overlayRef.current?.focus({ preventScroll: true });

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => setExpanded(true));
    });

    const startTimer = window.setTimeout(
      () => setPhase('countdown'),
      shouldReduceMotion ? 20 : 360,
    );

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (!event.matches) onClose();
    };
    desktopMedia.addEventListener('change', handleDesktopChange);

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      window.clearTimeout(startTimer);
      desktopMedia.removeEventListener('change', handleDesktopChange);
      document.body.style.overflow = previousOverflow;
      window.scrollTo(scrollPosition.x, scrollPosition.y);
    };
  }, [onClose]);

  useEffect(() => {
    if (phase !== 'countdown') return;

    setCountdown(3);
    let secondsRemaining = 3;
    const timer = window.setInterval(() => {
      secondsRemaining -= 1;
      if (secondsRemaining === 0) {
        window.clearInterval(timer);
        setPhase('playing');
        return;
      }

      setCountdown(secondsRemaining);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        keysRef.current[event.key === 'ArrowUp' ? 'up' : 'down'] = true;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        keysRef.current[event.key === 'ArrowUp' ? 'up' : 'down'] = false;
      }
    };

    const releaseKeys = () => {
      keysRef.current.up = false;
      keysRef.current.down = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', releaseKeys);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', releaseKeys);
    };
  }, [onClose]);

  const draw = useCallback(
    (
      context: CanvasRenderingContext2D,
      game: GameState,
      showBall: boolean,
    ) => {
      const playerPaddleHeight = getPlayerPaddleHeight(
        game.height,
        game.scores.player,
      );
      const computerPaddleHeight = getPaddleHeight(game.height);
      const inset = getPaddleInset(game.width);
      const radius = BALL_SIZE / 2;

      context.clearRect(0, 0, game.width, game.height);
      context.fillStyle = 'rgba(206, 255, 0, 0.1)';
      context.strokeStyle = LIME;
      context.lineWidth = 2;

      context.fillRect(
        inset,
        game.playerY,
        PADDLE_WIDTH,
        playerPaddleHeight,
      );
      context.strokeRect(
        inset,
        game.playerY,
        PADDLE_WIDTH,
        playerPaddleHeight,
      );
      context.fillRect(
        game.width - inset - PADDLE_WIDTH,
        game.computerY,
        PADDLE_WIDTH,
        computerPaddleHeight,
      );
      context.strokeRect(
        game.width - inset - PADDLE_WIDTH,
        game.computerY,
        PADDLE_WIDTH,
        computerPaddleHeight,
      );

      if (!showBall) return;

      const ballImage = ballImageRef.current;
      if (ballImage?.complete && ballImage.naturalWidth > 0) {
        context.drawImage(
          ballImage,
          game.ball.x - radius,
          game.ball.y - radius,
          BALL_SIZE,
          BALL_SIZE,
        );
      }
    },
    [],
  );

  useEffect(() => {
    if (phase === 'launching' || phase === 'finished') return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const previousGame = gameRef.current;

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      if (!previousGame) {
        gameRef.current = createGame(width, height);
      } else {
        const xScale = width / previousGame.width;
        const yScale = height / previousGame.height;
        previousGame.width = width;
        previousGame.height = height;
        previousGame.ball.x *= xScale;
        previousGame.ball.y *= yScale;
        previousGame.playerY = clamp(
          previousGame.playerY * yScale,
          0,
          height -
            getPlayerPaddleHeight(height, previousGame.scores.player),
        );
        previousGame.computerY = clamp(
          previousGame.computerY * yScale,
          0,
          height - getPaddleHeight(height),
        );
      }

      const resizedGame = gameRef.current;
      if (resizedGame) draw(context, resizedGame, phase === 'playing');
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const ballImage = new window.Image();
    ballImage.src = GAME_BALL_IMAGE;
    ballImageRef.current = ballImage;

    let previousTime = performance.now();

    const frame = (time: number) => {
      const game = gameRef.current;
      if (!game || game.winner) return;

      const delta = Math.min((time - previousTime) / 1000, 0.032);
      previousTime = time;
      const playerPaddleHeight = getPlayerPaddleHeight(
        game.height,
        game.scores.player,
      );
      const computerPaddleHeight = getPaddleHeight(game.height);
      const inset = getPaddleInset(game.width);
      const maxPlayerY = game.height - playerPaddleHeight;
      const maxComputerY = game.height - computerPaddleHeight;
      const radius = BALL_SIZE / 2;
      const keyboardDirection =
        Number(keysRef.current.down) - Number(keysRef.current.up);

      if (phase === 'playing') {
        if (pointerYRef.current !== null) {
          game.playerY = clamp(
            pointerYRef.current - playerPaddleHeight / 2,
            0,
            maxPlayerY,
          );
        } else {
          game.playerY = clamp(
            game.playerY + keyboardDirection * 640 * delta,
            0,
            maxPlayerY,
          );
        }

        const computerCenter = game.computerY + computerPaddleHeight / 2;
        const trackingTarget =
          game.ball.vx > 0 ? game.ball.y : game.height / 2;
        const computerDifference = trackingTarget - computerCenter;
        const computerStep = Math.min(
          Math.abs(computerDifference),
          getComputerSpeed(game.height, game.scores.player) * delta,
        );
        game.computerY = clamp(
          game.computerY + Math.sign(computerDifference) * computerStep,
          0,
          maxComputerY,
        );

        if (game.serveAt !== null) {
          if (time >= game.serveAt) serveBall(game);
        } else {
          game.ball.x += game.ball.vx * delta;
          game.ball.y += game.ball.vy * delta;

          if (game.ball.y - radius <= 0) {
            game.ball.y = radius;
            game.ball.vy = Math.abs(game.ball.vy);
          } else if (game.ball.y + radius >= game.height) {
            game.ball.y = game.height - radius;
            game.ball.vy = -Math.abs(game.ball.vy);
          }

          const hitsPaddle = (
            paddleX: number,
            paddleY: number,
            paddleHeight: number,
          ) =>
            game.ball.x + radius >= paddleX &&
            game.ball.x - radius <= paddleX + PADDLE_WIDTH &&
            game.ball.y + radius >= paddleY &&
            game.ball.y - radius <= paddleY + paddleHeight;

          if (
            game.ball.vx < 0 &&
            hitsPaddle(inset, game.playerY, playerPaddleHeight)
          ) {
            const relativeHit = clamp(
              (game.ball.y - (game.playerY + playerPaddleHeight / 2)) /
                (playerPaddleHeight / 2),
              -1,
              1,
            );
            const speed = Math.min(
              Math.hypot(game.ball.vx, game.ball.vy) * 1.035,
              getMaxBallSpeed(game.scores.player),
            );
            const angle = relativeHit * (Math.PI / 3);
            game.ball.x = inset + PADDLE_WIDTH + radius;
            game.ball.vx = Math.cos(angle) * speed;
            game.ball.vy = Math.sin(angle) * speed;
          } else {
            const computerX = game.width - inset - PADDLE_WIDTH;
            if (
              game.ball.vx > 0 &&
              hitsPaddle(
                computerX,
                game.computerY,
                computerPaddleHeight,
              )
            ) {
              const relativeHit = clamp(
                (game.ball.y -
                  (game.computerY + computerPaddleHeight / 2)) /
                  (computerPaddleHeight / 2),
                -1,
                1,
              );
              const speed = Math.min(
                Math.hypot(game.ball.vx, game.ball.vy) * 1.035,
                getMaxBallSpeed(game.scores.player),
              );
              const angle = relativeHit * (Math.PI / 3);
              game.ball.x = computerX - radius;
              game.ball.vx = -Math.cos(angle) * speed;
              game.ball.vy = Math.sin(angle) * speed;
            }
          }

          const scoringSide =
            game.ball.x + radius < 0
              ? 'computer'
              : game.ball.x - radius > game.width
                ? 'player'
                : null;

          if (scoringSide) {
            const previousPlayerPaddleHeight = playerPaddleHeight;
            game.scores[scoringSide] += 1;
            const nextScores = { ...game.scores };
            setScores(nextScores);

            if (scoringSide === 'player') {
              const nextPlayerPaddleHeight = getPlayerPaddleHeight(
                game.height,
                game.scores.player,
              );
              game.playerY = clamp(
                game.playerY +
                  (previousPlayerPaddleHeight -
                    nextPlayerPaddleHeight) /
                    2,
                0,
                game.height - nextPlayerPaddleHeight,
              );
            }

            if (nextScores[scoringSide] === WINNING_SCORE) {
              game.winner = scoringSide;
              setWinner(scoringSide);
              setPhase('finished');
            } else {
              resetBall(
                game,
                scoringSide === 'player' ? 1 : -1,
                time + 650,
              );
            }
          }
        }
      }

      draw(context, game, phase === 'playing');
      if (!game.winner) {
        animationRef.current = window.requestAnimationFrame(frame);
      }
    };

    animationRef.current = window.requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current !== null) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, [draw, phase]);

  const rematch = () => {
    const game = createGame(window.innerWidth, window.innerHeight);
    gameRef.current = game;
    pointerYRef.current = null;
    keysRef.current = { up: false, down: false };
    setCountdown(3);
    setScores({ player: 0, computer: 0 });
    setWinner(null);
    setPhase('countdown');
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    pointerYRef.current = event.clientY;
  };

  const handleKeyMove = () => {
    pointerYRef.current = null;
  };

  return (
    <div
      ref={overlayRef}
      className={`paddle-game ${expanded ? 'paddle-game--expanded' : ''} ${ready ? 'paddle-game--ready' : ''}`}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      role="dialog"
      aria-label="Turf Surf paddle ball game"
      aria-modal="true"
      tabIndex={-1}
      onPointerMove={handlePointerMove}
      onKeyDown={handleKeyMove}
    >
      <div className="paddle-game__background" />

      <Image
        className="paddle-game__intro-logo"
        src={GAME_BALL_IMAGE}
        alt=""
        width={origin.width}
        height={origin.height}
        unoptimized
        aria-hidden="true"
        draggable={false}
        style={{
          left: expanded ? `calc(50vw - ${BALL_SIZE / 2}px)` : origin.left,
          top: expanded ? `calc(50vh - ${BALL_SIZE / 2}px)` : origin.top,
          width: expanded ? BALL_SIZE : origin.width,
          height: expanded ? BALL_SIZE : origin.height,
          opacity: ready ? 0 : 1,
        }}
      />

      <canvas ref={canvasRef} className="paddle-game__canvas" aria-hidden="true" />

      <div
        className={`paddle-game__divider ${ready ? 'paddle-game__divider--visible' : ''}`}
        aria-hidden="true"
      />

      {phase === 'countdown' && (
        <div className="paddle-game__welcome" role="status" aria-live="polite">
          <span className="paddle-game__countdown">{countdown}</span>
          <p>
            Score 5 points
            <br />
            Win a prize
          </p>
        </div>
      )}

      <div
        className={`paddle-game__score ${phase === 'playing' || phase === 'finished' ? 'paddle-game__score--visible' : ''}`}
        aria-live="polite"
        aria-label={`Score: player ${scores.player}, computer ${scores.computer}`}
      >
        <span>{scores.player}</span>
        <span>{scores.computer}</span>
      </div>

      {winner && (
        <div
          className="paddle-game__winner"
          role="status"
          style={{
            position: 'absolute',
            inset: '50% auto auto 50%',
            zIndex: 4,
            display: 'flex',
            width: 'min(420px, 82vw)',
            transform: 'translate(-50%, -50%)',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            textAlign: 'center',
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.15em',
            lineHeight: 1.5,
          }}
        >
          <p>{winner === 'player' ? 'YOU WIN' : 'COMPUTER WIN'}</p>
          <Image
            src={GAME_BALL_IMAGE}
            alt=""
            width={88}
            height={88}
            unoptimized
            aria-hidden="true"
          />
          <p className="paddle-game__winner-message">
            {winner === 'player' ? (
              <>
                CONGRATULATIONS ON CHOOSING
                <br />
                TO HAVE A LITTLE FUN TODAY
              </>
            ) : (
              <>
                BUT IF YOU HAD FUN,
                <br />
                MAYBE YOU WIN TOO
              </>
            )}
          </p>
          {winner === 'player' && (
            <Link
              href="/contact/prize"
              className="paddle-game__claim"
            >
              CLAIM PRIZE
            </Link>
          )}
          <button type="button" onClick={rematch}>
            PLAY AGAIN
          </button>
        </div>
      )}

      <p
        className={`paddle-game__hint ${ready ? 'paddle-game__hint--visible' : ''}`}
        style={{
          position: 'absolute',
          bottom: 22,
          left: '50%',
          zIndex: 3,
          transform: 'translateX(-50%)',
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          fontSize: 9,
          fontWeight: 500,
          letterSpacing: '0.12em',
          lineHeight: 1,
          opacity: ready ? 1 : 0,
          whiteSpace: 'nowrap',
        }}
      >
        PRESS ESC TO EXIT
      </p>

      <style jsx>{`
        .paddle-game {
          --lime: ${LIME};
          position: fixed;
          inset: 0;
          z-index: 9999;
          overflow: hidden;
          color: var(--lime);
          outline: none;
          cursor: crosshair;
          background: transparent;
        }

        .paddle-game--ready {
          background: #111;
        }

        .paddle-game__background {
          position: absolute;
          inset: 0;
          background: #111;
          clip-path: circle(0 at ${origin.left + origin.width / 2}px
            ${origin.top + origin.height / 2}px);
          transition: clip-path 350ms cubic-bezier(0.65, 0, 0.35, 1);
        }

        .paddle-game--expanded .paddle-game__background {
          clip-path: circle(160vmax at ${origin.left + origin.width / 2}px
            ${origin.top + origin.height / 2}px);
        }

        .paddle-game__intro-logo {
          position: fixed;
          z-index: 2;
          pointer-events: none;
          object-fit: contain;
          transition:
            left 350ms cubic-bezier(0.65, 0, 0.35, 1),
            top 350ms cubic-bezier(0.65, 0, 0.35, 1),
            width 350ms cubic-bezier(0.65, 0, 0.35, 1),
            height 350ms cubic-bezier(0.65, 0, 0.35, 1),
            opacity 40ms linear;
        }

        .paddle-game__canvas {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 40ms linear;
        }

        .paddle-game__divider {
          position: absolute;
          top: 0;
          bottom: 43px;
          left: 50%;
          z-index: 1;
          width: 12px;
          transform: translateX(-50%);
          background: repeating-linear-gradient(
            to bottom,
            rgba(206, 255, 0, 0.1) 0 32px,
            transparent 32px 64px
          );
          opacity: 0;
        }

        .paddle-game__divider--visible {
          opacity: 1;
        }

        .paddle-game__welcome {
          position: absolute;
          top: 50%;
          left: 50%;
          z-index: 3;
          display: flex;
          width: min(344px, calc(100vw - 180px));
          min-height: 384px;
          transform: translate(-50%, -50%);
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--lime);
          background: #111;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          text-align: center;
        }

        .paddle-game__countdown {
          display: block;
          margin-bottom: 44px;
          font-size: 96px;
          font-weight: 300;
          line-height: 1;
        }

        .paddle-game__welcome p {
          font-size: 22px;
          font-weight: 400;
          letter-spacing: 0.08em;
          line-height: 1.15;
        }

        .paddle-game__score {
          position: absolute;
          top: 28px;
          left: 50%;
          z-index: 3;
          display: flex;
          gap: clamp(120px, 22vw, 360px);
          transform: translateX(-50%);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: clamp(28px, 3.5vw, 52px);
          font-weight: 400;
          line-height: 1;
          opacity: 0;
        }

        .paddle-game__canvas,
        .paddle-game__score,
        .paddle-game__hint {
          pointer-events: none;
        }

        .paddle-game__score--visible,
        .paddle-game__hint--visible {
          opacity: 1;
        }

        .paddle-game--ready .paddle-game__canvas {
          opacity: 1;
        }

        .paddle-game__winner {
          position: absolute;
          inset: 50% auto auto 50%;
          z-index: 4;
          display: flex;
          width: min(420px, 82vw);
          transform: translate(-50%, -50%);
          flex-direction: column;
          align-items: center;
          gap: 16px;
          text-align: center;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.15em;
          line-height: 1.5;
        }

        .paddle-game__winner img {
          width: 88px;
          height: 88px;
        }

        .paddle-game__winner-message {
          margin: 2px 0 6px;
        }

        .paddle-game__winner button {
          cursor: pointer;
          border: 0;
          border-bottom: 1px solid currentColor;
          background: transparent;
          color: inherit;
          padding: 2px 0;
          font: inherit;
          letter-spacing: inherit;
        }

        .paddle-game__winner button:hover {
          background: transparent;
          color: var(--lime);
          opacity: 0.7;
        }

        .paddle-game__winner .paddle-game__claim {
          display: inline-flex;
          min-width: 340px;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--lime);
          padding: 15px 24px;
          color: var(--lime);
          font: inherit;
          letter-spacing: inherit;
          text-decoration: none;
        }

        .paddle-game__winner .paddle-game__claim:hover {
          background: var(--lime);
          color: #111;
          opacity: 1;
        }

        .paddle-game__hint {
          position: absolute;
          bottom: 22px;
          left: 50%;
          z-index: 3;
          transform: translateX(-50%);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.12em;
          line-height: 1;
          opacity: 0;
          white-space: nowrap;
        }

        .paddle-game[data-reduced-motion='true'] .paddle-game__background,
        .paddle-game[data-reduced-motion='true'] .paddle-game__intro-logo,
        .paddle-game[data-reduced-motion='true'] .paddle-game__canvas {
          transition-duration: 0ms;
        }

        @media (prefers-reduced-motion: reduce) {
          .paddle-game__background,
          .paddle-game__intro-logo,
          .paddle-game__canvas {
            transition-duration: 0ms;
          }
        }
      `}</style>
    </div>
  );
}
