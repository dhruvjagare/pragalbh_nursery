import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sprout } from 'lucide-react';
import { usePageMeta } from '@/utils/seo';

export const NotFoundPage: React.FC = () => {
  usePageMeta('Page Not Found', 'The requested page could not be found.');

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EDF2EE] text-[#1B3B2B]">
        <Sprout className="h-8 w-8" />
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#6E543E]">404 Error</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1B3B2B] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
        The garden path you followed doesn&rsquo;t exist or may have moved. Return home or browse
        our plant catalog and landscaping portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#F8F5EE] hover:bg-[#254E3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/plants"
          className="inline-flex items-center rounded-full border border-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#1B3B2B] hover:bg-[#EDF2EE]"
        >
          Explore Plants
        </Link>
      </div>
    </div>
  );
};
