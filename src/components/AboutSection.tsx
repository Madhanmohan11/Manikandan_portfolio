import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronUp, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import workstationAbout from '../assets/workstation-about.webp';
import { BrandMark } from './BrandMark';
import { aboutConfig, profileConfig } from '../data/portfolio';
import { downloadCV } from '../lib/cv';

export const AboutSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative py-8 sm:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#13131d] text-white p-6 sm:p-10 lg:p-12 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
        >
          {/* Subtle Ambient Glow & Background Monogram */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-20 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,79,110,0.18)_0%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-6 top-10 lg:right-12 lg:top-12 opacity-90"
          >
            <BrandMark variant="watermark" className="w-[150px] h-[120px] sm:w-[210px] sm:h-[170px]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-center">
            {/* Left Column: Workstation Image */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.4)] bg-[#0d0d14]">
                <img
                  src={workstationAbout}
                  alt="Creative design workstation with monitor displaying M monogram"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/11] object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[inherit]"
                />
              </div>
            </div>

            {/* Right Column: Bio + Capabilities + Signature */}
            <div className="lg:col-span-7">
              {/* Eyebrow Pill */}
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[12px] font-semibold bg-[#ff4f6e]/15 text-[#ff8a3d] border border-[#ff4f6e]/30 mb-4">
                {aboutConfig.eyebrow}
              </span>

              <h2 className="text-heading-lg font-bold text-white tracking-tight">
                {aboutConfig.heading}
              </h2>

              <p className="mt-4 text-[14px] sm:text-[15.5px] leading-[1.7] text-white/75 max-w-[620px]">
                {aboutConfig.bioParagraph}
              </p>

              {/* Capabilities 2x2 Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {aboutConfig.capabilities.map((capability) => (
                  <div key={capability} className="flex items-center gap-2.5 text-[13.5px] sm:text-[14px] font-medium text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#ff8a3d] stroke-[2] shrink-0" />
                    <span>{capability}</span>
                  </div>
                ))}
              </div>

              {/* Expandable Philosophy Drawer */}
              <AnimatePresence>
                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
                      <h3 className="text-[14px] font-semibold text-[#ff8a3d]">
                        {aboutConfig.philosophyHeading}
                      </h3>
                      {aboutConfig.philosophyParagraphs.map((para) => (
                        <p key={para} className="text-[13.5px] sm:text-[14px] leading-[1.65] text-white/70">
                          {para}
                        </p>
                      ))}
                      <button
                        type="button"
                        onClick={downloadCV}
                        className="mt-2 inline-flex items-center gap-2 bg-gradient-accent text-[#17110a] rounded-full px-5 py-2.5 text-[13px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <span>Download CV</span>
                        <Download className="w-3.5 h-3.5 stroke-[2.1]" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom CTA + Signature */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-5 py-2.5 text-[13.5px] font-semibold hover:bg-gradient-accent hover:text-[#17110a] hover:border-transparent transition-colors duration-200 cursor-pointer"
                >
                  <span>{expanded ? 'Show Less' : 'More About Me'}</span>
                  {expanded ? (
                    <ChevronUp className="w-4 h-4 stroke-[2]" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                  )}
                </button>

                <div
                  aria-label={profileConfig.name}
                  className="font-[family-name:var(--font-signature)] text-[30px] sm:text-[34px] text-white/75 tracking-wide select-none pr-1"
                >
                  {profileConfig.name}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
