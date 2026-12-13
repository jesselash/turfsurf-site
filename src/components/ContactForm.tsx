'use client';

import { useState } from 'react';

const fieldClass =
  'w-full px-5 py-6 md:py-7 bg-white text-dark-bg border border-black/15 rounded-2xl focus:outline-none focus:border-black transition-colors placeholder:text-black/50 text-base';

const empty = { name: '', email: '', favoriteColor: '', message: '', website: '' };

export default function ContactForm() {
  const [formData, setFormData] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Request failed');
      setFormData(empty);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {status === 'success' && (
        <div role="status" className="border border-black/15 rounded-2xl px-5 py-4 text-dark-bg bg-neon-lime/40">
          Message sent! We&apos;ll get back to you soon.
        </div>
      )}
      {status === 'error' && (
        <div role="alert" className="border border-red-300 rounded-2xl px-5 py-4 text-red-700 bg-red-50">
          Something went wrong. Please try again.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
        name="favoriteColor"
        value={formData.favoriteColor}
        onChange={handleChange}
        maxLength={200}
        className={fieldClass}
        placeholder="Favorite color (optional)"
        aria-label="Favorite color (optional)"
      />

      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        required
        maxLength={5000}
        className={`${fieldClass} h-80 md:h-[360px] resize-none`}
        placeholder="What kinda magic are we gonna make together?"
        aria-label="Message"
      />

      {/* Honeypot: hidden from people, bots fill it in */}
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
        disabled={status === 'loading'}
        className="w-full md:w-auto md:self-start bg-neon-lime text-dark-bg px-16 py-5 font-bold text-base uppercase rounded-full hover:bg-dark-bg hover:text-neon-lime disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Sending...' : 'Send it!'}
      </button>
    </form>
  );
}
