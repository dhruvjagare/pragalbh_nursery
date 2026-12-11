import React, { useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';
import { DOC_IMAGES } from '@/assets/documentImages';
import { NURSERY_GALLERY } from '@/assets/nurseryGalleryImages';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { ImageLightbox, LightboxImage } from '@/components/ImageLightbox/ImageLightbox';
import { Reveal } from '@/components/common/Reveal';
import { buildGeneralEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

interface EditorialIdea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  images: string[];
}

const GARDEN_IDEAS: EditorialIdea[] = [
  {
    id: 'terrarium-concepts',
    title: 'Terrarium Concepts',
    subtitle: 'Living miniature landscapes sculpted inside clear glass globes and bowls',
    description:
      'Designed as self-contained tabletop ecosystems, our terrariums layer LECA hydro-clay balls, lava grit, natural river pebbles, weathered driftwood, Haworthia succulents, and colourful Fittonia nerve plants with charming miniature accents.',
    highlights: [
      'Layered drainage media for healthy indoor roots',
      'Open bowls and classic glass globes for desks and gifting',
      'Low-water care requiring only light indirect light',
    ],
    images: [
      DOC_IMAGES.terrariums[0],
      DOC_IMAGES.terrariums[4],
      DOC_IMAGES.terrariums[6],
      DOC_IMAGES.terrariums[7],
    ],
  },
  {
    id: 'butterfly-gardens',
    title: 'Butterfly Gardens',
    subtitle: 'Pollinator-friendly flowering beds bursting with layered colour and nectar',
    description:
      'Butterfly gardens transform boundary edges, parks, and campus lawns into vibrant ecological corridors using nectar-rich flowering borders—such as purple Stachytarpheta (Porterweed), Pentas, Ixora, and contrasting purple-green foliage bands.',
    highlights: [
      'Curated host and nectar plant species for local butterflies',
      'Layered colour strips creating year-round visual interest',
      'Ideal for housing societies, schools, campuses, and resorts',
    ],
    images: [DOC_IMAGES.butterflyGarden],
  },
  {
    id: 'miyawaki-gardens',
    title: 'Miyawaki Gardens',
    subtitle: 'Dense multi-strata native mini-forests built for rapid ecological canopy',
    description:
      'Inspired by the dense native plantation approach, our Miyawaki beds pack diverse indigenous saplings closely into conditioned organic soil—accelerating canopy shade, soil biodiversity, and natural cooling in compact plots.',
    highlights: [
      'High-density planting of tagged native tree & shrub species',
      'Rich soil preparation to accelerate early root establishment',
      'Creates self-sustaining urban green lungs in small footprints',
    ],
    images: [DOC_IMAGES.miyawakiGarden],
  },
  {
    id: 'rock-gardens',
    title: 'Rock Gardens',
    subtitle: 'Sculptural boulders, white marble chips, red gravel, and drought-hardy greens',
    description:
      'Combining bold stone textures with low-water botanical structure, our rock gardens pair natural boulders, contrasting white and red stone chips, stepping slabs, Mondo grass, Cycas palms, Plumeria, and clipped evergreen topiaries.',
    highlights: [
      'Low-water, clean-edged mineral and gravel garden geometry',
      'Contrasting stone chips highlighting green & burgundy foliage',
      'Well suited for bungalow entrances, resorts, and sun-baked corners',
    ],
    images: [...DOC_IMAGES.rockGarden, NURSERY_GALLERY.rockeryShadeLawn],
  },
  {
    id: 'vertical-gardens',
    title: 'Vertical Gardens',
    subtitle: 'Lush multi-species green walls bringing life to compound walls & driveways',
    description:
      'When ground space is tight, vertical gardens turn perimeter walls, driveway corridors, and terrace partitions into cool, textured living walls layered with variegated foliage, ferns, spider plants, and cascading creepers.',
    highlights: [
      'Maximizes greenery along narrow driveways and utility walls',
      'Foliage textures matched to sunlight and shade conditions',
      'Reduces surface heat and softens architectural concrete',
    ],
    images: [DOC_IMAGES.verticalGarden[0], DOC_IMAGES.verticalGarden[1], DOC_IMAGES.girirajJewels.after],
  },
  {
    id: 'indoor-plant-arrangements',
    title: 'Indoor Plant Arrangements',
    subtitle: 'Warm timber stands, brass planters, and resilient air-purifying foliage',
    description:
      'Thoughtfully proportioned indoor plant groupings elevate offices, living rooms, and dining corners—pairing handcrafted wooden two-tier stands and brushed brass or ceramic pots with trailing Pothos, Sansevieria, and variegated foliage.',
    highlights: [
      'Custom wooden plant stands and metallic or ceramic cachepots',
      'Hardy low-light indoor varieties suited for Indian interiors',
      'Balanced height layering for corners, desks, and reception zones',
    ],
    images: [...DOC_IMAGES.indoorArrangements, ...NURSERY_GALLERY.shadedCorridorPlanting],
  },
];

export const GardenIdeasPage: React.FC = () => {
  usePageMeta(
    'Garden Ideas & Inspiration',
    'Editorial inspiration showcasing Terrarium Concepts, Butterfly Gardens, Miyawaki Gardens, Rock Gardens, Vertical Gardens, and Indoor Plant Arrangements.'
  );

  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openLightbox = (title: string, images: string[], idx: number) => {
    setLightboxImages(images.map((src, i) => ({ src, caption: `${title} — ${i + 1}` })));
    setLightboxIdx(idx);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
          <Sparkles className="h-4 w-4" />
          <span>Editorial Botanical Inspiration</span>
        </div>
        <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
          Garden Ideas &amp; Living Concepts
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
          Explore signature landscape concepts from our portfolio—ranging from miniature glass
          terrariums and indoor wooden stand arrangements to butterfly corridors and Miyawaki
          mini-forests.
        </p>
      </div>

      {/* Quick Jump */}
      <div className="mt-8 flex flex-wrap gap-2">
        {GARDEN_IDEAS.map((idea) => (
          <a
            key={idea.id}
            href={`#${idea.id}`}
            className="rounded-full border border-[#DCE5DD] bg-[#FCFBF8] px-4 py-1.5 text-xs font-semibold text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#F8F5EE]"
          >
            {idea.title}
          </a>
        ))}
      </div>

      {/* Editorial Sections */}
      <div className="mt-12 space-y-14">
        {GARDEN_IDEAS.map((idea, index) => (
          <Reveal key={idea.id}>
            <article
              id={idea.id}
              className="scroll-mt-24 rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 shadow-sm sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
                    Concept {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1B3B2B] sm:text-4xl">
                    {idea.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#557661]">{idea.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#43524A] sm:text-base">
                    {idea.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#EFE9DC] pt-4 text-sm text-[#43524A]">
                    {idea.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B3B2B]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <WhatsAppButton
                      message={buildGeneralEnquiryMessage(idea.title)}
                      label={`Plan a ${idea.title.replace(/s$/, '')}`}
                      variant="outline"
                    />
                  </div>
                </div>

                <div
                  className={`grid gap-3 lg:col-span-7 ${
                    idea.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                  } ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  {idea.images.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => openLightbox(idea.title, idea.images, i)}
                      className="group relative overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#EFE9DC]"
                    >
                      <img
                        src={img}
                        alt={`${idea.title} example ${i + 1}`}
                        loading="lazy"
                        className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                          idea.images.length === 1 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                        }`}
                      />
                      <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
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
