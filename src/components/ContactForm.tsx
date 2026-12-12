'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    favoriteColor: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: '', email: '', favoriteColor: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitted && (
        <div className="bg-neon-lime/10 border border-neon-lime text-neon-lime px-4 py-3 rounded">
          ✓ Message sent successfully! We&apos;ll get back to you soon.
        </div>
      )}

      {/* Name */}
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full px-6 py-4 bg-white text-dark-bg border border-black/8 rounded-full focus:outline-none focus:border-neon-lime transition-colors placeholder:text-black/40 font-medium"
        placeholder="Name"
      />

      {/* Email */}
      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full px-6 py-4 bg-white text-dark-bg border border-black/8 rounded-full focus:outline-none focus:border-neon-lime transition-colors placeholder:text-black/40 font-medium"
        placeholder="Email"
      />

      {/* Favorite Color */}
      <input
        type="text"
        id="favoriteColor"
        name="favoriteColor"
        value={formData.favoriteColor}
        onChange={handleChange}
        className="w-full px-6 py-4 bg-white text-dark-bg border border-black/8 rounded-full focus:outline-none focus:border-neon-lime transition-colors placeholder:text-black/40 font-medium"
        placeholder="Favorite color (optional)"
      />

      {/* Message */}
      <textarea
        id="message"
        name="message"
        value={formData.message}
        onChange={handleChange}
        required
        rows={6}
        className="w-full px-6 py-4 bg-white text-dark-bg border border-black/8 rounded-3xl focus:outline-none focus:border-neon-lime transition-colors resize-none placeholder:text-black/40 font-medium"
        placeholder="What kinda magic are we gonna make together?"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-neon-lime text-dark-bg px-8 py-4 font-bold text-sm uppercase tracking-wider rounded-full hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Sending...' : 'Send it!'}
      </button>
    </form>
  );
}
