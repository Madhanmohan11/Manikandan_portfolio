import React from 'react';
import { BrandMark } from './BrandMark';
import { SocialLinks } from './SocialLinks';
import { profileConfig } from '../data/portfolio';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#090910] border-t border-white/10 text-white pt-10 pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Row: Brand, Nav Links, Social Icons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
          {/* Left: Monogram & Name */}
          <a href="#home" className="flex items-center gap-3 w-fit group">
            <BrandMark variant="gradient" className="w-8 h-6 group-hover:opacity-85 transition-opacity" />
            <div className="leading-tight">
              <div className="text-[15px] font-bold tracking-tight text-white font-[family-name:var(--font-display)]">
                {profileConfig.name}
              </div>
              <div className="text-[11.5px] text-white/60">{profileConfig.roleTitle}</div>
            </div>
          </a>

          {/* Center: Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 sm:gap-7">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-white/75 hover:text-[#ff8a3d] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social Icons */}
          <SocialLinks variant="footer" />
        </div>

        {/* Bottom Row: Copyright & Tagline */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-white/55">
          <p>© {new Date().getFullYear()} {profileConfig.name} All rights reserved.</p>
          <p className="tracking-wide text-white/65 font-medium">{profileConfig.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
};
