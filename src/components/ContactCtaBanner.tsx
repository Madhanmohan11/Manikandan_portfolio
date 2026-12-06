import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactCtaBanner: React.FC = () => {
  return (
    <section aria-label="Call to Action" className="relative bg-[#090910]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden w-full bg-gradient-to-r from-[#ffa31a] via-[#ff4f6e] to-[#ff3d86] text-[#17110a] px-4 sm:px-6 lg:px-10 py-10 sm:py-14"
      >
        {/* Ambient Light Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-20 w-64 h-64 rounded-full bg-white/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 -bottom-24 w-72 h-72 rounded-full bg-black/10 blur-2xl"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Heading */}
          <div className="lg:col-span-5">
            <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.15] tracking-tight font-[family-name:var(--font-display)]">
              Let&apos;s Create Something
              <br className="hidden sm:inline" /> Amazing Together.
            </h2>
          </div>

          {/* Supporting Text */}
          <div className="lg:col-span-4">
            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#17110a]/80 max-w-[320px]">
              Have a project, collaboration, or creative idea? I&apos;d love to hear from you.
            </p>
          </div>

          {/* CTA + Envelope Illustration */}
          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-[#17110a] rounded-full px-5 py-2.5 text-[13.5px] font-semibold shadow-[0_8px_20px_rgba(0,0,0,0.18)] hover:bg-[#17110a] hover:text-white transition-colors duration-200 whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2]" />
            </a>

            {/* Envelope Illustration */}
            <div className="hidden sm:block shrink-0 select-none" aria-hidden="true">
              <svg viewBox="0 0 110 88" fill="none" className="w-24 h-20 drop-shadow-[0_12px_20px_rgba(23,17,10,0.35)]">
                <defs>
                  <linearGradient id="envBody" x1="12" y1="18" x2="96" y2="78" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" />
                    <stop offset="1" stopColor="#FFE8D6" />
                  </linearGradient>
                  <linearGradient id="envFlap" x1="54" y1="14" x2="54" y2="54" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" />
                    <stop offset="1" stopColor="#FFD9C2" />
                  </linearGradient>
                </defs>
                {/* Floating Sparkle Stars */}
                <path d="M18 18L20 12L22 18L28 20L22 22L20 28L18 22L12 20L18 18Z" fill="#FFFFFF" opacity="0.9" />
                <circle cx="96" cy="20" r="2.5" fill="#FFFFFF" opacity="0.8" />
                <circle cx="90" cy="70" r="2" fill="#FFFFFF" opacity="0.7" />
                {/* Tilted Envelope */}
                <g transform="rotate(-11 55 46)">
                  <rect x="16" y="22" width="76" height="50" rx="11" fill="url(#envBody)" />
                  <path
                    d="M19 25L51.5 48.5C53.6 50 56.4 50 58.5 48.5L89 25"
                    stroke="#ff8a3d"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 24C19.5 22.7 21.6 22 24 22H84C86.4 22 88.5 22.7 90 24L57.5 46.5C55.9 47.6 53.9 47.6 52.3 46.5L18 24Z"
                    fill="url(#envFlap)"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
