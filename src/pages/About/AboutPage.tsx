import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Sprout, Users } from 'lucide-react';
import { BUSINESS_INFO } from '@/data/business';
import { NURSERY_GALLERY } from '@/assets/nurseryGalleryImages';
import { Reveal } from '@/components/common/Reveal';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { buildGeneralEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About Us',
    'Learn about Pragalbh Nursery Garden & Farm Developers — our landscaping philosophy, horticultural team, and Shahapur, Thane office.'
  );

  const { leadershipProfile } = BUSINESS_INFO;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Intro Hero */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
            Who We Are
          </span>
          <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
            {BUSINESS_INFO.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#43524A] sm:text-lg">
            Based in {BUSINESS_INFO.officeAddress}, Pragalbh Nursery Garden &amp; Farm Developers
            plans, designs, executes, and maintains formal and informal hard and soft landscapes.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#43524A]">
            We view landscaping as an evolving botanical craft—starting from the vital grass-root
            stage of <strong>Soilscape</strong> and growing into verdant, enduring compositions
            through strategic plantation, soil and water awareness, and attentive ongoing care.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#F8F5EE] hover:bg-[#254E3A]"
            >
              <span>Explore Our Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton
              message={buildGeneralEnquiryMessage('Consultation & Nursery Visit')}
              label="Connect on WhatsApp"
              variant="outline"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
          <img
            src={NURSERY_GALLERY.palmEstateOverlook}
            alt="Palm estate landscape developed by Pragalbh Nursery"
            className="aspect-[4/5] w-full rounded-2xl border border-[#E2D9C5] object-cover shadow-sm"
          />
          <img
            src={NURSERY_GALLERY.maintenanceCare.hedgeTrimming1}
            alt="Horticultural caretaker trimming sculpted hedges"
            className="mt-6 aspect-[4/5] w-full rounded-2xl border border-[#E2D9C5] object-cover shadow-sm"
          />
        </div>
      </div>

      {/* Areas of Work */}
      <section className="mt-16 rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 sm:p-10">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
            Core Capabilities
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1B3B2B]">
            Landscaping, Farm Development &amp; Horticultural Care
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Leaf,
                title: 'Landscaping & Development',
                text: 'Terrace gardens, private farms, society gardens, housing colonies, bungalow schemes, private lands, and orchards.',
              },
              {
                icon: Users,
                title: 'Qualified Horticultural Team',
                text: 'A proficient team of qualified senior horticulturists paired with skilled senior gardeners and Malis.',
              },
              {
                icon: Sprout,
                title: 'Farm Management',
                text: 'Yield research, soil & water surveys, caretaker training, cultural operations, and self-sustaining crop planning.',
              },
              {
                icon: ShieldCheck,
                title: 'Maintenance Contracts',
                text: 'Periodic site assessments, organic pest treatment, manure & fertilizer schedules, pruning, mowing, and transplantation.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-[#F8F5EE] p-5">
                <item.icon className="h-6 w-6 text-[#1B3B2B]" />
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#1B3B2B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#536259]">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Horticultural Leadership & Team */}
      <section className="mt-16">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#D8CEB8] bg-[#F3EFE4] p-6 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-4">
                <img
                  src={NURSERY_GALLERY.maintenanceCare.hedgeTrimming2}
                  alt="Pragalbh Nursery horticultural team at work"
                  className="aspect-[4/3] w-full rounded-2xl border border-[#E2D9C5] object-cover shadow-sm"
                />
              </div>

              <div className="md:col-span-8 lg:col-span-8">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
                  Our Team
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1B3B2B]">
                  {leadershipProfile.heading}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#557661]">
                  {leadershipProfile.designation}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#43524A]">
                  {leadershipProfile.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-4 border-t border-[#E2D9C5] pt-5 text-xs text-[#536259]">
                  <span>
                    <strong>Office:</strong> {BUSINESS_INFO.shortLocation}
                  </span>
                  <span>
                    <strong>Contact Emails:</strong> {BUSINESS_INFO.emails.join(' / ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
