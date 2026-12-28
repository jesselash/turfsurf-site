'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import ArcadeGameResult, {
  type ArcadeGameOutcome,
} from './ArcadeGameResult';
import {
  GAME_BALL_IMAGE,
  type GameOrigin,
} from './PaddleBallGame';
import { CloseIcon } from './Lightbox';

type BrickBreakerGameProps = {
  origin: GameOrigin;
  onClose: () => void;
};

type GamePhase =
  | 'launching'
  | 'controls'
  | 'ready'
  | 'playing'
  | 'finished';
type ControlMethod = 'pending' | 'tilt' | 'drag';

type Brick = {
  row: number;
  column: number;
  alive: boolean;
};

type Ball = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

type GameState = {
  width: number;
  height: number;
  paddleX: number;
  paddleVelocity: number;
  ball: Ball;
  bricks: Brick[];
  launched: boolean;
  lives: number;
  destroyed: number;
};

type DeviceOrientationConstructor = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

const LIME = '#CEFF00';
const BRICK_ROWS = 4;
const BRICK_COLUMNS = 6;
const BRICK_COUNT = BRICK_ROWS * BRICK_COLUMNS;
const STARTING_LIVES = 3;
const BALL_SIZE = 32;
const FIXED_STEP = 1 / 120;
const TILT_DEAD_ZONE = 0.25;
const MAX_TILT = 20;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getPaddleWidth(width: number) {
  return clamp(width * 0.24, 82, 104);
}

function getPaddleY(height: number) {
  return height - 66;
}

function getBaseBallSpeed(game: GameState) {
  return clamp(game.height * 0.525, 325, 438);
}

function getModeBallSpeed(game: GameState, control: ControlMethod) {
  return getBaseBallSpeed(game) * (control === 'drag' ? 1.4 : 1.19);
}

function getBrickLayout(game: GameState) {
  const sideInset = clamp(game.width * 0.06, 18, 26);
  const columnGap = clamp(game.width * 0.018, 5, 8);
  const rowGap = clamp(game.height * 0.012, 7, 11);
  const width =
    (game.width - sideInset * 2 - columnGap * (BRICK_COLUMNS - 1)) /
    BRICK_COLUMNS;
  const height = clamp(game.height * 0.025, 17, 23);
  const top = clamp(game.height * 0.14, 88, 108);

  return { sideInset, columnGap, rowGap, width, height, top };
}

function getBrickRect(game: GameState, brick: Brick) {
  const layout = getBrickLayout(game);
  return {
    x:
      layout.sideInset +
      brick.column * (layout.width + layout.columnGap),
    y: layout.top + brick.row * (layout.height + layout.rowGap),
    width: layout.width,
    height: layout.height,
  };
}

function createBricks() {
  return Array.from({ length: BRICK_COUNT }, (_, index) => ({
    row: Math.floor(index / BRICK_COLUMNS),
    column: index % BRICK_COLUMNS,
    alive: true,
  }));
}

function attachBall(game: GameState) {
  const radius = BALL_SIZE / 2;
  game.ball.x = game.paddleX + getPaddleWidth(game.width) / 2;
  game.ball.y = getPaddleY(game.height) - radius - 5;
  game.ball.vx = 0;
  game.ball.vy = 0;
}

function createGame(width: number, height: number): GameState {
  const paddleWidth = getPaddleWidth(width);
  const game: GameState = {
    width,
    height,
    paddleX: (width - paddleWidth) / 2,
    paddleVelocity: 0,
    ball: { x: 0, y: 0, vx: 0, vy: 0 },
    bricks: createBricks(),
    launched: false,
    lives: STARTING_LIVES,
    destroyed: 0,
  };
  attachBall(game);
  return game;
}

function circleHitsRect(
  ball: Ball,
  radius: number,
  rect: { x: number; y: number; width: number; height: number },
) {
  const closestX = clamp(ball.x, rect.x, rect.x + rect.width);
  const closestY = clamp(ball.y, rect.y, rect.y + rect.height);
  const distanceX = ball.x - closestX;
  const distanceY = ball.y - closestY;
  return distanceX * distanceX + distanceY * distanceY <= radius * radius;
}

function guardTrajectory(ball: Ball) {
  const speed = Math.hypot(ball.vx, ball.vy);
  if (speed === 0) return;

  const minimumHorizontal = speed * 0.12;
  const minimumVertical = speed * 0.2;
  let changed = false;

  if (Math.abs(ball.vx) < minimumHorizontal) {
    ball.vx = minimumHorizontal * (ball.vx >= 0 ? 1 : -1);
    changed = true;
  }
  if (Math.abs(ball.vy) < minimumVertical) {
    ball.vy = minimumVertical * (ball.vy >= 0 ? 1 : -1);
    changed = true;
  }

  if (changed) {
    const correctedSpeed = Math.hypot(ball.vx, ball.vy);
    ball.vx = (ball.vx / correctedSpeed) * speed;
    ball.vy = (ball.vy / correctedSpeed) * speed;
  }
}

export default function BrickBreakerGame({
  origin,
  onClose,
}: BrickBreakerGameProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameState | null>(null);
  const ballImageRef = useRef<HTMLImageElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const orientationTimeoutRef = useRef<number | null>(null);
  const orientationHandlerRef = useRef<
    ((event: DeviceOrientationEvent) => void) | null
  >(null);
  const pointerIdRef = useRef<number | null>(null);
  const phaseRef = useRef<GamePhase>('launching');
  const controlRef = useRef<ControlMethod>('pending');
  const neutralGammaRef = useRef<number | null>(null);
  const smoothedGammaRef = useRef(0);
  const tiltVelocityRef = useRef(0);
  const pausedRef = useRef(false);
  const mountedRef = useRef(true);
  const previousTimeRef = useRef(0);
  const [expanded, setExpanded] = useState(false);
  const [phase, setPhase] = useState<GamePhase>('launching');
  const [control, setControl] = useState<ControlMethod>('pending');
  const [lives, setLives] = useState(STARTING_LIVES);
  const [bricksRemaining, setBricksRemaining] = useState(BRICK_COUNT);
  const [outcome, setOutcome] = useState<ArcadeGameOutcome | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const ready = phase !== 'launching' && phase !== 'controls';

  const changePhase = useCallback((nextPhase: GamePhase) => {
    phaseRef.current = nextPhase;
    setPhase(nextPhase);
  }, []);

  const removeOrientationListener = useCallback(() => {
    const handler = orientationHandlerRef.current;
    if (handler) {
      window.removeEventListener('deviceorientation', handler);
      orientationHandlerRef.current = null;
    }
    if (orientationTimeoutRef.current !== null) {
      window.clearTimeout(orientationTimeoutRef.current);
      orientationTimeoutRef.current = null;
    }
  }, []);

  const enableDrag = useCallback(() => {
    removeOrientationListener();
    controlRef.current = 'drag';
    setControl('drag');
    neutralGammaRef.current = null;
    smoothedGammaRef.current = 0;
    tiltVelocityRef.current = 0;
    changePhase('ready');
  }, [changePhase, removeOrientationListener]);

  const enableTilt = useCallback(async () => {
    removeOrientationListener();

    const OrientationEvent = window.DeviceOrientationEvent as
      | DeviceOrientationConstructor
      | undefined;
    if (!OrientationEvent) {
      enableDrag();
      return;
    }

    try {
      if (
        OrientationEvent.requestPermission &&
        (await OrientationEvent.requestPermission()) !== 'granted'
      ) {
        if (mountedRef.current) enableDrag();
        return;
      }
    } catch {
      if (mountedRef.current) enableDrag();
      return;
    }

    if (!mountedRef.current) return;

    neutralGammaRef.current = null;
    smoothedGammaRef.current = 0;
    tiltVelocityRef.current = 0;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || !Number.isFinite(event.gamma)) return;

      if (neutralGammaRef.current === null) {
        neutralGammaRef.current = event.gamma;
        smoothedGammaRef.current = 0;
        controlRef.current = 'tilt';
        setControl('tilt');
        removeOrientationListenerTimeout();
        changePhase('ready');
        return;
      }

      const offset = event.gamma - neutralGammaRef.current;
      smoothedGammaRef.current +=
        (offset - smoothedGammaRef.current) * 0.275;
      const deadZoned =
        Math.abs(smoothedGammaRef.current) <= TILT_DEAD_ZONE
          ? 0
          : Math.sign(smoothedGammaRef.current) *
            (Math.abs(smoothedGammaRef.current) - TILT_DEAD_ZONE);
      tiltVelocityRef.current = clamp(
        deadZoned / (MAX_TILT - TILT_DEAD_ZONE),
        -1,
        1,
      );
    };
    const removeOrientationListenerTimeout = () => {
      if (orientationTimeoutRef.current !== null) {
        window.clearTimeout(orientationTimeoutRef.current);
        orientationTimeoutRef.current = null;
      }
    };

    orientationHandlerRef.current = handleOrientation;
    window.addEventListener('deviceorientation', handleOrientation, {
      passive: true,
    });
    orientationTimeoutRef.current = window.setTimeout(() => {
      if (
        mountedRef.current &&
        neutralGammaRef.current === null &&
        phaseRef.current === 'controls'
      ) {
        enableDrag();
      }
    }, 1800);
  }, [changePhase, enableDrag, removeOrientationListener]);

  useEffect(() => {
    mountedRef.current = true;
    const previousBodyOverflow = document.body.style.overflow;
    const previousBodyOverscroll = document.body.style.overscrollBehavior;
    const previousBodyTouchAction = document.body.style.touchAction;
    const previousBodyUserSelect = document.body.style.userSelect;
    const previousHtmlOverscroll =
      document.documentElement.style.overscrollBehavior;
    const scrollPosition = { x: window.scrollX, y: window.scrollY };
    const desktopMedia = window.matchMedia('(min-width: 768px)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    let firstFrame = 0;
    let secondFrame = 0;
    const ballImage = new window.Image();
    ballImage.src = GAME_BALL_IMAGE;
    ballImageRef.current = ballImage;

    setReducedMotion(motionMedia.matches);
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    document.body.style.touchAction = 'none';
    document.body.style.userSelect = 'none';
    document.documentElement.style.overscrollBehavior = 'none';
    overlayRef.current?.focus({ preventScroll: true });

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => setExpanded(true));
    });

    const transitionTimer = window.setTimeout(
      () => changePhase('controls'),
      motionMedia.matches ? 20 : 720,
    );
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    desktopMedia.addEventListener('change', handleDesktopChange);

    return () => {
      mountedRef.current = false;
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      window.clearTimeout(transitionTimer);
      removeOrientationListener();
      desktopMedia.removeEventListener('change', handleDesktopChange);
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.overscrollBehavior = previousBodyOverscroll;
      document.body.style.touchAction = previousBodyTouchAction;
      document.body.style.userSelect = previousBodyUserSelect;
      document.documentElement.style.overscrollBehavior =
        previousHtmlOverscroll;
      window.scrollTo(scrollPosition.x, scrollPosition.y);
    };
  }, [changePhase, onClose, removeOrientationListener]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const launchBall = useCallback(() => {
    const game = gameRef.current;
    if (!game || phaseRef.current !== 'ready' || game.launched) return;

    const speed = getModeBallSpeed(game, controlRef.current);
    const angle =
      -Math.PI / 2 +
      (Math.random() * 0.5 + 0.12) * (Math.random() > 0.5 ? 1 : -1);
    game.ball.vx = Math.cos(angle) * speed;
    game.ball.vy = Math.sin(angle) * speed;
    game.launched = true;
    guardTrajectory(game.ball);
    previousTimeRef.current = performance.now();
    changePhase('playing');
  }, [changePhase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const resizeCanvas = () => {
      const width = window.visualViewport?.width ?? window.innerWidth;
      const height = window.visualViewport?.height ?? window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const previousGame = gameRef.current;

      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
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
        previousGame.paddleX = clamp(
          previousGame.paddleX * xScale,
          0,
          width - getPaddleWidth(width),
        );
        if (!previousGame.launched) attachBall(previousGame);
      }
    };

    const draw = (game: GameState) => {
      const radius = BALL_SIZE / 2;
      context.clearRect(0, 0, game.width, game.height);
      context.fillStyle = 'rgba(206, 255, 0, 0.1)';
      context.strokeStyle = LIME;
      context.lineWidth = 1.5;

      for (const brick of game.bricks) {
        if (!brick.alive) continue;
        const rect = getBrickRect(game, brick);
        context.fillRect(rect.x, rect.y, rect.width, rect.height);
        context.strokeRect(rect.x, rect.y, rect.width, rect.height);
      }

      const paddleY = getPaddleY(game.height);
      const paddleWidth = getPaddleWidth(game.width);
      context.fillRect(game.paddleX, paddleY, paddleWidth, 12);
      context.strokeRect(game.paddleX, paddleY, paddleWidth, 12);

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
    };

    const finish = (nextOutcome: ArcadeGameOutcome) => {
      setOutcome(nextOutcome);
      changePhase('finished');
      pointerIdRef.current = null;
    };

    const loseBall = (game: GameState) => {
      game.lives -= 1;
      setLives(game.lives);
      game.launched = false;
      game.paddleX =
        (game.width - getPaddleWidth(game.width)) / 2;
      attachBall(game);
      if (game.lives === 0) {
        finish('lost');
      } else {
        changePhase('ready');
      }
    };

    const update = (game: GameState, delta: number) => {
      const paddleWidth = getPaddleWidth(game.width);
      const maxPaddleX = game.width - paddleWidth;

      if (controlRef.current === 'tilt') {
        const desiredVelocity =
          tiltVelocityRef.current * clamp(game.width * 1.65, 500, 760);
        game.paddleVelocity +=
          (desiredVelocity - game.paddleVelocity) *
          Math.min(1, delta * 12);
      } else {
        game.paddleVelocity = 0;
      }
      game.paddleX = clamp(
        game.paddleX + game.paddleVelocity * delta,
        0,
        maxPaddleX,
      );

      if (!game.launched) {
        attachBall(game);
        return;
      }

      const radius = BALL_SIZE / 2;
      const previousX = game.ball.x;
      const previousY = game.ball.y;
      game.ball.x += game.ball.vx * delta;
      game.ball.y += game.ball.vy * delta;

      if (game.ball.x - radius <= 0) {
        game.ball.x = radius;
        game.ball.vx = Math.abs(game.ball.vx);
      } else if (game.ball.x + radius >= game.width) {
        game.ball.x = game.width - radius;
        game.ball.vx = -Math.abs(game.ball.vx);
      }
      if (game.ball.y - radius <= 0) {
        game.ball.y = radius;
        game.ball.vy = Math.abs(game.ball.vy);
      }

      const paddleY = getPaddleY(game.height);
      const hitPaddle =
        game.ball.vy > 0 &&
        game.ball.y + radius >= paddleY &&
        previousY + radius <= paddleY + 8 &&
        game.ball.x + radius >= game.paddleX &&
        game.ball.x - radius <= game.paddleX + paddleWidth;

      if (hitPaddle) {
        const relativeHit = clamp(
          (game.ball.x - (game.paddleX + paddleWidth / 2)) /
            (paddleWidth / 2),
          -1,
          1,
        );
        const speed = Math.min(
          Math.hypot(game.ball.vx, game.ball.vy) * 1.008,
          getModeBallSpeed(game, controlRef.current) * 1.55,
        );
        const angle = relativeHit * (Math.PI / 3);
        game.ball.y = paddleY - radius - 0.5;
        game.ball.vx = Math.sin(angle) * speed;
        game.ball.vy = -Math.cos(angle) * speed;
        guardTrajectory(game.ball);
      }

      for (const brick of game.bricks) {
        if (!brick.alive) continue;
        const rect = getBrickRect(game, brick);
        if (!circleHitsRect(game.ball, radius, rect)) continue;

        const crossedHorizontalEdge =
          previousY + radius <= rect.y ||
          previousY - radius >= rect.y + rect.height;
        const crossedVerticalEdge =
          previousX + radius <= rect.x ||
          previousX - radius >= rect.x + rect.width;

        if (crossedVerticalEdge && !crossedHorizontalEdge) {
          game.ball.vx *= -1;
          game.ball.x =
            previousX < rect.x
              ? rect.x - radius - 0.5
              : rect.x + rect.width + radius + 0.5;
        } else {
          game.ball.vy *= -1;
          game.ball.y =
            previousY < rect.y
              ? rect.y - radius - 0.5
              : rect.y + rect.height + radius + 0.5;
        }

        brick.alive = false;
        game.destroyed += 1;
        const speed = Math.hypot(game.ball.vx, game.ball.vy);
        const targetSpeed = Math.min(
          getModeBallSpeed(game, controlRef.current) *
            (1 + game.destroyed * 0.04),
          getModeBallSpeed(game, controlRef.current) * 1.55,
        );
        if (targetSpeed > speed && speed > 0) {
          game.ball.vx *= targetSpeed / speed;
          game.ball.vy *= targetSpeed / speed;
        }
        guardTrajectory(game.ball);
        setBricksRemaining(BRICK_COUNT - game.destroyed);
        if (game.destroyed === BRICK_COUNT) finish('won');
        break;
      }

      if (game.ball.y - radius > game.height) loseBall(game);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.visualViewport?.addEventListener('resize', resizeCanvas);

    const handleVisibility = () => {
      pausedRef.current = document.hidden;
      previousTimeRef.current = performance.now();
    };
    document.addEventListener('visibilitychange', handleVisibility);
    pausedRef.current = document.hidden;

    let accumulator = 0;
    previousTimeRef.current = performance.now();
    const frame = (time: number) => {
      const game = gameRef.current;
      if (!game) {
        animationRef.current = window.requestAnimationFrame(frame);
        return;
      }

      const elapsed = Math.min(
        Math.max((time - previousTimeRef.current) / 1000, 0),
        0.05,
      );
      previousTimeRef.current = time;

      if (
        !pausedRef.current &&
        (phaseRef.current === 'ready' ||
          phaseRef.current === 'playing')
      ) {
        accumulator += elapsed;
        while (accumulator >= FIXED_STEP) {
          update(game, FIXED_STEP);
          accumulator -= FIXED_STEP;
          const currentPhase = phaseRef.current as GamePhase;
          if (currentPhase === 'finished') break;
        }
      } else {
        accumulator = 0;
      }

      draw(game);
      animationRef.current = window.requestAnimationFrame(frame);
    };

    animationRef.current = window.requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.visualViewport?.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (animationRef.current !== null) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, [changePhase]);

  const retry = () => {
    const bounds = canvasRef.current?.getBoundingClientRect();
    const game = createGame(
      bounds?.width ?? window.innerWidth,
      bounds?.height ?? window.innerHeight,
    );
    gameRef.current = game;
    setLives(STARTING_LIVES);
    setBricksRemaining(BRICK_COUNT);
    setOutcome(null);
    pointerIdRef.current = null;
    neutralGammaRef.current = null;
    smoothedGammaRef.current = 0;
    tiltVelocityRef.current = 0;
    changePhase('ready');
  };

  const movePaddleWithPointer = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (controlRef.current !== 'drag') return;
    const game = gameRef.current;
    if (!game) return;
    const paddleWidth = getPaddleWidth(game.width);
    game.paddleX = clamp(
      event.clientX - paddleWidth / 2,
      0,
      game.width - paddleWidth,
    );
    if (!game.launched) attachBall(game);
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (phaseRef.current !== 'ready' && phaseRef.current !== 'playing') {
      return;
    }
    pointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    movePaddleWithPointer(event);
    launchBall();
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (pointerIdRef.current === event.pointerId) {
      movePaddleWithPointer(event);
    }
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (pointerIdRef.current === event.pointerId) {
      pointerIdRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  return (
    <div
      ref={overlayRef}
      className={`brick-game ${expanded ? 'brick-game--expanded' : ''} ${ready ? 'brick-game--ready' : ''}`}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      role="dialog"
      aria-label="Turf Surf brick breaker game"
      aria-modal="true"
      tabIndex={-1}
    >
      <div className="brick-game__background" />

      <Image
        className="brick-game__intro-logo"
        src={GAME_BALL_IMAGE}
        alt=""
        width={origin.width}
        height={origin.height}
        unoptimized
        aria-hidden="true"
        draggable={false}
        style={{
          left: expanded
            ? `calc(50vw - ${BALL_SIZE / 2}px)`
            : origin.left,
          top: expanded
            ? `calc(50vh - ${BALL_SIZE / 2}px)`
            : origin.top,
          width: expanded ? BALL_SIZE : origin.width,
          height: expanded ? BALL_SIZE : origin.height,
          opacity: ready ? 0 : 1,
        }}
      />

      <canvas
        ref={canvasRef}
        className="brick-game__canvas"
        aria-label="Brick breaker playfield"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />

      {phase === 'controls' && (
        <div className="brick-game__controls" role="status" aria-live="polite">
          <Image
            src={GAME_BALL_IMAGE}
            alt=""
            width={64}
            height={64}
            unoptimized
            aria-hidden="true"
          />
          <p>
            CLEAR 24 BRICKS
            <br />
            WIN A PRIZE
          </p>
          <button type="button" onClick={enableTilt}>
            ENABLE TILT
          </button>
          <button
            className="brick-game__drag-button"
            type="button"
            onClick={enableDrag}
          >
            DRAG INSTEAD
          </button>
        </div>
      )}

      {ready && phase !== 'finished' && (
        <>
          <div className="brick-game__hud" aria-live="polite">
            <span
              className="brick-game__lives"
              aria-label={`${lives} ${lives === 1 ? 'life' : 'lives'} remaining`}
            >
              {Array.from({ length: STARTING_LIVES }, (_, index) => (
                <span
                  key={index}
                  className={
                    index < lives
                      ? 'brick-game__life brick-game__life--active'
                      : 'brick-game__life'
                  }
                  aria-hidden="true"
                />
              ))}
            </span>
            <span className="brick-game__remaining">
              {bricksRemaining} TO GO
            </span>
          </div>
          <p className="brick-game__instruction">
            {control === 'tilt' ? 'Tilt to move' : 'Drag to move'}
          </p>
          {phase === 'ready' && (
            <p className="brick-game__launch-hint" role="status">
              TAP TO LAUNCH
            </p>
          )}
        </>
      )}

      {outcome && (
        <ArcadeGameResult
          outcome={outcome}
          ballImage={GAME_BALL_IMAGE}
          onRetry={retry}
        />
      )}

      <button
        className="brick-game__close"
        type="button"
        aria-label="Close brick breaker game"
        onClick={onClose}
      >
        <CloseIcon />
      </button>

      <style jsx>{`
        .brick-game {
          --lime: ${LIME};
          position: fixed;
          inset: 0;
          z-index: 9999;
          height: 100dvh;
          overflow: hidden;
          background: transparent;
          color: var(--lime);
          outline: none;
          overscroll-behavior: none;
          touch-action: none;
          -webkit-user-select: none;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .brick-game--ready {
          background: #111;
        }

        .brick-game__background {
          position: absolute;
          inset: 0;
          background: #111;
          clip-path: circle(0 at ${origin.left + origin.width / 2}px
            ${origin.top + origin.height / 2}px);
          transition: clip-path 700ms cubic-bezier(0.65, 0, 0.35, 1);
        }

        .brick-game--expanded .brick-game__background {
          clip-path: circle(160vmax at ${origin.left + origin.width / 2}px
            ${origin.top + origin.height / 2}px);
        }

        .brick-game__intro-logo {
          position: fixed;
          z-index: 2;
          pointer-events: none;
          object-fit: contain;
          transition:
            left 700ms cubic-bezier(0.65, 0, 0.35, 1),
            top 700ms cubic-bezier(0.65, 0, 0.35, 1),
            width 700ms cubic-bezier(0.65, 0, 0.35, 1),
            height 700ms cubic-bezier(0.65, 0, 0.35, 1),
            opacity 40ms linear;
        }

        .brick-game__canvas {
          position: absolute;
          inset: 0;
          opacity: 0;
          touch-action: none;
        }

        .brick-game--ready .brick-game__canvas {
          opacity: 1;
        }

        .brick-game__close {
          position: absolute;
          top: max(12px, env(safe-area-inset-top));
          right: max(12px, env(safe-area-inset-right));
          z-index: 5;
          min-width: 44px;
          min-height: 44px;
          border: 0;
          background: transparent;
          color: var(--lime);
          padding: 0;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.1em;
          opacity: 0.65;
        }

        .brick-game__close :global(svg) {
          display: block;
          width: 24px;
          height: 24px;
          margin: auto;
        }

        .brick-game__close:hover {
          background: transparent;
          color: var(--lime);
          opacity: 1;
        }

        .brick-game__controls {
          position: absolute;
          inset: 50% auto auto 50%;
          z-index: 3;
          display: flex;
          width: min(330px, calc(100vw - 44px));
          transform: translate(-50%, -50%);
          flex-direction: column;
          align-items: center;
          gap: 16px;
          border: 1px solid var(--lime);
          background: #111;
          padding: 30px 22px;
          text-align: center;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          line-height: 1.6;
        }

        .brick-game__controls :global(img) {
          width: 64px;
          height: 64px;
        }

        .brick-game__controls button {
          width: 100%;
          min-height: 48px;
          border: 1px solid var(--lime);
          background: transparent;
          color: var(--lime);
          padding: 12px;
          font: inherit;
          letter-spacing: inherit;
        }

        .brick-game__controls button:hover {
          background: var(--lime);
          color: #111;
        }

        .brick-game__controls :global(.brick-game__drag-button) {
          min-height: 36px;
          border: 0;
          border-bottom: 1px solid currentColor;
          padding: 6px 0;
          width: auto;
          opacity: 0.65;
        }

        .brick-game__hud {
          position: absolute;
          top: max(12px, env(safe-area-inset-top));
          left: max(18px, env(safe-area-inset-left));
          right: max(18px, env(safe-area-inset-right));
          z-index: 3;
          display: grid;
          min-height: 44px;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          pointer-events: none;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 10px;
          letter-spacing: 0.12em;
        }

        .brick-game__lives {
          display: flex;
          grid-column: 1;
          gap: 6px;
          align-items: center;
        }

        .brick-game__life {
          display: block;
          width: 12px;
          height: 12px;
          border: 1.5px solid var(--lime);
          border-radius: 50%;
          opacity: 0.25;
        }

        .brick-game__life--active {
          background: rgba(206, 255, 0, 0.1);
          opacity: 1;
        }

        .brick-game__remaining {
          grid-column: 2;
        }

        .brick-game__instruction {
          position: absolute;
          bottom: max(13px, env(safe-area-inset-bottom));
          left: 50%;
          z-index: 3;
          transform: translateX(-50%);
          pointer-events: none;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.12em;
          line-height: 1;
          opacity: 0.65;
          white-space: nowrap;
          text-transform: uppercase;
        }

        .brick-game__launch-hint {
          position: absolute;
          top: 58%;
          left: 50%;
          z-index: 3;
          transform: translateX(-50%);
          pointer-events: none;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          white-space: nowrap;
        }

        .brick-game[data-reduced-motion='true']
          .brick-game__background,
        .brick-game[data-reduced-motion='true']
          .brick-game__intro-logo {
          transition-duration: 0ms;
        }

        @media (prefers-reduced-motion: reduce) {
          .brick-game__background,
          .brick-game__intro-logo {
            transition-duration: 0ms;
          }
        }
      `}</style>
    </div>
  );
}
