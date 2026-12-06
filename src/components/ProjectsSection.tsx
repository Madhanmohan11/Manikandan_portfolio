import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ImageOff,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { categories, allProjects, type ProjectItem } from '../data/projects';
import { ProjectDetailView } from './ProjectDetailView';

const ProjectPreviewArea: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.cover) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#1b1b29]">
        <img
          src={project.cover}
          alt={`${project.title} cover`}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />
        {project.featured && (
          <div className="absolute top-2.5 left-2.5">
            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-gradient-accent text-[#17110a] shadow-xs">
              <Star className="w-2.5 h-2.5 fill-current" />
              <span>Featured</span>
            </span>
          </div>
        )}
      </div>
    );
  }

  const categoryMeta = categories.find((c) => c.id === project.category);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#13131d] border border-dashed border-[#ff4f6e]/30 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-white/8 text-[#A7A4BA] border border-white/10">
          {project.categoryLabel}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/8 text-[#ff8a3d] border border-white/10">
          <ImageOff className="w-2.5 h-2.5" />
          <span>{project.linkComingSoon ? 'Link Coming Soon' : 'Collection'}</span>
        </span>
      </div>

      <div className="my-auto flex flex-col items-center text-center py-2">
        <div className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 text-[#ff8a3d] flex items-center justify-center shadow-2xs mb-2 group-hover:scale-105 transition-transform">
          {categoryMeta?.icon ?? <Sparkles className="w-4 h-4" />}
        </div>
        <div className="text-[11.5px] font-semibold text-[#F6F4FA] line-clamp-1 px-2">{project.title}</div>
        <div className="text-[10.5px] text-[#A7A4BA] mt-0.5">Click for details &amp; links</div>
      </div>

      <div className="flex items-center justify-center gap-1.5 flex-wrap">
        {(project.links ?? []).slice(0, 2).map((link) => (
          <span
            key={link.label}
            className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/8 text-[#A7A4BA] border border-white/10"
          >
            {link.label}
          </span>
        ))}
      </div>
    </div>
  );
};

const ProjectCard: React.FC<{
  project: ProjectItem;
  index: number;
  onOpen: (project: ProjectItem) => void;
}> = ({ project, index, onOpen }) => (
  <motion.article
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
    className="group flex flex-col justify-between rounded-[22px] bg-[#13131d] border border-white/10 p-3 pb-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)] hover:border-[#ff4f6e]/50 hover:shadow-[0_18px_38px_rgba(255,79,110,0.14)] transition-all duration-300 cursor-pointer"
    role="button"
    tabIndex={0}
    onClick={() => onOpen(project)}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onOpen(project);
      }
    }}
    aria-label={`Open details for ${project.title}`}
  >
    <ProjectPreviewArea project={project} />

    <div className="mt-3.5 px-1.5 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h3 className="text-[15.5px] sm:text-[16px] font-bold text-[#F6F4FA] tracking-tight truncate group-hover:text-[#ff8a3d] transition-colors">
          {project.title}
        </h3>
        <div className="text-[12px] font-medium text-[#A7A4BA] mt-0.5 truncate">{project.categoryLabel}</div>
        <p className="text-[12px] text-[#A7A4BA]/90 mt-1.5 line-clamp-2 leading-relaxed">{project.subtitle}</p>
      </div>

      <span
        aria-hidden="true"
        className="shrink-0 w-9 h-9 rounded-full bg-white/8 text-[#ff8a3d] group-hover:bg-gradient-accent group-hover:text-[#17110a] flex items-center justify-center transition-colors duration-200"
      >
        <ArrowUpRight className="w-4 h-4 stroke-[2]" />
      </span>
    </div>
  </motion.article>
);

export const ProjectsSection: React.FC = () => {
  const [showAllDirectory, setShowAllDirectory] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterFeatured, setFilterFeatured] = useState<boolean>(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // Sync deep link ?project=<id> for shareable case studies
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('project');
      if (id) {
        const match = allProjects.find((pr) => pr.id === id) ?? null;
        setActiveProject(match);
      } else {
        setActiveProject(null);
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  // "Showreel" button in the hero opens the Promotion Videos filter until a real video link exists.
  useEffect(() => {
    const handleShowreel = () => {
      setActiveCategory('videos');
      setShowAllDirectory(true);
      requestAnimationFrame(() => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    };
    window.addEventListener('portfolio:open-showreel', handleShowreel);
    return () => window.removeEventListener('portfolio:open-showreel', handleShowreel);
  }, []);

  const handleOpenProject = (project: ProjectItem) => {
    setActiveProject(project);
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.id);
    window.history.pushState({}, '', url.toString());
  };

  const handleCloseProject = () => {
    setActiveProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.pushState({}, '', url.toString());
  };

  const selectedProjects = useMemo(() => allProjects.filter((pr) => pr.featured), []);

  const filteredProjects = useMemo(() => {
    return allProjects.filter((proj) => {
      const matchesCategory = activeCategory === 'all' || proj.category === activeCategory;
      const matchesFeatured = !filterFeatured || proj.featured === true;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === '' ||
        proj.title.toLowerCase().includes(q) ||
        proj.subtitle.toLowerCase().includes(q) ||
        proj.categoryLabel.toLowerCase().includes(q) ||
        proj.tags.some((t) => t.toLowerCase().includes(q)) ||
        proj.tools.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesFeatured && matchesSearch;
    });
  }, [activeCategory, filterFeatured, searchQuery]);

  return (
    <section id="projects" className="relative py-12 sm:py-16 bg-[#090910]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold bg-[#ff4f6e]/15 text-[#ff8a3d] border border-[#ff4f6e]/30 mb-3">
              <Sparkles className="w-3.5 h-3.5 stroke-[2]" />
              <span>Featured Works</span>
            </span>
            <h2 className="text-heading-lg font-bold text-[#F6F4FA] tracking-tight">Selected Projects</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllDirectory((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#F6F4FA] hover:text-[#ff8a3d] transition-colors cursor-pointer min-h-[44px]"
            >
              <span>{showAllDirectory ? 'Hide Full Archive' : `View All Projects (${allProjects.length})`}</span>
              {showAllDirectory ? <ChevronUp className="w-4 h-4 stroke-[2]" /> : <ArrowUpRight className="w-4 h-4 stroke-[2]" />}
            </button>
          </div>
        </div>

        {/* 4-Column Selected Projects Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {selectedProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} onOpen={handleOpenProject} />
          ))}
        </div>

        {/* Expandable Full Portfolio Directory */}
        <AnimatePresence>
          {showAllDirectory && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-10 pt-8 border-t border-white/10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-[19px] font-bold text-[#F6F4FA] font-[family-name:var(--font-display)]">
                      Complete Project Archive
                    </h3>
                    <p className="text-[13.5px] text-[#A7A4BA] mt-0.5">
                      Filter across websites, mobile apps, brochures, brand marks, social posters, and motion reels.
                    </p>
                  </div>

                  <a
                    href="https://www.behance.net/manikanuiux"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-accent text-[#17110a] hover:opacity-90 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-opacity w-fit min-h-[44px]"
                  >
                    <span>Explore Behance Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Category Filter Pills — counts always computed live from the data array */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar flex-nowrap lg:flex-wrap mb-4">
                  {categories.map((cat) => {
                    const isActive = cat.id === activeCategory;
                    const count = cat.id === 'all' ? allProjects.length : allProjects.filter((pr) => pr.category === cat.id).length;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[13px] whitespace-nowrap transition-all cursor-pointer border shrink-0 min-h-[44px] ${
                          isActive
                            ? 'bg-gradient-accent text-[#17110a] border-transparent font-semibold'
                            : 'bg-white/5 text-[#A7A4BA] border-white/10 hover:border-[#ff4f6e]/40 hover:text-[#F6F4FA]'
                        }`}
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.label}</span>
                        <span
                          className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                            isActive ? 'bg-black/15 text-[#17110a]' : 'bg-white/8 text-[#ff8a3d]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Search + Featured Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A4BA]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by title, tag, or tool..."
                      className="w-full pl-9 pr-9 py-2.5 rounded-full bg-white/5 border border-white/10 text-[13.5px] text-[#F6F4FA] placeholder:text-[#A7A4BA] focus:outline-none focus:border-[#ff4f6e]/50 min-h-[44px]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear project search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A7A4BA] hover:text-[#F6F4FA] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setFilterFeatured((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] border transition-colors cursor-pointer min-h-[44px] ${
                        filterFeatured
                          ? 'bg-[#ff4f6e]/15 text-[#ff8a3d] border-[#ff4f6e]/40 font-semibold'
                          : 'bg-white/5 text-[#A7A4BA] border-white/10'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${filterFeatured ? 'fill-[#ff8a3d]' : ''}`} />
                      <span>Featured Only</span>
                    </button>
                    <span className="text-[12.5px] text-[#A7A4BA] font-mono">
                      Showing {filteredProjects.length} of {allProjects.length}
                    </span>
                  </div>
                </div>

                {/* Full Filtered Grid */}
                {filteredProjects.length === 0 ? (
                  <div className="text-center py-12 px-4 rounded-[20px] bg-[#13131d] border border-dashed border-white/15">
                    <p className="text-[14px] text-[#A7A4BA]">No projects match your current filter.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('all');
                        setFilterFeatured(false);
                      }}
                      className="mt-3 px-4 py-2 rounded-full bg-gradient-accent text-[#17110a] text-[13px] font-semibold cursor-pointer min-h-[44px]"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {filteredProjects.map((project, idx) => (
                      <ProjectCard key={project.id} project={project} index={idx} onOpen={handleOpenProject} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle bottom toggle pill when collapsed for quick discovery */}
        {!showAllDirectory && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllDirectory(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[13px] font-semibold text-[#F6F4FA] hover:border-[#ff4f6e]/50 hover:text-[#ff8a3d] transition-colors shadow-2xs cursor-pointer min-h-[44px]"
            >
              <span>Browse All {allProjects.length} Projects Across {categories.length - 1} Categories</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Dedicated Project Detail View */}
      <ProjectDetailView project={activeProject} allProjects={allProjects} onClose={handleCloseProject} onSelectProject={handleOpenProject} />
    </section>
  );
};
