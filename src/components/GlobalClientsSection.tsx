import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../lib/useInView';
import type { GlobeCity } from './ui/EarthGlobe';

const EarthGlobe = lazy(() => import('./ui/EarthGlobe').then((m) => ({ default: m.EarthGlobe })));

const cities: GlobeCity[] = [
  { id: 'chennai', lat: 13.0827, lng: 80.2707, label: 'Chennai', isHome: true },
  { id: 'dubai', lat: 25.2048, lng: 55.2708, label: 'Dubai' },
  { id: 'london', lat: 51.5072, lng: -0.1276, label: 'London' },
  { id: 'newyork', lat: 40.7128, lng: -74.006, label: 'New York' },
  { id: 'singapore', lat: 1.3521, lng: 103.8198, label: 'Singapore' },
  { id: 'sydney', lat: -33.8688, lng: 151.2093, label: 'Sydney' },
];

const GlobePlaceholder: React.FC = () => (
  <div className="relative aspect-square w-[min(92vw,560px)] rounded-full bg-gradient-to-br from-[#ff4f6e]/15 to-[#13131d] border border-white/10 animate-pulse" />
);

const CityChips: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-wrap gap-2.5 ${className}`}>
    {cities.map((city) => (
      <span
        key={city.id}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-full text-[12px] sm:text-[13px] font-semibold bg-white/8 text-white/85 border border-white/15"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${city.isHome ? 'bg-[#ffa31a]' : 'bg-gradient-accent'}`}
          aria-hidden="true"
        />
        {city.label}
        {city.isHome ? ' (HQ)' : ''}
      </span>
    ))}
  </div>
);

export const GlobalClientsSection: React.FC = () => {
  const { ref: globeWrapRef, inView } = useInView<HTMLDivElement>('250px');

  return (
    <section
      id="clients"
      className="relative isolate overflow-hidden bg-[#090910] py-14 sm:py-20 lg:py-24"
    >
      {/* Ambient background glow (z-0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_55%,rgba(255,79,110,0.14)_0%,transparent_65%)]"
      />

      {/* Faint "Clients" watermark (z-10), clipped by the section, never causing overflow */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
      >
        <span
          className="font-extrabold leading-none tracking-tight text-white/[0.04] font-[family-name:var(--font-display)] whitespace-nowrap"
          style={{ fontSize: 'clamp(72px, 22vw, 320px)' }}
        >
          Clients
        </span>
      </div>

      <div className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-[14px] sm:text-[15px] font-semibold tracking-wide text-[#A7A4BA] mb-10 sm:mb-14">
          <span>06</span>
          <span className="mx-2 text-white/15">/</span>
          <span className="text-[#F6F4FA]">Working with Global Clients</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text column: first in DOM so it stacks above the globe on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 text-center lg:text-left"
          >
            <h2 className="text-[clamp(1.75rem,1.3rem+2vw,3.5rem)] font-bold text-[#F6F4FA] tracking-tight leading-[1.1]">
              Trusted Across
              <br />
              Five Continents
            </h2>
            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#A7A4BA] max-w-[440px] mx-auto lg:mx-0">
              &ldquo;Collaborating with international clients to create creative, AI-powered visual
              solutions that meet diverse brand requirements and global design standards.&rdquo;
            </p>

            {/* Desktop only: chips grouped with the text column, to the globe's left */}
            <CityChips className="hidden lg:flex mt-7 justify-start" />
          </motion.div>

          {/* Globe column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex justify-center"
          >
            <div ref={globeWrapRef}>
              {inView ? (
                <Suspense fallback={<GlobePlaceholder />}>
                  <EarthGlobe cities={cities} className="w-[min(92vw,560px)]" />
                </Suspense>
              ) : (
                <GlobePlaceholder />
              )}
            </div>
          </motion.div>

          {/* Mobile/tablet only: chips stack below the globe, never overlapping it */}
          <CityChips className="lg:hidden justify-center -mt-2" />
        </div>
      </div>
    </section>
  );
};
