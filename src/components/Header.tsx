'use client';

import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import BrickBreakerGame from './BrickBreakerGame';
import PaddleBallGame, {
  GAME_BALL_IMAGE,
  type GameOrigin,
} from './PaddleBallGame';
import TransitionLink from './TransitionLink';

export default function Header() {
  const gameTriggerRef = useRef<HTMLButtonElement>(null);
  const [gameHover, setGameHover] = useState(false);
  const [game, setGame] = useState<{
    kind: 'pong' | 'brick';
    origin: GameOrigin;
  } | null>(null);

  const openGame = () => {
    const trigger = gameTriggerRef.current;
    if (!trigger) return;

    const { left, top, width, height } = trigger.getBoundingClientRect();
    const logoSize = 42;
    setGame({
      kind: window.matchMedia('(min-width: 768px)').matches
        ? 'pong'
        : 'brick',
      origin: {
        left: left + (width - logoSize) / 2,
        top: top + (height - logoSize) / 2,
        width: logoSize,
        height: logoSize,
      },
    });
  };

  const closeGame = useCallback(() => {
    setGame(null);
    window.requestAnimationFrame(() => {
      gameTriggerRef.current?.focus({ preventScroll: true });
      setGameHover(false);
    });
  }, []);

  useEffect(() => {
    const ballImage = new window.Image();
    ballImage.src = GAME_BALL_IMAGE;
  }, []);

  return (
    <>
      <header className="relative bg-[#ccff00] text-black">
        <section className="px-3 pb-16 pt-24 md:ml-24 md:mr-24 md:px-10 md:pb-44 md:pt-[208px]">
          <div className="w-full">
            <h1 className="block w-full text-5xl font-black leading-tight md:text-8xl">
              An amphibious design studio building brands and making{' '}
              <span className="relative inline-block">
                cool
                <button
                  ref={gameTriggerRef}
                  type="button"
                  onClick={openGame}
                  onMouseEnter={() => setGameHover(true)}
                  onMouseLeave={() => setGameHover(false)}
                  onFocus={() => setGameHover(true)}
                  onBlur={() => setGameHover(false)}
                  className="group absolute left-1/2 top-1/2 z-[60] flex -translate-x-1/2 -translate-y-1/2 items-center bg-transparent text-black hover:bg-transparent hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  aria-label="Play Turf Surf game"
                >
                  <Image
                    src="/ts-chrome.gif"
                    alt=""
                    width={275}
                    height={275}
                    className="h-auto w-60 max-w-none shrink-0 md:w-[240px]"
                    aria-hidden="true"
                    unoptimized
                  />
                  <span
                    className={`coin-prompt absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 transition-opacity md:block ${
                      gameHover ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    INSERT COIN
                  </span>
                </button>
              </span>{' '}
              merch.
            </h1>
          </div>
        </section>

        <section className="bg-white">
          <div className="px-3 py-12 md:hidden">
            <div className="flex flex-col items-center justify-center gap-6 text-center">
              <div className="flex flex-col gap-0">
                <p className="text-lg font-medium leading-tight text-black">
                  Want to work together?
                </p>
                <p className="text-lg font-medium leading-tight text-black">
                  Make us smile and say howdy!
                </p>
              </div>
              <TransitionLink
                href="/contact"
                className="w-full whitespace-nowrap rounded-full bg-black px-8 py-3 text-center text-sm font-semibold uppercase tracking-wide text-[#ccff00]"
              >
                Say howdy!
              </TransitionLink>
            </div>
          </div>

          <div className="ml-24 mr-24 hidden px-10 pb-0 pt-20 md:block">
            <div className="flex items-center justify-between gap-12">
              <p className="text-[20px] font-medium text-black">
                Want to work together?
                Make us smile and say howdy!
              </p>
              <TransitionLink
                href="/contact"
                className="flex-shrink-0 whitespace-nowrap rounded-full bg-black px-8 py-3 text-sm font-semibold uppercase tracking-wide text-[#ccff00]"
              >
                Say howdy!
              </TransitionLink>
            </div>
          </div>
        </section>
      </header>

      <div
        className={`game-hover-wash ${gameHover ? 'game-hover-wash--active' : ''}`}
        aria-hidden="true"
      />

      {game &&
        createPortal(
          game.kind === 'pong' ? (
            <PaddleBallGame origin={game.origin} onClose={closeGame} />
          ) : (
            <BrickBreakerGame origin={game.origin} onClose={closeGame} />
          ),
          document.body,
        )}
    </>
  );
}
