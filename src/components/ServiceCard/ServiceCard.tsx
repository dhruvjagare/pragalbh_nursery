import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceDetailItem } from '@/types';

interface ServiceCardProps {
  service: ServiceDetailItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2D9C5]/80 bg-[#FCFBF8] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DC]">
        <img
          src={service.coverImage}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#FCFBF8]/92 px-3 py-1 text-[11px] font-semibold text-[#1B3B2B] shadow-sm backdrop-blur-sm">
          {service.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">{service.title}</h3>
        <p className="mt-1.5 text-xs font-medium text-[#6E543E]">{service.tagline}</p>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[#536259]">
          {service.description}
        </p>
        <div className="mt-4 border-t border-[#EFE9DC] pt-3.5">
          <Link
            to={`/services#${service.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] transition group-hover:gap-3"
          >
            <span>View Service Scope</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};
