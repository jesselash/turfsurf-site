'use client';

import Image from 'next/image';
import TransitionLink from './TransitionLink';

export type ArcadeGameOutcome = 'won' | 'lost' | 'computer';

type ArcadeGameResultProps = {
  outcome: ArcadeGameOutcome;
  ballImage: string;
  onRetry: () => void;
};

export default function ArcadeGameResult({
  outcome,
  ballImage,
  onRetry,
}: ArcadeGameResultProps) {
  const won = outcome === 'won';

  return (
    <div
      className="arcade-result"
      role="status"
      aria-live="polite"
    >
      <p>{won ? 'YOU WIN' : outcome === 'computer' ? 'COMPUTER WIN' : 'NICE TRY'}</p>
      <Image
        src={ballImage}
        alt=""
        width={88}
        height={88}
        unoptimized
        aria-hidden="true"
      />
      <p className="arcade-result__message">
        {won ? (
          <>
            CONGRATULATIONS ON CHOOSING
            <br />
            TO HAVE A LITTLE FUN TODAY
          </>
        ) : (
          <>
            BUT IF YOU HAD FUN,
            <br />
            MAYBE YOU WIN TOO
          </>
        )}
      </p>
      {won && (
        <TransitionLink href="/contact/prize" className="arcade-result__claim">
          CLAIM PRIZE
        </TransitionLink>
      )}
      <button type="button" onClick={onRetry}>
        PLAY AGAIN
      </button>

      <style jsx>{`
        .arcade-result {
          position: absolute;
          inset: 50% auto auto 50%;
          z-index: 4;
          display: flex;
          width: min(420px, 82vw);
          transform: translate(-50%, -50%);
          flex-direction: column;
          align-items: center;
          gap: 16px;
          color: var(--lime);
          text-align: center;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.15em;
          line-height: 1.5;
        }

        .arcade-result :global(img) {
          width: 88px;
          height: 88px;
        }

        .arcade-result__message {
          margin: 2px 0 6px;
        }

        .arcade-result button {
          cursor: pointer;
          border: 0;
          border-bottom: 1px solid currentColor;
          background: transparent;
          color: inherit;
          padding: 2px 0;
          font: inherit;
          letter-spacing: inherit;
        }

        .arcade-result button:hover {
          background: transparent;
          color: var(--lime);
          opacity: 0.7;
        }

        .arcade-result :global(.arcade-result__claim) {
          display: inline-flex;
          width: min(340px, 100%);
          min-height: 48px;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--lime);
          padding: 15px 24px;
          color: var(--lime);
          font: inherit;
          letter-spacing: inherit;
          text-decoration: none;
        }

        .arcade-result :global(.arcade-result__claim:hover) {
          background: var(--lime);
          color: #111;
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
