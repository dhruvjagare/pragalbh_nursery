import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Expand, MapPin, Wrench } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider/BeforeAfterSlider';
import { ImageLightbox } from '@/components/ImageLightbox/ImageLightbox';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { ProjectCard } from '@/components/ProjectCard/ProjectCard';
import { buildGeneralEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  usePageMeta(
    project ? project.title : 'Project Not Found',
    project ? project.summary : 'Landscape project details'
  );

  useEffect(() => {
    setLightboxIdx(null);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-[#1B3B2B]">Project Not Found</h1>
        <p className="mt-3 text-sm text-[#536259]">
          The requested portfolio entry could not be found.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#F8F5EE]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);
  const lightboxImages = project.gallery.map((g) => ({
    src: g.src,
    caption: g.caption,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Our Work</span>
      </Link>

      {/* Project Header */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-[#EDF2EE] px-3 py-1 text-xs font-semibold text-[#1B3B2B]">
            {project.category}
          </span>
          <h1 className="heading-section mt-3 font-serif font-semibold text-[#1B3B2B]">
            {project.title}
          </h1>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#536259]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#6E543E]" />
              <span>{project.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wrench className="h-4 w-4 text-[#2F644B]" />
              <span>{project.serviceType}</span>
            </span>
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#43524A]">{project.description}</p>

          <div className="mt-6 rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-5">
            <h2 className="font-serif text-xl font-semibold text-[#1B3B2B]">
              Documented Scope Highlights
            </h2>
            <ul className="mt-3 space-y-2">
              {project.scopeHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#43524A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F644B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              message={buildGeneralEnquiryMessage(`Project Enquiry similar to ${project.title}`)}
              label="Discuss a Similar Project"
            />
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#1B3B2B] px-5 py-3 text-sm font-semibold text-[#1B3B2B] transition hover:bg-[#EDF2EE]"
            >
              Request Site Visit
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="group relative block w-full overflow-hidden rounded-3xl border border-[#E2D9C5] bg-[#EFE9DC] shadow-sm"
          >
            <img
              src={project.coverImage}
              alt={project.title}
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" />
              <span>Expand Photo</span>
            </span>
          </button>
        </div>
      </div>

      {/* Before / After Comparisons */}
      {project.beforeAfterPairs.length > 0 && (
        <section className="mt-14 space-y-8 rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-5 sm:p-8 lg:p-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
              Site Transformation
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1B3B2B]">
              Before &amp; After Comparison
            </h2>
          </div>

          <div className="space-y-10">
            {project.beforeAfterPairs.map((pair) => (
              <BeforeAfterSlider
                key={pair.label}
                title={pair.label}
                beforeImage={pair.beforeImage}
                afterImage={pair.afterImage}
                beforeCaption={pair.beforeCaption}
                afterCaption={pair.afterCaption}
              />
            ))}
          </div>
        </section>
      )}

      {/* Project Photo Gallery */}
      <section className="mt-14">
        <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B]">Project Photo Gallery</h2>
        <p className="mt-1 text-sm text-[#536259]">
          Click any photograph to open full-screen lightbox view.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.gallery.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE9DC]">
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {item.stage && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#1B3B2B]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F8F5EE]">
                    {item.stage}
                  </span>
                )}
              </div>
              <p className="p-4 text-xs leading-relaxed text-[#43524A] sm:text-sm">
                {item.caption}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* More Projects */}
      <section className="mt-16 border-t border-[#E2D9C5] pt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B]">More Portfolio Work</h2>
          <Link to="/projects" className="text-sm font-semibold text-[#1B3B2B] hover:underline">
            View All Projects
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {otherProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
