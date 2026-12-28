'use client';

import Image from 'next/image';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import BrickBreakerGame from './BrickBreakerGame';
import PaddleBallGame, {
  GAME_BALL_IMAGE,
  type GameOrigin,
} from './PaddleBallGame';

type SiteNavProps = {
  active?: 'contact' | 'mentorship';
};

export default function SiteNav({ active }: SiteNavProps) {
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
      <nav className="flex w-full items-center justify-between px-3 py-5 md:px-10">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.svg"
            alt="Turf Surf Studio"
            width={48}
            height={48}
            className="h-12 w-auto brightness-0"
          />
        </Link>
        <div className="flex gap-4 text-xs font-semibold uppercase tracking-wide md:gap-10 md:text-sm">
          <button
            ref={gameTriggerRef}
            type="button"
            onClick={openGame}
            className="bg-transparent font-semibold uppercase tracking-wide text-black hover:bg-transparent hover:text-black"
          >
            <span className="md:hidden">PLAY</span>
            <span className="hidden md:inline">PLAY &amp; WIN</span>
          </button>
          <Link href="/" className="md:hidden">
            About
          </Link>
          <Link
            href="/mentorship"
            className={active === 'mentorship' ? 'underline' : 'hover:underline'}
          >
            Mentorship
          </Link>
          <Link
            href="/contact"
            className={`${active === 'contact' ? 'underline' : 'hover:underline'} hidden md:inline-block`}
          >
            Contact
          </Link>
        </div>
      </nav>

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
