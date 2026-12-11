import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, SplitSquareHorizontal } from 'lucide-react';
import { ProjectItem } from '@/types';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2D9C5]/80 bg-[#FCFBF8] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/projects/${project.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DC]">
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#1B3B2B]/90 px-3 py-1 text-[11px] font-semibold text-[#F8F5EE] backdrop-blur-sm">
            {project.category}
          </span>
          {project.beforeAfterPairs.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FCFBF8]/92 px-2.5 py-1 text-[11px] font-semibold text-[#4A3728] shadow-sm backdrop-blur-sm">
              <SplitSquareHorizontal className="h-3 w-3" />
              <span>Before / After</span>
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#6E543E]">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{project.location}</span>
        </div>

        <Link to={`/projects/${project.slug}`} className="mt-1.5 block">
          <h3 className="font-serif text-xl font-semibold leading-snug text-[#1B3B2B] transition group-hover:text-[#2F644B] sm:text-2xl">
            {project.title}
          </h3>
        </Link>

        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#557661]">
          {project.serviceType}
        </p>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#536259]">
          {project.summary}
        </p>

        <div className="mt-4 border-t border-[#EFE9DC] pt-3.5">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] transition group-hover:gap-3"
          >
            <span>Explore Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};
