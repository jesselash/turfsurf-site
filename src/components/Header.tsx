'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import PaddleBallGame, {
  GAME_BALL_IMAGE,
  type GameOrigin,
} from './PaddleBallGame';

// Updated design with white backgrounds
export default function Header() {
  const gameTriggerRef = useRef<HTMLButtonElement>(null);
  const [gameOrigin, setGameOrigin] = useState<GameOrigin | null>(null);
  const [gameHover, setGameHover] = useState(false);

  const openGame = () => {
    const trigger = gameTriggerRef.current;
    if (!trigger || !window.matchMedia('(min-width: 768px)').matches) return;

    const { left, top, width, height } = trigger.getBoundingClientRect();
    const logoSize = 42;
    setGameOrigin({
      left: left + (width - logoSize) / 2,
      top: top + (height - logoSize) / 2,
      width: logoSize,
      height: logoSize,
    });
  };

  const closeGame = useCallback(() => {
    setGameOrigin(null);
    setGameHover(false);
    window.requestAnimationFrame(() => {
      gameTriggerRef.current?.blur();
    });
  }, []);

  useEffect(() => {
    const ballImage = new window.Image();
    ballImage.src = GAME_BALL_IMAGE;
  }, []);

  return (
    <>
      <header className="relative overflow-hidden bg-[#ccff00] text-black">
      {/* Navigation */}
      <nav className="flex w-full items-center justify-between gap-4 px-4 py-5 sm:px-10">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.svg"
            alt="Turf Surf Studio"
            width={48}
            height={48}
            className="h-12 w-auto brightness-0"
          />
        </Link>
        <div className="flex gap-5 text-sm font-semibold uppercase tracking-wide sm:gap-10">
          <Link href="/about">
            About
          </Link>
          <Link href="/mentorship">
            Mentorship
          </Link>
        </div>
      </nav>

      <section className="homepage-hero px-3 md:px-10 py-16 md:py-24 md:ml-24 md:mr-24">
        <div className="w-full">
          <div className="hero-fade mb-6 text-sm uppercase font-semibold tracking-wide">
            Turf Surf Studio
          </div>
          <h1 className="text-5xl md:text-8xl font-black leading-tight w-full block">
            <span className="hero-fade">
              An amphibious design studio focused on mentorship and making fun{' '}
            </span>
            <span className="relative inline-block">
              <span className="hero-fade">merch.</span>
              <button
                ref={gameTriggerRef}
                type="button"
                onClick={openGame}
                onMouseEnter={() => setGameHover(true)}
                onMouseLeave={() => setGameHover(false)}
                onFocus={() => setGameHover(true)}
                onBlur={() => setGameHover(false)}
                className="game-trigger group absolute left-1/2 top-[-0.9em] z-[60] hidden -translate-x-1/2 flex-col items-center bg-transparent text-black hover:bg-transparent hover:text-black md:flex"
                aria-label="Play Turf Surf game"
              >
                <span className="flex h-[1.55em] w-[1.55em] items-center justify-center">
                  <Image
                    src="/ts-spin.gif"
                    alt=""
                    width={80}
                    height={80}
                    className="h-[1.55em] w-auto"
                    aria-hidden="true"
                    unoptimized
                  />
                </span>
                <span className="coin-prompt mt-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  INSERT COIN
                </span>
              </button>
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

      <div
        className={`game-hover-wash ${gameHover ? 'game-hover-wash--active' : ''}`}
        aria-hidden="true"
      />

      {gameOrigin && (
        <PaddleBallGame origin={gameOrigin} onClose={closeGame} />
      )}
    </>
  );
}
