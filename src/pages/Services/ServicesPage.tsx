import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Expand } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { ImageLightbox, LightboxImage } from '@/components/ImageLightbox/ImageLightbox';
import { buildGeneralEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

export const ServicesPage: React.FC = () => {
  usePageMeta(
    'Our Services',
    'Explore all 13 landscaping, consultancy, farm management, micro-irrigation, water bodies, vertical garden, terrace garden, and green concept services.'
  );

  const location = useLocation();
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [location.hash]);

  const openGallery = (title: string, images: string[], startIdx = 0) => {
    setLightboxImages(images.map((src, i) => ({ src, caption: `${title} — Image ${i + 1}` })));
    setLightboxIdx(startIdx);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
          Horticultural &amp; Landscaping Expertise
        </span>
        <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
          Our Services &amp; Specialized Concepts
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
          From initial Soilscape engineering and five-stage landscape execution to Annual
          Maintenance Contracts, farm productivity planning, micro-irrigation, and botanical gifting.
        </p>
      </div>

      {/* Quick Anchor Pills */}
      <div className="mt-8 flex flex-wrap gap-2 rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-4">
        {SERVICES.map((service) => (
          <a
            key={service.id}
            href={`#${service.slug}`}
            className="rounded-full border border-[#DCE5DD] bg-[#F8F5EE] px-3.5 py-1.5 text-xs font-semibold text-[#1B3B2B] transition hover:border-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#F8F5EE]"
          >
            {service.shortTitle}
          </a>
        ))}
      </div>

      {/* All 13 Detailed Service Sections */}
      <div className="mt-12 space-y-12">
        {SERVICES.map((service, index) => {
          const images = service.gallery && service.gallery.length > 0 ? service.gallery : [service.coverImage];
          const isReversed = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-5 shadow-sm sm:p-8 lg:p-10"
            >
              <div className="grid items-start gap-8 lg:grid-cols-12">
                {/* Image Column */}
                <div className={`space-y-3 lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => openGallery(service.title, images, 0)}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#EFE9DC] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]"
                  >
                    <img
                      src={images[0]}
                      alt={service.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#10241A]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      <Expand className="h-3.5 w-3.5" />
                      <span>View Photo</span>
                    </span>
                  </button>

                  {images.length > 1 && (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {images.slice(1).map((img, i) => (
                        <button
                          key={`${img}-${i}`}
                          type="button"
                          onClick={() => openGallery(service.title, images, i + 1)}
                          className="overflow-hidden rounded-xl border border-[#E2D9C5] bg-[#EFE9DC]"
                        >
                          <img
                            src={img}
                            alt={`${service.title} detail ${i + 2}`}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover transition hover:scale-105"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Details Column */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                  <span className="inline-block rounded-full bg-[#EDF2EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1B3B2B]">
                    {service.category}
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1B3B2B] sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#6E543E]">{service.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#43524A] sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-6 space-y-4">
                    {service.stagesOrFeatures.map((group) => (
                      <div
                        key={group.title}
                        className="rounded-2xl border border-[#EFE9DC] bg-[#F8F5EE] p-4 sm:p-5"
                      >
                        <h3 className="font-serif text-xl font-semibold text-[#1B3B2B]">
                          {group.title}
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {group.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#43524A] sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F644B]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <WhatsAppButton
                      message={buildGeneralEnquiryMessage(service.title)}
                      label={`Enquire About ${service.shortTitle}`}
                    />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
