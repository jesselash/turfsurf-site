'use client';

import { useState } from 'react';
import Image from 'next/image';

const fieldClass =
  'w-full rounded-2xl border border-black/20 bg-white px-5 py-6 text-base text-dark-bg outline-none transition-colors placeholder:text-black/50 focus:border-black';

const stickerOptions = [
  {
    id: 'you-work-i-ride',
    label: 'You work, I ride sticker',
    src: '/stickers/you-work-I-ride.webp',
    width: 2400,
    height: 900,
    layoutClass:
      'col-span-2 mx-auto w-full rotate-[-4deg] md:col-span-7',
  },
  {
    id: 'turf-surf',
    label: 'Turf Surf sticker',
    src: '/stickers/turf-surf.webp',
    width: 852,
    height: 852,
    layoutClass:
      'col-span-2 mx-auto w-2/3 rotate-[4deg] md:col-span-4 md:col-start-9 md:w-[300px]',
  },
  {
    id: 'melt-ice',
    label: 'Melt ICE sticker',
    src: '/stickers/melt-ice.webp',
    width: 1800,
    height: 1800,
    layoutClass:
      'col-span-1 mx-auto w-full rotate-[-3deg] scale-[1.55] md:col-span-3 md:w-[300px] md:scale-100',
  },
  {
    id: 'you-work-i-surf',
    label: 'You work, I surf sticker',
    src: '/stickers/you-work-I-surf.webp',
    width: 2400,
    height: 900,
    layoutClass:
      'col-span-2 mx-auto w-full rotate-[3deg] md:col-span-8 md:col-start-5',
  },
  {
    id: 'coexist',
    label: 'Coexist sticker',
    src: '/stickers/coexist.jpg',
    width: 2400,
    height: 750,
    layoutClass:
      'col-span-2 mx-auto w-[70%] rotate-[-1.5deg] md:col-span-10 md:col-start-2',
  },
];

const states = [
  'AL',
  'AK',
  'AZ',
  'AR',
  'CA',
  'CO',
  'CT',
  'DE',
  'FL',
  'GA',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY',
  'DC',
  'AA',
  'AE',
  'AP',
];

const empty = {
  name: '',
  email: '',
  address: '',
  city: '',
  state: '',
  zip: '',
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
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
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
        <div className="grid grid-cols-2 items-center gap-x-5 gap-y-10 py-6 md:grid-cols-12 md:gap-x-8 md:gap-y-14 md:py-10">
          {stickerOptions.map((option) => {
            const selected = sticker === option.id;
            return (
              <label
                key={option.id}
                className={`group cursor-pointer transition-opacity duration-300 ${option.layoutClass} ${
                  sticker && !selected ? 'opacity-20' : 'opacity-100'
                }`}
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
                <Image
                  src={option.src}
                  alt={option.label}
                  width={option.width}
                  height={option.height}
                  className="h-auto w-full transition-transform duration-200 group-hover:scale-[1.02] group-focus-within:outline group-focus-within:outline-4 group-focus-within:outline-offset-4 group-focus-within:outline-neon-lime group-has-[:checked]:scale-[1.02]"
                  style={{
                    filter:
                      'drop-shadow(0 0 10.798px rgba(0, 0, 0, 0.10)) drop-shadow(0 2.7px 2.7px rgba(0, 0, 0, 0.25))',
                  }}
                />
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
        </div>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
          maxLength={500}
          autoComplete="street-address"
          className={fieldClass}
          placeholder="Address"
          aria-label="Address"
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_160px_180px]">
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            maxLength={200}
            autoComplete="address-level2"
            className={fieldClass}
            placeholder="City"
            aria-label="City"
          />
          <div className="relative">
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              autoComplete="address-level1"
              className={`${fieldClass} appearance-none rounded-2xl pr-12 ${
                formData.state ? 'text-dark-bg' : ''
              }`}
              style={
                formData.state ? undefined : { color: 'rgba(0, 0, 0, 0.5)' }
              }
              aria-label="State"
            >
              <option value="" disabled>
                State
              </option>
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-current"
            >
              <path d="m5 7.5 5 5 5-5" strokeWidth="1.5" />
            </svg>
          </div>
          <input
            type="text"
            name="zip"
            value={formData.zip}
            onChange={handleChange}
            required
            maxLength={10}
            inputMode="numeric"
            autoComplete="postal-code"
            className={fieldClass}
            placeholder="ZIP"
            aria-label="ZIP"
          />
        </div>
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
