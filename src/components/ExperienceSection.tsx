import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import workstationExperience from '../assets/workstation-experience.webp';
import { experienceConfig } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-12 sm:py-16 bg-[#090910]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Header + Vertical Timeline */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold bg-[#ff4f6e]/15 text-[#ff8a3d] border border-[#ff4f6e]/30 mb-3">
              <Briefcase className="w-3.5 h-3.5 stroke-[2]" />
              <span>Experience</span>
            </span>

            <h2 className="text-heading-lg font-bold text-[#F6F4FA] tracking-tight mb-8">
              Professional Journey
            </h2>

            <div className="relative pl-6 sm:pl-7 space-y-8">
              {/* Vertical Timeline Track */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#ffa31a] via-[#ff4f6e] to-white/10"
              />

              {experienceConfig.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[29px] top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-accent ring-4 ring-[#090910]"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[17px] sm:text-[18.5px] font-bold text-[#F6F4FA] leading-snug font-[family-name:var(--font-display)]">
                        {exp.company}
                      </h3>
                      <div className="text-[13.5px] font-semibold text-[#ff8a3d] mt-0.5">
                        {exp.role}
                      </div>
                    </div>

                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold bg-[#ff4f6e]/15 text-[#ff8a3d] border border-[#ff4f6e]/30 shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#A7A4BA]">
                    {exp.summary}
                  </p>

                  <ul className="mt-2.5 space-y-1 text-[12.5px] sm:text-[13px] text-[#A7A4BA] list-disc pl-4 leading-[1.55] marker:text-[#ff8a3d]">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Right Column: Supporting Studio Workstation Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-white/10 shadow-[0_22px_50px_rgba(0,0,0,0.35)] bg-[#13131d]">
              <img
                src={workstationExperience}
                alt="Creative studio monitor displaying abstract color waves with dual speakers"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
