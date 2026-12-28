'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import DownIcon from '../../assets/down.svg';

interface LightboxProps {
  isOpen: boolean;
  imageUrl: string;
  imageUrls?: string[];
  onClose: () => void;
}

export function CloseIcon() {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={direction === 'left' ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6'}
      />
    </svg>
  );
}

export default function Lightbox({
  isOpen,
  imageUrl,
  imageUrls = [imageUrl],
  onClose,
}: LightboxProps) {
  const startingIndex = Math.max(0, imageUrls.indexOf(imageUrl));
  const [activeIndex, setActiveIndex] = useState(startingIndex);
  const [hasSwiped, setHasSwiped] = useState(false);
  const touchStartRef = useRef<number | null>(null);
  const wheelLockedRef = useRef(false);
  const wheelEndTimerRef = useRef<number | null>(null);
  const lastImageIndex = imageUrls.length - 1;

  const move = useCallback((direction: -1 | 1) => {
    setActiveIndex((index) => Math.min(lastImageIndex, Math.max(0, index + direction)));
  }, [lastImageIndex]);

  useEffect(() => {
    if (!isOpen) return;
    setActiveIndex(startingIndex);
    setHasSwiped(false);
  }, [isOpen, startingIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        move(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        move(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, move, onClose]);

  useEffect(() => () => {
    if (wheelEndTimerRef.current !== null) {
      window.clearTimeout(wheelEndTimerRef.current);
    }
  }, []);

  if (!isOpen) return null;

  const handleDesktopWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();

    if (wheelEndTimerRef.current !== null) {
      window.clearTimeout(wheelEndTimerRef.current);
    }
    wheelEndTimerRef.current = window.setTimeout(() => {
      wheelLockedRef.current = false;
    }, 20);

    if (wheelLockedRef.current || Math.abs(event.deltaY) < 12) return;

    wheelLockedRef.current = true;
    move(event.deltaY > 0 ? 1 : -1);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#111] text-neon-lime hover:bg-[#222] hover:text-neon-lime md:bottom-auto md:right-10 md:top-10"
        aria-label="Close lightbox"
      >
        <CloseIcon />
      </button>

      <div
        onTouchStart={(event) => {
          touchStartRef.current = event.touches[0]?.clientY ?? null;
        }}
        onTouchMove={(event) => {
          const touchY = event.touches[0]?.clientY;
          if (
            touchY !== undefined
            && touchStartRef.current !== null
            && Math.abs(touchY - touchStartRef.current) > 8
          ) {
            setHasSwiped(true);
          }
        }}
        onTouchEnd={(event) => {
          const touchY = event.changedTouches[0]?.clientY;
          if (touchY !== undefined && touchStartRef.current !== null) {
            const deltaY = touchY - touchStartRef.current;
            if (Math.abs(deltaY) > 32) {
              setHasSwiped(true);
              move(deltaY < 0 ? 1 : -1);
            }
          }
          touchStartRef.current = null;
        }}
        onTouchCancel={() => {
          touchStartRef.current = null;
        }}
        className="h-[100dvh] touch-pan-x overflow-hidden md:hidden"
      >
        <div className="lightbox-desktop-image relative h-full w-full" key={imageUrls[activeIndex]}>
          <img
            src={imageUrls[activeIndex]}
            alt={`Gallery image ${activeIndex + 1} of ${imageUrls.length}`}
            className="absolute inset-0 h-full w-full object-contain"
          />
        </div>
      </div>

      {!hasSwiped && lastImageIndex > 0 && (
        <Image
          src={DownIcon}
          alt=""
          width={48}
          height={48}
          className="pointer-events-none absolute left-1/2 top-4 z-30 h-12 w-12 -translate-x-1/2 rotate-180 md:hidden"
          aria-hidden="true"
        />
      )}
      {!hasSwiped && lastImageIndex > 0 && (
        <Image
          src={DownIcon}
          alt=""
          width={48}
          height={48}
          className="pointer-events-none absolute bottom-4 left-1/2 z-30 h-12 w-12 -translate-x-1/2 md:hidden"
          aria-hidden="true"
        />
      )}

      <div
        className="hidden h-full items-center justify-center px-24 py-4 md:flex"
        onWheel={handleDesktopWheel}
      >
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={activeIndex === 0}
          className="absolute left-8 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#111] text-neon-lime hover:bg-[#222] disabled:cursor-default disabled:opacity-30"
          aria-label="Previous image"
        >
          <ArrowIcon direction="left" />
        </button>

        <div className="lightbox-desktop-image relative h-full w-full" key={imageUrls[activeIndex]}>
          <img
            src={imageUrls[activeIndex]}
            alt={`Gallery image ${activeIndex + 1} of ${imageUrls.length}`}
            className="absolute inset-0 h-full w-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => move(1)}
          disabled={activeIndex === lastImageIndex}
          className="absolute right-8 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#111] text-neon-lime hover:bg-[#222] disabled:cursor-default disabled:opacity-30"
          aria-label="Next image"
        >
          <ArrowIcon direction="right" />
        </button>

      </div>
    </div>
  );
}
