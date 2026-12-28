'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import BrickBreakerGame from './BrickBreakerGame';
import {
  GAME_BALL_IMAGE,
  type GameOrigin,
} from './PaddleBallGame';
import TransitionLink from './TransitionLink';

type SiteNavProps = {
  active?: 'about' | 'contact' | 'mentorship';
};

export default function SiteNav({ active }: SiteNavProps) {
  const pathname = usePathname();
  const resolvedActive =
    active ??
    (pathname === '/about'
      ? 'about'
      : pathname === '/mentorship'
        ? 'mentorship'
        : undefined);
  const gameTriggerRef = useRef<HTMLButtonElement>(null);
  const [gameOrigin, setGameOrigin] = useState<GameOrigin | null>(null);

  const openGame = () => {
    const trigger = gameTriggerRef.current;
    if (!trigger) return;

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
      <nav className="site-nav flex w-full items-center justify-between px-3 py-5 md:px-10">
        <TransitionLink
          href="/"
          className="inline-block text-sm font-semibold uppercase tracking-wide"
        >
          <Image
            src="/logo.svg"
            alt="Turf Surf Studio"
            width={32}
            height={32}
            className="h-8 w-8 brightness-0"
          />
        </TransitionLink>
        <div className="flex gap-4 text-xs font-semibold uppercase tracking-wide md:gap-10 md:text-sm">
          <button
            ref={gameTriggerRef}
            type="button"
            onClick={openGame}
            className="bg-transparent font-semibold uppercase tracking-wide text-black hover:bg-transparent hover:text-black md:hidden"
          >
            PLAY
          </button>
          <TransitionLink
            href="/about"
            className={
              resolvedActive === 'about' ? 'underline' : 'hover:underline'
            }
          >
            ABOUT
          </TransitionLink>
          <TransitionLink
            href="/mentorship"
            className={
              resolvedActive === 'mentorship'
                ? 'underline'
                : 'hover:underline'
            }
          >
            MENTORSHIP
          </TransitionLink>
        </div>
      </nav>

      {gameOrigin &&
        createPortal(
          <BrickBreakerGame origin={gameOrigin} onClose={closeGame} />,
          document.body,
        )}
    </>
  );
}
