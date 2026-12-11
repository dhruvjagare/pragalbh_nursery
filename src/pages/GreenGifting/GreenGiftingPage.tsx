import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Cake, Gift, Heart, Sparkles } from 'lucide-react';
import { DOC_IMAGES } from '@/assets/documentImages';
import { PLANTS } from '@/data/plants';
import { PlantCard } from '@/components/PlantCard/PlantCard';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { Reveal } from '@/components/common/Reveal';
import { buildGeneralEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

const OCCASIONS = [
  {
    icon: Cake,
    title: 'Birthdays',
    description:
      'Replace fleeting cut bouquets with a potted indoor foliage plant or glass terrarium that grows year after year.',
  },
  {
    icon: Heart,
    title: 'Weddings & Anniversaries',
    description:
      'Meaningful living mementoes for wedding favours, return gifts, and milestone anniversaries.',
  },
  {
    icon: Briefcase,
    title: 'Corporate Gifting',
    description:
      'Desk-ready Aglaonema, ZZ plants, Pothos, and custom ceramic planters for client appreciation and team milestones.',
  },
  {
    icon: Sparkles,
    title: 'Festive & Housewarming',
    description:
      'Curated "Gift of Earth" plant hampers styled in ceramic, terracotta, and glass containers.',
  },
];

export const GreenGiftingPage: React.FC = () => {
  usePageMeta(
    'Green Gifting — Gift of Earth',
    'Discover the Green Gifting Concept by Pragalbh Nursery — living plant gifts for birthdays, anniversaries, weddings, and corporate gifting.'
  );

  const giftPlants = PLANTS.filter((p) => p.isGiftable);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Editorial Hero */}
      <div className="grid items-center gap-10 rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF2EE] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B3B2B]">
            <Gift className="h-3.5 w-3.5" />
            <span>Innovative Concepts</span>
          </div>
          <h1 className="heading-section mt-4 font-serif font-semibold text-[#1B3B2B]">
            The Green Gifting Concept — &ldquo;Gift of Earth&rdquo;
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#43524A]">
            Introduced by Pragalbh Nursery Garden &amp; Farm Developers, our Green Gifting Concept
            breaks away from short-lived traditional gifts like cut flowers, bouquets, and
            chocolates.
          </p>
          <p className="mt-3 text-base leading-relaxed text-[#43524A]">
            By choosing to gift a living plant for every celebration, you contribute toward caring
            for the Earth—giving a token of expression that stands tall for years and gets
            remembered every day with a growing life. Choose your <strong>Gift of Earth</strong>.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <WhatsAppButton
              message={buildGeneralEnquiryMessage('Customized Green Gifting / Bulk Plant Gifts')}
              label="Enquire About Custom Plant Gifts"
            />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#1B3B2B] px-5 py-3 text-sm font-semibold text-[#1B3B2B] transition hover:bg-[#EDF2EE]"
            >
              <span>Request Bulk Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Real DOCX Gift Planter Collage */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <img
            src={DOC_IMAGES.greenGifting[3]}
            alt="Pink Aglaonema ceramic gift planter with LECA topping"
            className="aspect-[4/5] w-full rounded-2xl border border-[#E2D9C5] object-cover"
          />
          <div className="space-y-3">
            <img
              src={DOC_IMAGES.greenGifting[0]}
              alt="Spider plant in white bird-motif ceramic gift pot"
              className="aspect-square w-full rounded-2xl border border-[#E2D9C5] object-cover"
            />
            <img
              src={DOC_IMAGES.greenGifting[4]}
              alt="ZZ Plant in textured cream ceramic gift planter"
              className="aspect-square w-full rounded-2xl border border-[#E2D9C5] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Occasions Grid */}
      <section className="mt-14">
        <Reveal>
          <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B]">
            Thoughtful Living Gifts for Every Occasion
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OCCASIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-5 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF2EE] text-[#1B3B2B]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#1B3B2B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#536259]">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Giftable Plant Cards */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
              Gift of Earth
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1B3B2B]">
              Popular Green Gifting &amp; Terrarium Picks
            </h2>
          </div>
          <Link to="/plants" className="text-sm font-semibold text-[#1B3B2B] hover:underline">
            Explore Full Plant Store
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {giftPlants.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      </section>
    </div>
  );
};
