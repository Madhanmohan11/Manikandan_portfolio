import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Play, Award } from 'lucide-react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import portraitCutout from '../assets/portrait-cutout.png';
import illustratorIcon from '../assets/Adobe Illustrator.png';
import photoshopIcon from '../assets/Adobe Photoshop.png';
import xdIcon from '../assets/Adobe XD.png';
import figmaIcon from '../assets/Figma.png';
import { SocialLinks } from './SocialLinks';
import { MagneticButton } from './MagneticButton';
import { profileConfig } from '../data/portfolio';

const heroSocialIds = ['linkedin', 'instagram', 'behance', 'whatsapp'] as const;

const handleShowreelClick = () => {
  window.dispatchEvent(new CustomEvent('portfolio:open-showreel'));
};

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const waveRef = useRef<HTMLDivElement | null>(null);

  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const springX = useSpring(mvX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(mvY, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const section = sectionRef.current;
    if (!section) return;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      mvX.set(relX * 16);
      mvY.set(relY * 16);
    };

    section.addEventListener('pointermove', handlePointerMove);
    return () => section.removeEventListener('pointermove', handlePointerMove);
  }, [shouldReduceMotion, mvX, mvY]);

  // Scroll parallax: the wave drifts sideways as the page scrolls.
  useEffect(() => {
    if (shouldReduceMotion) return;
    const wave = waveRef.current;
    if (!wave) return;

    let ticking = false;
    const apply = () => {
      ticking = false;
      const y = Math.min(window.scrollY, 900);
      wave.style.transform = `translateX(${-y * 0.12}px)`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [shouldReduceMotion]);

  const floatAnim = (delay = 0, distance = 6) =>
    shouldReduceMotion
      ? undefined
      : {
          y: [0, -distance, 0],
          transition: {
            duration: 4.5 + delay,
            repeat: Infinity,
            ease: 'easeInOut' as const,
            delay,
          },
        };

  const lineVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#090910] pt-28 pb-0 sm:pt-32 lg:pt-36"
    >
      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] sm:w-[620px] sm:h-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,163,26,0.16)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-15%] w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] rounded-full bg-[radial-gradient(circle,rgba(255,61,134,0.18)_0%,transparent_70%)]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Eyebrow row */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase text-[#A7A4BA]">
                Graphic Designer{' '}
                <span className="text-[#ff8a3d] mx-1">•</span> UI/UX Designer{' '}
                <span className="text-[#ff8a3d] mx-1">•</span> AI Video Editor
              </span>
              <span className="hidden sm:block h-px w-10 bg-gradient-accent shrink-0" />
            </motion.div>

            {/* Hero Headline */}
            <h1 className="font-[family-name:var(--font-display)] font-light text-[42px] sm:text-[58px] lg:text-[64px] leading-[1.08] tracking-tight text-[#F6F4FA] mb-6">
              <motion.span
                custom={0}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                animate="visible"
                variants={lineVariants}
                className="block"
              >
                Crafting
              </motion.span>
              <motion.span
                custom={1}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                animate="visible"
                variants={lineVariants}
                className="block"
              >
                Visual Experiences
              </motion.span>
              <motion.span
                custom={2}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                animate="visible"
                variants={lineVariants}
                className="block"
              >
                that Make an{' '}
                <span className="relative inline-block">
                  <span className="italic font-bold text-gradient-accent">Impact.</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 24"
                    fill="none"
                    className="pointer-events-none absolute -bottom-2 left-0 w-full h-[16px] sm:h-[20px]"
                  >
                    <defs>
                      <linearGradient id="heroSwoosh" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ffa31a" />
                        <stop offset="70%" stopColor="#ff4f6e" />
                        <stop offset="100%" stopColor="#ff3d86" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 16C45 6 100 4 130 10C155 15 180 18 216 8"
                      stroke="url(#heroSwoosh)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? undefined : { pathLength: 0 }}
                      animate={shouldReduceMotion ? undefined : { pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.7, ease: 'easeInOut' }}
                    />
                  </svg>
                </span>
              </motion.span>
            </h1>

            {/* Supporting Description */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="text-[15px] sm:text-[17px] leading-[1.65] text-[#A7A4BA] max-w-[490px] mb-8"
            >
              Branding, UI/UX, marketing creatives and AI-powered visuals that tell your story,
              engage your audience and drive results.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.68 }}
              className="flex flex-wrap items-center gap-3.5 mb-8"
            >
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 bg-gradient-accent text-[#17110a] rounded-full px-6 py-3 text-[14px] font-semibold hover:opacity-90 transition-opacity duration-200 shadow-[0_10px_28px_rgba(255,79,110,0.3)]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2]" />
              </MagneticButton>

              <MagneticButton
                onClick={handleShowreelClick}
                className="inline-flex items-center gap-2 bg-transparent text-[#F6F4FA] border border-white/20 rounded-full px-6 py-3 text-[14px] font-semibold hover:border-[#ff4f6e]/60 hover:bg-white/5 transition-colors duration-200"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Showreel</span>
              </MagneticButton>
            </motion.div>

            {/* Verified Social Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.8 }}
            >
              <SocialLinks variant="light" only={[...heroSocialIds]} />
            </motion.div>
          </div>

          {/* Right Column: Portrait Composition */}
          <motion.div
            style={{ x: springX, y: springY }}
            className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[460px] sm:max-w-[520px] pt-6 pb-16 sm:pb-20">
              {/* Gradient circle backdrop with glow */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[6%] top-[4%] bottom-[14%] rounded-full bg-gradient-to-br from-[#ffa31a] via-[#ff4f6e] to-[#ff3d86] opacity-90 blur-[2px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-[-4%] top-[-6%] bottom-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,79,110,0.35)_0%,transparent_72%)]"
              />

              {/* Portrait Cutout */}
              <img
                src={portraitCutout}
                alt={`${profileConfig.name} — ${profileConfig.tagline}`}
                fetchPriority="high"
                decoding="async"
                className="relative z-10 mx-auto w-[80%] sm:w-[78%] max-w-[380px] h-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(0,0,0,0.5)] select-none"
              />

              {/* Floating Design-Tool Glass Tiles */}
              <motion.div
                animate={floatAnim(0, 6)}
                className="absolute z-20 top-[14%] left-[2%] sm:left-[4%] w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-2 shadow-[0_10px_30px_rgba(255,163,26,0.35)] rotate-[-8deg]"
              >
                <img src={illustratorIcon} alt="Adobe Illustrator" className="w-full h-full rounded-xl object-contain" />
              </motion.div>

              <motion.div
                animate={floatAnim(0.6, 5)}
                className="absolute z-20 top-[38%] left-[-4%] sm:left-[-2%] w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-2 shadow-[0_10px_30px_rgba(59,130,246,0.35)] rotate-[5deg]"
              >
                <img src={photoshopIcon} alt="Adobe Photoshop" className="w-full h-full rounded-xl object-contain" />
              </motion.div>

              <motion.div
                animate={floatAnim(1.1, 6)}
                className="absolute z-20 top-[58%] left-[0%] sm:left-[2%] w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-2 shadow-[0_10px_30px_rgba(255,61,134,0.35)] rotate-[-6deg]"
              >
                <img src={xdIcon} alt="Adobe XD" className="w-full h-full rounded-xl object-contain" />
              </motion.div>

              <motion.div
                animate={floatAnim(1.5, 5)}
                className="absolute z-20 top-[16%] right-[-2%] sm:right-[0%] w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-2 shadow-[0_10px_30px_rgba(255,255,255,0.2)] rotate-[6deg]"
              >
                <img src={figmaIcon} alt="Figma" className="w-full h-full rounded-xl object-contain" />
              </motion.div>

              {/* Floating Experience Badge */}
              <motion.div
                animate={floatAnim(0.8, 5)}
                className="absolute z-20 bottom-[6%] right-[-2%] sm:right-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 shadow-[0_16px_36px_rgba(0,0,0,0.35)] flex items-center gap-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-accent text-[#17110a] shrink-0">
                  <Award className="w-[18px] h-[18px] stroke-[2]" />
                </span>
                <div className="leading-tight">
                  <div className="text-[18px] sm:text-[20px] font-bold text-gradient-accent leading-none font-[family-name:var(--font-display)]">
                    3+
                  </div>
                  <div className="text-[11px] font-medium text-[#A7A4BA] whitespace-nowrap">
                    Years Experience
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Flowing gradient waves sweeping the bottom, in front of the portrait */}
      <div
        ref={waveRef}
        aria-hidden="true"
        className="relative z-30 mt-10 sm:mt-14 -mx-[6vw] pointer-events-none"
      >
        <svg
          viewBox="0 0 1600 260"
          preserveAspectRatio="none"
          className="w-[112vw] h-[130px] sm:h-[190px] lg:h-[230px] block"
        >
          <defs>
            <linearGradient id="waveGradient1" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffa31a" />
              <stop offset="55%" stopColor="#ff4f6e" />
              <stop offset="100%" stopColor="#ff3d86" />
            </linearGradient>
            <linearGradient id="waveGradient2" x1="1600" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff3d86" />
              <stop offset="60%" stopColor="#ff4f6e" />
              <stop offset="100%" stopColor="#ffa31a" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,160 C250,90 420,210 700,150 C980,90 1150,200 1600,120 L1600,260 L0,260 Z"
            fill="url(#waveGradient1)"
            opacity="0.92"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    d: [
                      'M0,160 C250,90 420,210 700,150 C980,90 1150,200 1600,120 L1600,260 L0,260 Z',
                      'M0,150 C260,210 430,100 710,170 C990,220 1140,110 1600,150 L1600,260 L0,260 Z',
                      'M0,160 C250,90 420,210 700,150 C980,90 1150,200 1600,120 L1600,260 L0,260 Z',
                    ],
                  }
            }
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M0,210 C300,170 500,240 820,200 C1100,165 1300,235 1600,190 L1600,260 L0,260 Z"
            fill="url(#waveGradient2)"
            opacity="0.55"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    d: [
                      'M0,210 C300,170 500,240 820,200 C1100,165 1300,235 1600,190 L1600,260 L0,260 Z',
                      'M0,200 C310,230 490,180 830,230 C1110,200 1290,170 1600,210 L1600,260 L0,260 Z',
                      'M0,210 C300,170 500,240 820,200 C1100,165 1300,235 1600,190 L1600,260 L0,260 Z',
                    ],
                  }
            }
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
        </svg>
      </div>
    </section>
  );
};
