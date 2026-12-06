import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  ImageOff,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectDetailViewProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const idx = allProjects.findIndex((p) => p.id === project.id);
      if (e.key === 'ArrowLeft' && idx > 0) {
        onSelectProject(allProjects[idx - 1]);
      } else if (e.key === 'ArrowRight' && idx >= 0 && idx < allProjects.length - 1) {
        onSelectProject(allProjects[idx + 1]);
      }
    };

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      prevFocused?.focus();
    };
  }, [project, allProjects, onClose, onSelectProject]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  const currentIdx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null;

  // Extra gallery frames beyond the cover image
  const extraGallery = project ? project.gallery.filter((src) => src !== project.cover) : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          onClick={onClose}
        >
          <motion.div
            ref={scrollContainerRef}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto bg-[#090910] rounded-[28px] border border-white/10 shadow-2xl"
          >
            {/* Top Sticky Action Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-[#090910]/95 backdrop-blur-md border-b border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#F6F4FA] hover:text-[#ff8a3d] transition-colors cursor-pointer min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Projects</span>
              </button>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project detail"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/8 text-[#F6F4FA] border border-white/10 hover:bg-gradient-accent hover:text-[#17110a] hover:border-transparent transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 space-y-8">
              {/* Title & Category */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold bg-[#ff4f6e]/15 text-[#ff8a3d] border border-[#ff4f6e]/30">
                    {project.categoryLabel}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-semibold bg-gradient-accent text-[#17110a]">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured Work</span>
                    </span>
                  )}
                  {project.year && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-semibold bg-white/8 text-[#A7A4BA] border border-white/10">
                      <Clock className="w-3 h-3" />
                      <span>{project.year}</span>
                    </span>
                  )}
                </div>

                <h2 id="project-detail-title" className="text-heading-lg font-bold text-[#F6F4FA] tracking-tight">
                  {project.title}
                </h2>
                <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#A7A4BA]">{project.description}</p>
              </div>

              {/* Full-Width Cover or Honest Missing-Asset State */}
              {project.cover ? (
                <div className="relative rounded-[22px] overflow-hidden bg-[#13131d] border border-white/10 shadow-sm">
                  <img
                    src={project.cover}
                    alt={`${project.title} cover`}
                    width={1200}
                    height={750}
                    className="w-full max-h-[460px] object-contain bg-[#1b1b29]/60 mx-auto"
                  />
                </div>
              ) : (
                <div className="rounded-[22px] border border-dashed border-[#ff4f6e]/30 bg-[#13131d] p-7 sm:p-10 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/8 border border-white/10 text-[#ff8a3d] mb-3 shadow-2xs">
                    <ImageOff className="w-5 h-5" />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#F6F4FA]">
                    {project.needsImage ? 'Image Not Yet Available' : project.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#A7A4BA] max-w-md mx-auto">
                    {project.linkComingSoon
                      ? 'The link on record for this project is unconfirmed, so it is not shown here.'
                      : `See the full collection for ${project.title} using the links below.`}
                  </p>
                </div>
              )}

              {/* Extra Gallery Frames */}
              {extraGallery.length > 0 && (
                <div>
                  <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#ff8a3d] mb-3">
                    <Sparkles className="w-4 h-4" />
                    <span>Gallery</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {extraGallery.map((src, i) => (
                      <div key={src} className="relative aspect-[4/3] rounded-[14px] overflow-hidden bg-[#13131d] border border-white/10">
                        <img
                          src={src}
                          alt={`${project.title} gallery image ${i + 1}`}
                          loading="lazy"
                          decoding="async"
                          width={400}
                          height={300}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tools & Tags */}
              {(project.tools.length > 0 || project.tags.length > 0) && (
                <div className="rounded-[18px] bg-[#13131d] border border-white/10 p-5 sm:p-6">
                  <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#F6F4FA] mb-3">
                    <Wrench className="w-3.5 h-3.5 text-[#ff8a3d]" />
                    <span>Tools &amp; Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#ff4f6e]/15 text-[#ff8a3d]">
                        {tool}
                      </span>
                    ))}
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[12px] font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#A7A4BA]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Links: single Behance CTA, or multiple labeled buttons (Onlearn UX/UI, collection cards) */}
              <div className="flex flex-wrap items-center gap-2.5">
                {project.linkComingSoon && (
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold rounded-full px-4 py-2.5 min-h-[44px] bg-white/5 text-[#A7A4BA] border border-dashed border-white/15">
                    Link Coming Soon
                  </span>
                )}
                {project.links?.map((link, i) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-[13px] font-semibold rounded-full px-5 py-2.5 min-h-[44px] transition-colors ${
                      i === 0 && !project.linkComingSoon
                        ? 'bg-gradient-accent text-[#17110a] hover:opacity-90'
                        : 'bg-white/8 text-[#F6F4FA] border border-white/10 hover:border-[#ff4f6e]/50'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
                {project.behanceUrl && (
                  <a
                    href={project.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold rounded-full px-5 py-2.5 min-h-[44px] bg-gradient-accent text-[#17110a] hover:opacity-90 transition-opacity"
                  >
                    <span>View full case study on Behance</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Previous & Next Project Navigation */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {prevProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="flex items-center gap-3 text-left p-3.5 rounded-[16px] bg-[#13131d] border border-white/10 hover:border-[#ff4f6e]/50 transition-colors cursor-pointer sm:max-w-[46%] min-h-[44px]"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#ff8a3d] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-[#A7A4BA]">Previous Project</div>
                      <div className="text-[13.5px] font-bold text-[#F6F4FA] truncate">{prevProject.title}</div>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="flex items-center justify-end gap-3 text-right p-3.5 rounded-[16px] bg-[#13131d] border border-white/10 hover:border-[#ff4f6e]/50 transition-colors cursor-pointer sm:max-w-[46%] sm:ml-auto min-h-[44px]"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-[#A7A4BA]">Next Project</div>
                      <div className="text-[13.5px] font-bold text-[#F6F4FA] truncate">{nextProject.title}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#ff8a3d] shrink-0" />
                  </button>
                )}
              </div>
              <p className="text-center text-[11.5px] text-[#A7A4BA]/80 -mt-1">
                Use the <kbd className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10 font-sans">←</kbd> and{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10 font-sans">→</kbd> keys to browse projects.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
