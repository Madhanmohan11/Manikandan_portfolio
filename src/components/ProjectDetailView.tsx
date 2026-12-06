import React, { useEffect, useRef, useState } from 'react';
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
  ZoomIn,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { getImageDims } from '../lib/imageDims';
import { stopLenis, startLenis } from '../lib/smoothScroll';

interface ProjectDetailViewProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

/** Case-insensitive dedupe that keeps the first-seen display form (e.g. "Figma" wins over "figma"). */
function dedupeCaseInsensitive(items: string[]): string[] {
  return [...new Map(items.map((t) => [t.trim().toLowerCase(), t.trim()])).values()];
}

const LazyImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}> = ({ src, alt, className, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  const { width, height } = getImageDims(src);

  return (
    <div className="relative" onClick={onClick}>
      {!loaded && <div className="absolute inset-0 img-skeleton" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={className}
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
      />
    </div>
  );
};

const Lightbox: React.FC<{
  images: string[];
  index: number;
  alt: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}> = ({ images, index, alt, onClose, onNavigate }) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [index]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && index > 0) onNavigate(index - 1);
      else if (e.key === 'ArrowRight' && index < images.length - 1) onNavigate(index + 1);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [index, images.length, onClose, onNavigate]);

  const { width, height } = getImageDims(images[index]);

  return (
    <div
      className="project-lightbox"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close image"
        className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white border border-white/15 hover:bg-gradient-accent hover:text-[#17110a] transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {index > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(index - 1);
          }}
          aria-label="Previous image"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white border border-white/15 hover:bg-gradient-accent hover:text-[#17110a] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}
      {index < images.length - 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(index + 1);
          }}
          aria-label="Next image"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white border border-white/15 hover:bg-gradient-accent hover:text-[#17110a] transition-colors cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      )}

      <div
        className="project-lightbox-image-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[index]}
          alt={alt}
          width={width}
          height={height}
          onDoubleClick={() => setZoomed((z) => !z)}
          style={{ transform: zoomed ? 'scale(2.2)' : 'scale(1)', cursor: zoomed ? 'zoom-out' : 'zoom-in' }}
        />
      </div>
    </div>
  );
};

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  // Keyboard: Esc closes, Left/Right switches projects, Tab is trapped inside the panel.
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (lightbox) return; // Lightbox owns its own key handling while open
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const idx = allProjects.findIndex((p) => p.id === project.id);
      if (e.key === 'ArrowLeft' && idx > 0) {
        onSelectProject(allProjects[idx - 1]);
      } else if (e.key === 'ArrowRight' && idx >= 0 && idx < allProjects.length - 1) {
        onSelectProject(allProjects[idx + 1]);
      } else if (e.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = panel.querySelectorAll<HTMLElement>(
          'button, a[href], input, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [project, allProjects, onClose, onSelectProject, lightbox]);

  // Scroll lock + focus management, tied to the open/close transition only
  // (not re-run on every prev/next project change).
  useEffect(() => {
    const isOpening = Boolean(project) && !wasOpenRef.current;
    const isClosing = !project && wasOpenRef.current;

    if (isOpening) {
      prevFocusRef.current = document.activeElement as HTMLElement;
      wasOpenRef.current = true;

      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      stopLenis();
      closeButtonRef.current?.focus();
    } else if (isClosing) {
      wasOpenRef.current = false;
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      startLenis();
      prevFocusRef.current?.focus();
    }
  }, [project]);

  // Clean up the scroll lock if the component unmounts while still open.
  useEffect(
    () => () => {
      if (wasOpenRef.current) {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        startLenis();
      }
    },
    []
  );

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
    setLightbox(null);
  }, [project?.id]);

  const currentIdx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null;

  const extraGallery = project ? project.gallery.filter((src) => src !== project.cover) : [];
  const tools = project ? dedupeCaseInsensitive(project.tools) : [];
  const toolsLower = new Set(tools.map((t) => t.toLowerCase()));
  const tags = project ? dedupeCaseInsensitive(project.tags).filter((t) => !toolsLower.has(t.toLowerCase())) : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="project-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="project-modal-panel"
          >
            {/* Header — never scrolls, never overlaps content */}
            <div className="project-modal-header">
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
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/8 text-[#F6F4FA] border border-white/10 hover:bg-gradient-accent hover:text-[#17110a] hover:border-transparent transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body — the ONLY scrollable region */}
            <div ref={bodyRef} className="project-modal-body space-y-8">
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

              {/* Cover — full width, nothing cropped */}
              {project.cover ? (
                <div className="project-cover-panel">
                  <LazyImage
                    src={project.cover}
                    alt={`${project.title} cover`}
                    className={project.coverFit === 'cover' ? 'object-cover' : 'object-contain'}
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

              {/* Gallery */}
              {extraGallery.length > 0 && (
                <div>
                  <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#ff8a3d] mb-3">
                    <Sparkles className="w-4 h-4" />
                    <span>Gallery</span>
                  </div>
                  <div className="project-gallery-grid">
                    {extraGallery.map((src, i) => (
                      <div key={src} className="project-gallery-item group relative">
                        <LazyImage
                          src={src}
                          alt={`${project.title} gallery image ${i + 1}`}
                          onClick={() => setLightbox({ images: extraGallery, index: i })}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors pointer-events-none"
                        >
                          <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tools & Tags — deduped, separate groups */}
              {(tools.length > 0 || tags.length > 0) && (
                <div className="rounded-[18px] bg-[#13131d] border border-white/10 p-5 sm:p-6 space-y-4">
                  {tools.length > 0 && (
                    <div>
                      <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#A7A4BA] mb-2.5">
                        <Wrench className="w-3.5 h-3.5 text-[#ff8a3d]" />
                        <span>Tools</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {tools.map((tool) => (
                          <span key={tool} className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#ff4f6e]/15 text-[#ff8a3d]">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {tags.length > 0 && (
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#A7A4BA] mb-2.5">Tags</div>
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <span key={tag} className="text-[12px] font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#A7A4BA]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Links */}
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
                    className={`inline-flex items-center gap-1.5 justify-center text-[13px] font-semibold rounded-full px-5 py-2.5 min-h-[44px] transition-colors w-full sm:w-auto ${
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
                    className="inline-flex items-center gap-1.5 justify-center text-[13px] font-semibold rounded-full px-5 py-2.5 min-h-[44px] w-full sm:w-auto bg-gradient-accent text-[#17110a] hover:opacity-90 transition-opacity"
                  >
                    <span>View full case study on Behance</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Previous & Next Project Navigation — always fully visible at the end of the scrollable body */}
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
              <p className="text-center text-[11.5px] text-[#A7A4BA]/80">
                Use the <kbd className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10 font-sans">←</kbd> and{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10 font-sans">→</kbd> keys to browse projects.
              </p>
            </div>
          </motion.div>

          {lightbox && (
            <Lightbox
              images={lightbox.images}
              index={lightbox.index}
              alt={`${project.title} gallery image`}
              onClose={() => setLightbox(null)}
              onNavigate={(nextIndex) => setLightbox({ images: lightbox.images, index: nextIndex })}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
