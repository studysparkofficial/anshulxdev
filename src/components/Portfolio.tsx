import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Laptop, Smartphone } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/siteData';
import type { PortfolioCategory, PortfolioProject, WebsiteCategory } from '../types';

const PortfolioPreviewModal = lazy(() =>
  import('./PortfolioPreviewModal').then((m) => ({ default: m.PortfolioPreviewModal }))
);

interface PortfolioProps {
  onRequestSimilar: (category: WebsiteCategory) => void;
}

const CATEGORIES: ('All' | PortfolioCategory)[] = [
  'All',
  'Restaurant',
  'E-commerce',
  'Education',
  'Business',
  'Real-time App',
  'Portfolio',
  'SaaS',
];

export const Portfolio: React.FC<PortfolioProps> = ({ onRequestSimilar }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="relative py-20 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
              Portfolio &amp; Concept Demos
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Explore Interactive Concept Projects
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Each showcase below is an interactive <strong className="text-zinc-200 font-medium">concept project</strong> built to demonstrate layout quality, desktop &amp; mobile responsiveness, and user experience across industries.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-full px-4 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.35)]'
                    : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:bg-white/[0.07] hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/8 bg-[#0b0d14] transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_18px_48px_rgba(0,0,0,0.6)]"
            >
              {/* Desktop + Mobile Mockup Preview Header */}
              <div>
                <div className="relative h-52 overflow-hidden bg-[#07090f] p-4 border-b border-white/8">
                  <div
                    aria-hidden="true"
                    className="absolute -top-10 -right-10 h-36 w-36 rounded-full opacity-25 blur-2xl transition-opacity group-hover:opacity-40"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
                    }}
                  />

                  {/* Top Badges */}
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                      Concept Project
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-zinc-300">
                      {project.category}
                    </span>
                  </div>

                  {/* Desktop + Mobile Mockup Visual */}
                  <div className="relative z-10 mt-2 flex items-end gap-2">
                    {/* Desktop Frame */}
                    <div className="flex-1 rounded-lg border border-white/12 bg-[#0e121d] p-2.5 shadow-lg">
                      <div className="flex items-center justify-between border-b border-white/8 pb-1.5 mb-2">
                        <div className="flex gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                        </div>
                        <Laptop className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                      </div>
                      <div
                        className="h-2 w-16 rounded-full mb-2"
                        style={{
                          background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
                        }}
                      />
                      <div className="space-y-1.5">
                        <div className="h-2 w-4/5 rounded bg-white/15" />
                        <div className="h-2 w-3/5 rounded bg-white/10" />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-1.5">
                        <div className="h-7 rounded bg-white/[0.04] border border-white/6" />
                        <div className="h-7 rounded bg-white/[0.04] border border-white/6" />
                      </div>
                    </div>

                    {/* Mobile Frame */}
                    <div className="w-16 shrink-0 rounded-xl border border-white/15 bg-[#101421] p-1.5 shadow-xl">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="h-0.5 w-4 rounded-full bg-zinc-600" />
                        <Smartphone className="h-2.5 w-2.5 text-zinc-500" aria-hidden="true" />
                      </div>
                      <div
                        className="h-1.5 w-8 rounded-full mb-1.5"
                        style={{
                          background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
                        }}
                      />
                      <div className="space-y-1">
                        <div className="h-4 rounded bg-white/[0.05]" />
                        <div className="h-4 rounded bg-white/[0.05]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <p className="mt-1 text-xs font-medium text-blue-400">{project.tagline}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.features.map((feat) => (
                      <span
                        key={feat}
                        className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-[11px] text-zinc-300"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2.5 border-t border-white/8 px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-white/[0.06] px-3.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] cursor-pointer"
                >
                  <Eye className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  Interactive Demo
                </button>
                <button
                  type="button"
                  onClick={() => onRequestSimilar(project.enquiryCategory)}
                  aria-label={`Request a website like ${project.title}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3.5 text-xs sm:text-sm font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 cursor-pointer"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lazy-Loaded Interactive Demo Modal */}
      {activeProject && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 text-sm text-zinc-300">
              Loading interactive preview...
            </div>
          }
        >
          <PortfolioPreviewModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onRequestSimilar={onRequestSimilar}
          />
        </Suspense>
      )}
    </section>
  );
};
