import React from 'react';
import { Briefcase, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { AfterEffectsBadge, AiToolsBadge } from './BrandMark';
import {
  designToolsConfig,
  aiToolsConfig,
  softSkillsConfig,
  type ToolItem,
} from '../data/portfolio';

const ToolCard: React.FC<{ tool: ToolItem; index: number; compact?: boolean }> = ({
  tool,
  index,
  compact = false,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.25) }}
    whileHover={{ y: -4 }}
    title={`${tool.name} — ${tool.role}`}
    className={`group flex flex-col items-center text-center rounded-[18px] bg-[#13131d] border border-white/10 ${
      compact ? 'px-2 py-3.5' : 'px-3 py-4'
    } shadow-[0_6px_18px_rgba(0,0,0,0.2)] hover:border-[#ff4f6e]/40 hover:shadow-[0_14px_28px_rgba(255,79,110,0.1)] transition-all duration-200`}
  >
    <div
      className={`${
        compact ? 'w-11 h-11 rounded-[12px] p-1 mb-2' : 'w-12 h-12 rounded-[14px] p-1.5 mb-2.5'
      } bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 group-hover:rotate-3 transition-transform duration-200`}
    >
      {tool.badgeType === 'after-effects' ? (
        <AfterEffectsBadge className={compact ? 'w-8 h-8' : 'w-9 h-9'} />
      ) : tool.badgeType === 'ai-tools' ? (
        <AiToolsBadge className={compact ? 'w-8 h-8' : 'w-9 h-9'} />
      ) : (
        <img
          src={tool.icon}
          alt={tool.name}
          loading="lazy"
          decoding="async"
          className={`${compact ? 'w-8 h-8' : 'w-9 h-9'} rounded-[10px] object-contain`}
        />
      )}
    </div>
    <div className="text-[12px] font-bold text-[#F6F4FA] leading-tight truncate w-full">
      {tool.shortName}
    </div>
    {!compact && <div className="text-[10.5px] text-[#A7A4BA] mt-0.5 truncate w-full">{tool.role}</div>}
  </motion.div>
);

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-12 sm:py-16 bg-[#090910]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Row: Heading Left + Design Toolkit Grid Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold bg-[#ff4f6e]/15 text-[#ff8a3d] border border-[#ff4f6e]/30 mb-3.5">
              <Briefcase className="w-3.5 h-3.5 stroke-[2]" />
              <span>My Toolkit</span>
            </span>

            <h2 className="text-heading-lg font-bold text-[#F6F4FA] tracking-tight">
              Skills &amp;
              <br className="hidden lg:inline" /> Creative Tools
            </h2>

            <p className="mt-3 text-[14px] leading-[1.6] text-[#A7A4BA]">
              The tools and skills I use to turn ideas into impactful visuals.
            </p>
          </motion.div>

          {/* Creative & Design Suite Cards */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
              {designToolsConfig.map((tool, idx) => (
                <ToolCard key={tool.id} tool={tool} index={idx} compact />
              ))}
            </div>
          </div>
        </div>

        {/* AI Creative Stack & Core Soft Skills */}
        <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* AI Tools */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-3.5">
              <Sparkles className="w-4 h-4 text-[#ff8a3d] stroke-[2]" />
              <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#F6F4FA]">
                AI Engines in My Daily Stack
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {aiToolsConfig.map((tool, idx) => (
                <ToolCard key={tool.id} tool={tool} index={idx} />
              ))}
            </div>
          </div>

          {/* Core Strengths / Soft Skills */}
          <div className="lg:col-span-4 bg-[#13131d] border border-white/10 rounded-[20px] p-5">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#F6F4FA] mb-3.5">
              Soft Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
              {softSkillsConfig.map((skill) => (
                <div key={skill} className="flex items-center gap-2 text-[13px] font-medium text-[#F6F4FA]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff8a3d] stroke-[2.2] shrink-0" />
                  <span className="truncate">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
