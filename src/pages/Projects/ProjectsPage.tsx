import React, { useMemo, useState } from 'react';
import { PROJECTS } from '@/data/projects';
import { ProjectCard } from '@/components/ProjectCard/ProjectCard';
import { usePageMeta } from '@/utils/seo';
import { ProjectItem } from '@/types';

const CATEGORIES: ('All' | ProjectItem['category'])[] = [
  'All',
  'Terrace Garden',
  'Landscaping',
  'Maintenance',
  'Forest & Institutional',
  'Residential',
  'Commercial & Resort',
];

export const ProjectsPage: React.FC = () => {
  usePageMeta(
    'Our Work & Portfolio',
    'Browse documented landscaping, terrace garden, hospital maintenance, forest office, resort, and residential projects by Pragalbh Nursery.'
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectItem['category']>('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
          Verified Project Portfolio
        </span>
        <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
          Our Work Across Maharashtra
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
          Every photograph below is from Pragalbh Nursery Garden &amp; Farm Developers’ actual
          portfolio—spanning green-building terrace gardens, institutional grounds, hospitality
          resorts, bungalow estates, and long-term maintenance sites.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              selectedCategory === cat
                ? 'bg-[#1B3B2B] text-[#F8F5EE] shadow-sm'
                : 'border border-[#DCE5DD] bg-[#FCFBF8] text-[#1B3B2B] hover:bg-[#EDF2EE]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-[#536259]">
        Showing <strong className="text-[#1B3B2B]">{filtered.length}</strong> documented{' '}
        {filtered.length === 1 ? 'project' : 'projects'}
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};
