'use client';

import Link, { type LinkProps } from 'next/link';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { usePageTransition } from './PageTransitions';

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

export default function TransitionLink({
  href,
  onClick,
  target,
  download,
  ...props
}: TransitionLinkProps) {
  const navigate = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target ||
      download ||
      typeof href !== 'string' ||
      !href.startsWith('/')
    ) {
      return;
    }

    event.preventDefault();
    navigate(href);
  };

  return (
    <Link
      {...props}
      href={href}
      target={target}
      download={download}
      onClick={handleClick}
    />
  );
}
