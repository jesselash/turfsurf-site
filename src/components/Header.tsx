'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import PaddleBallGame, {
  GAME_BALL_IMAGE,
  type GameOrigin,
} from './PaddleBallGame';
import BrickBreakerGame from './BrickBreakerGame';

// Updated design with white backgrounds
export default function Header() {
  const gameTriggerRef = useRef<HTMLButtonElement>(null);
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
    });
  }, []);

  useEffect(() => {
    const ballImage = new window.Image();
    ballImage.src = GAME_BALL_IMAGE;
  }, []);

  return (
    <>
      <header className="bg-[#ccff00] text-black relative">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-3 md:px-10 py-5 w-full">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.svg"
            alt="Turf Surf Studio"
            width={48}
            height={48}
            className="h-12 w-auto brightness-0"
          />
        </Link>
        <div className="flex gap-3 md:gap-10 font-semibold text-xs md:text-sm uppercase tracking-wide">
          <button
            ref={gameTriggerRef}
            type="button"
            onClick={openGame}
            className="bg-transparent text-black font-semibold uppercase tracking-wide hover:bg-transparent hover:text-black"
          >
            <span className="md:hidden">PLAY</span>
            <span className="hidden md:inline">PLAY &amp; WIN</span>
          </button>
          <Link href="/" className="md:hidden">
            About
          </Link>
          <Link href="/mentorship">
            Mentorship
          </Link>
          <Link href="/contact" className="hidden md:inline-block">
            Contact
          </Link>
        </div>
      </nav>

      <section className="px-3 md:px-10 py-16 md:py-24 md:ml-24 md:mr-24">
        <div className="w-full">
          <div className="mb-6 text-sm uppercase font-semibold tracking-wide">
            Turf Surf Studio
          </div>
          <h1 className="text-5xl md:text-8xl font-black leading-tight w-full block">
            An amphibious design studio building brands and making cool{' '}
            <span className="relative inline-block">
              merch
              <Image
                src="/ts-spin.gif"
                alt=""
                width={80}
                height={80}
                className="absolute left-1/2 -translate-x-1/2 h-[1.1em] w-auto"
                style={{ lineHeight: 'inherit', top: '-0.9em' }}
                aria-hidden="true"
              />
            </span>
          </h1>
        </div>
      </section>

      <section className="bg-[#ffffff]">
        {/* Mobile Layout */}
        <div className="md:hidden px-3 py-12">
          <div className="flex flex-col items-center justify-center gap-6 text-center">
            <div className="flex flex-col gap-0">
              <p className="text-lg font-medium text-black leading-tight">
                Want to work together?
              </p>
              <p className="text-lg font-medium text-black leading-tight">
                Make us smile and say howdy!
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-black text-[#ccff00] px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wide whitespace-nowrap text-center w-full"
            >
              Say howdy!
            </Link>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block px-10 py-6 ml-24 mr-24">
          <div className="flex items-center justify-between gap-12">
            <p className="text-base font-medium text-black">
              Want to work together? Make us smile and say howdy!
            </p>
            <Link
              href="/contact"
              className="bg-black text-[#ccff00] px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wide whitespace-nowrap flex-shrink-0"
            >
              Say howdy!
            </Link>
          </div>
        </div>
      </section>
      </header>

      {game?.kind === 'pong' && (
        <PaddleBallGame origin={game.origin} onClose={closeGame} />
      )}
      {game?.kind === 'brick' && (
        <BrickBreakerGame origin={game.origin} onClose={closeGame} />
      )}
    </>
  );
}
