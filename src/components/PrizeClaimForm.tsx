'use client';

import { useState } from 'react';

const fieldClass =
  'w-full rounded-2xl border border-black/20 bg-white px-5 py-6 text-base text-dark-bg outline-none transition-colors placeholder:text-black/50 focus:border-black';

const stickerOptions = [
  {
    id: 'lime-ts',
    label: 'Lime TS sticker',
    cardClass: 'bg-[#ceff00] text-black',
    placeholder: 'STICKER 01',
  },
  {
    id: 'black-ts',
    label: 'Black TS sticker',
    cardClass: 'bg-black text-white',
    placeholder: 'STICKER 02',
  },
  {
    id: 'purple-ts-banner',
    label: 'Purple TS banner',
    cardClass: 'col-span-2 bg-[#5427f5] text-white',
    placeholder: 'STICKER 03',
  },
];

const empty = {
  name: '',
  email: '',
  address: '',
  website: '',
};

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'loading' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string };

export default function PrizeClaimForm() {
  const [formData, setFormData] = useState(empty);
  const [sticker, setSticker] = useState('');
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const isLoading = status.type === 'loading';

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!sticker) {
      setStatus({
        type: 'error',
        message: 'Pick a sticker before sending your claim.',
      });
      return;
    }

    setStatus({ type: 'loading' });
    try {
      const selectedSticker =
        stickerOptions.find((option) => option.id === sticker)?.label ??
        sticker;
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'prize',
          sticker: selectedSticker,
          ...formData,
        }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.error || 'Something went wrong. Please try again.',
        );
      }

      setFormData(empty);
      setStatus({
        type: 'success',
        message: 'Sticker claimed! Keep an eye on your inbox.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {status.type === 'success' && (
        <div
          role="status"
          className="rounded-2xl border border-black/15 bg-neon-lime/40 px-5 py-4 text-dark-bg"
        >
          {status.message}
        </div>
      )}
      {status.type === 'error' && (
        <div
          role="alert"
          className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-red-700"
        >
          {status.message}
        </div>
      )}

      <fieldset disabled={isLoading}>
        <legend className="sr-only">Choose one sticker</legend>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {stickerOptions.map((option) => {
            const selected = sticker === option.id;
            return (
              <label
                key={option.id}
                className={`cursor-pointer ${option.cardClass.includes('col-span-2') ? 'col-span-2' : ''}`}
              >
                <input
                  type="radio"
                  name="sticker"
                  value={option.id}
                  checked={selected}
                  onChange={() => {
                    setSticker(option.id);
                    if (status.type === 'error') {
                      setStatus({ type: 'idle' });
                    }
                  }}
                  className="sr-only"
                  required
                  aria-label={option.label}
                />
                <span
                  className={`flex min-h-56 items-center justify-center border-4 px-6 text-center text-base font-bold tracking-[0.12em] transition-all md:min-h-72 md:text-xl ${
                    option.cardClass
                  } ${
                    selected
                      ? 'border-black outline outline-4 outline-offset-4 outline-neon-lime'
                      : 'border-black/15 hover:border-black'
                  }`}
                >
                  {option.placeholder}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-5">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          maxLength={200}
          autoComplete="name"
          className={fieldClass}
          placeholder="Name"
          aria-label="Name"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          maxLength={200}
          autoComplete="email"
          className={fieldClass}
          placeholder="Email"
          aria-label="Email"
        />
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
          maxLength={1000}
          autoComplete="street-address"
          className={`${fieldClass} min-h-32 resize-y`}
          placeholder="Mailing address"
          aria-label="Mailing address"
        />
      </div>

      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={isLoading}
        className="self-start rounded-full bg-neon-lime px-16 py-5 text-base font-bold uppercase text-dark-bg transition-colors hover:bg-dark-bg hover:text-neon-lime disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? 'Sending...' : 'Send it!'}
      </button>
    </form>
  );
}
