import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandMark } from './BrandMark';
import { profileConfig } from '../data/portfolio';
import { downloadCV } from '../lib/cv';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onNavigateSection?: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateSection }) => {
  const [activeLink, setActiveLink] = useState<string>('#home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sectionOrder = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) * 100 : 0);

      const scrollY = window.scrollY + 140;
      for (let i = sectionOrder.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionOrder[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveLink(`#${sectionOrder[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setActiveLink(href);
    setMobileOpen(false);
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090910]/85 backdrop-blur-lg border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] sm:h-[78px] flex items-center justify-between gap-4">
        {/* Left: Monogram + Name + Subtitle */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-3 group shrink-0 focus:outline-none"
          aria-label={`${profileConfig.name} — Home`}
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#13131d] border border-white/10 shadow-2xs group-hover:border-[#ff4f6e]/40 transition-colors">
            <BrandMark variant="gradient" className="w-6 h-5" />
          </span>
          <div className="leading-tight">
            <div className="text-[14px] sm:text-[15px] font-bold tracking-tight text-[#F6F4FA] font-[family-name:var(--font-display)]">
              {profileConfig.name}
            </div>
            <div className="text-[11px] font-medium text-[#A7A4BA]">{profileConfig.roleTitle}</div>
          </div>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative text-[14px] font-medium tracking-tight py-1.5 transition-colors duration-200 ${
                  isActive ? 'text-[#F6F4FA] font-semibold' : 'text-[#A7A4BA] hover:text-[#F6F4FA]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveIndicator"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#ff8a3d]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Download CV + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={downloadCV}
            className="hidden sm:inline-flex items-center gap-2 bg-transparent text-[#F6F4FA] border border-white/20 rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-tight hover:border-[#ff4f6e]/60 hover:bg-white/5 transition-colors duration-200 cursor-pointer"
          >
            <span>Download CV</span>
            <Download className="w-3.5 h-3.5 stroke-[2.1] text-[#ff8a3d]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#13131d] border border-white/10 text-[#F6F4FA] hover:border-[#ff4f6e]/50 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div className="h-[2.5px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-gradient-accent transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#090910]/98 backdrop-blur-lg shadow-lg"
          >
            <nav className="px-5 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const isActive = activeLink === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`flex items-center justify-between text-[15px] py-3 px-3 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-white/5 text-[#ff8a3d] font-semibold'
                        : 'text-[#A7A4BA] hover:text-[#F6F4FA] hover:bg-white/5 font-medium'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-gradient-accent" />}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  downloadCV();
                }}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-gradient-accent text-[#17110a] rounded-full px-5 py-3 text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4 stroke-[2]" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
