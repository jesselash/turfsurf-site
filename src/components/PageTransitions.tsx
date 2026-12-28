'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type ViewTransition = {
  finished: Promise<void>;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (
    update: () => void | Promise<void>,
  ) => ViewTransition;
};

const PageTransitionContext = createContext<(href: string) => void>(() => {});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

export default function PageTransitions({
  children,
  chrome,
}: {
  children: ReactNode;
  chrome: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const finishNavigationRef = useRef<(() => void) | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackNavigationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const finishNavigation = useCallback(() => {
    finishNavigationRef.current?.();
    finishNavigationRef.current = null;
    setIsTransitioning(false);

    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    if (fallbackNavigationTimerRef.current) {
      clearTimeout(fallbackNavigationTimerRef.current);
      fallbackNavigationTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    finishNavigation();
  }, [finishNavigation, pathname]);

  useEffect(() => {
    return () => {
      finishNavigation();
    };
  }, [finishNavigation]);

  const navigate = useCallback(
    (href: string) => {
      const transitionDocument = document as ViewTransitionDocument;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const destination = new URL(href, window.location.href);
      const current = new URL(window.location.href);

      if (
        prefersReducedMotion ||
        href.startsWith('#') ||
        destination.pathname === current.pathname &&
          destination.search === current.search
      ) {
        router.push(href);
        return;
      }

      finishNavigation();

      if (!transitionDocument.startViewTransition) {
        setIsTransitioning(true);
        fallbackNavigationTimerRef.current = setTimeout(() => {
          fallbackNavigationTimerRef.current = null;
          router.push(href);
        }, 175);
        return;
      }

      let completePendingNavigation: () => void = () => {};
      const navigationFinished = new Promise<void>((resolve) => {
        completePendingNavigation = resolve;
      });

      finishNavigationRef.current = completePendingNavigation;
      fallbackTimerRef.current = setTimeout(completePendingNavigation, 3000);

      transitionDocument.startViewTransition(() => {
        router.push(href);
        return navigationFinished;
      });
    },
    [finishNavigation, router],
  );

  return (
    <PageTransitionContext.Provider value={navigate}>
      {chrome}
      <div
        className="page-transition-shell"
        data-transitioning={isTransitioning ? 'true' : 'false'}
      >
        {children}
      </div>
    </PageTransitionContext.Provider>
  );
}
