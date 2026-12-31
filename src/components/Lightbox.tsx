'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetFrameRef = useRef<number | null>(null);
  const touchStartRef = useRef<number | null>(null);
  const isResettingScrollRef = useRef(false);
  const wheelLockedRef = useRef(false);
  const wheelEndTimerRef = useRef<number | null>(null);
  const lastImageIndex = imageUrls.length - 1;
  const visibleStart = Math.max(0, Math.min(lastImageIndex - 2, activeIndex - 1));
  const visibleUrls = imageUrls.slice(visibleStart, visibleStart + 3);

  const move = useCallback((direction: -1 | 1) => {
    setActiveIndex((index) => Math.min(lastImageIndex, Math.max(0, index + direction)));
  }, [lastImageIndex]);

  useLayoutEffect(() => {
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

  useLayoutEffect(() => {
    if (
      !isOpen ||
      !mobileTrackRef.current ||
      !window.matchMedia('(max-width: 767px)').matches
    ) {
      return;
    }

    const track = mobileTrackRef.current;
    const slideHeight = track.clientHeight - 80;
    track.style.scrollBehavior = 'auto';
    isResettingScrollRef.current = true;
    track.scrollTop = (activeIndex - visibleStart) * slideHeight;
    resetFrameRef.current = window.requestAnimationFrame(() => {
      track.style.scrollBehavior = '';
      isResettingScrollRef.current = false;
      resetFrameRef.current = null;
    });
  }, [activeIndex, isOpen, visibleStart]);

  useEffect(() => () => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    if (resetFrameRef.current !== null) {
      window.cancelAnimationFrame(resetFrameRef.current);
    }
    if (wheelEndTimerRef.current !== null) {
      window.clearTimeout(wheelEndTimerRef.current);
    }
  }, []);

  if (!isOpen) return null;

  const handleMobileScroll = () => {
    if (isResettingScrollRef.current) return;
    const track = mobileTrackRef.current;
    if (!track) return;

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = setTimeout(() => {
      scrollTimerRef.current = null;
      const slideHeight = track.clientHeight - 80;
      const visibleIndex = Math.round(track.scrollTop / slideHeight);
      const nextIndex = Math.min(
        lastImageIndex,
        Math.max(0, visibleStart + visibleIndex),
      );
      if (nextIndex !== activeIndex) {
        setActiveIndex(nextIndex);
      }
    }, 90);
  };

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
        ref={mobileTrackRef}
        onScroll={handleMobileScroll}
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
        onTouchEnd={() => {
          touchStartRef.current = null;
        }}
        onTouchCancel={() => {
          touchStartRef.current = null;
        }}
        className="lightbox-mobile-track h-[100dvh] snap-y snap-mandatory overflow-y-auto overscroll-y-contain md:hidden"
      >
        {visibleUrls.map((url, localIndex) => {
          const index = visibleStart + localIndex;
          const isActive = index === activeIndex;
          return (
            <div
              key={url}
              className="relative flex h-[calc(100dvh-80px)] snap-start snap-always items-center justify-center overflow-hidden"
              aria-current={isActive ? 'true' : undefined}
            >
              <div
                className={`relative h-full transition-[width,transform,opacity] duration-300 ease-out ${
                  isActive
                    ? 'w-full scale-100 opacity-100'
                    : 'w-[calc(100%-32px)] scale-95 opacity-60'
                }`}
              >
                <img
                  src={url}
                  alt={`Gallery image ${index + 1} of ${imageUrls.length}`}
                  className="absolute inset-0 h-full w-full object-contain"
                  loading={isActive ? 'eager' : 'lazy'}
                />
              </div>
            </div>
          );
        })}
      </div>

      {!hasSwiped && activeIndex > 0 && (
        <Image
          src={DownIcon}
          alt=""
          width={48}
          height={48}
          className="pointer-events-none absolute left-1/2 top-4 z-30 h-12 w-12 -translate-x-1/2 rotate-180 md:hidden"
          aria-hidden="true"
        />
      )}
      {!hasSwiped && activeIndex < lastImageIndex && (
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
