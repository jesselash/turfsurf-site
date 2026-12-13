'use client';

import { useState } from 'react';
import Image from 'next/image';

interface LightboxProps {
  isOpen: boolean;
  imageUrl: string;
  onClose: () => void;
}

export default function Lightbox({ isOpen, imageUrl, onClose }: LightboxProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-10 right-10 w-12 h-12 rounded-full bg-[#111111] flex items-center justify-center hover:bg-[#1a1a1a] transition-colors z-10 group"
        aria-label="Close lightbox"
      >
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
        <svg className="w-6 h-6 text-[#ccff00] relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      <div 
        className="relative w-full max-w-6xl overflow-hidden"
        style={{ height: 'calc(100vh - 160px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={imageUrl}
          alt="Lightbox"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
