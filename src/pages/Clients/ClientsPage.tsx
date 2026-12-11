import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Hotel,
  Landmark,
  MapPin,
} from 'lucide-react';
import { CLIENTS, CLIENT_SECTORS, ClientSector } from '@/data/clients';
import { Reveal } from '@/components/common/Reveal';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { buildGeneralEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

function SectorIcon({ sector }: { sector: ClientSector }) {
  switch (sector) {
    case 'Real Estate & Builders':
      return <Building2 className="h-4 w-4" />;
    case 'Hospitality & Hotels':
      return <Hotel className="h-4 w-4" />;
    case 'Healthcare & Education':
      return <GraduationCap className="h-4 w-4" />;
    case 'Infrastructure & Government':
      return <Landmark className="h-4 w-4" />;
  }
}

export const ClientsPage: React.FC = () => {
  usePageMeta(
    'Our Clients',
    'Trusted by leading builders, hospitality brands, healthcare & educational institutions, and government offices across Maharashtra.'
  );

  const [selectedSector, setSelectedSector] = useState<'All' | ClientSector>('All');

  const filteredClients = useMemo(() => {
    if (selectedSector === 'All') return CLIENTS;
    return CLIENTS.filter((c) => c.sector === selectedSector);
  }, [selectedSector]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
          Trusted Partnerships
        </span>
        <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
          Our Valued Clients
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
          Pragalbh Nursery Garden &amp; Farm Developers is proud to work alongside leading real
          estate developers, hospitality landmarks, healthcare &amp; educational campuses,
          infrastructure enterprises, and forest department offices.
        </p>
      </div>

      {/* Sector Summary Strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {[
          { label: 'Builders & Real Estate', count: CLIENTS.filter((c) => c.sector === 'Real Estate & Builders').length },
          { label: 'Hospitality & Hotels', count: CLIENTS.filter((c) => c.sector === 'Hospitality & Hotels').length },
          { label: 'Healthcare & Education', count: CLIENTS.filter((c) => c.sector === 'Healthcare & Education').length },
          { label: 'Infra & Government', count: CLIENTS.filter((c) => c.sector === 'Infrastructure & Government').length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-4 shadow-sm"
          >
            <p className="font-serif text-2xl font-bold text-[#1B3B2B] sm:text-3xl">
              {stat.count}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#536259]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Sector Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedSector('All')}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            selectedSector === 'All'
              ? 'bg-[#1B3B2B] text-[#F8F5EE] shadow-sm'
              : 'border border-[#DCE5DD] bg-[#FCFBF8] text-[#1B3B2B] hover:bg-[#EDF2EE]'
          }`}
        >
          All Clients ({CLIENTS.length})
        </button>
        {CLIENT_SECTORS.map((sector) => (
          <button
            key={sector}
            type="button"
            onClick={() => setSelectedSector(sector)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              selectedSector === sector
                ? 'bg-[#1B3B2B] text-[#F8F5EE] shadow-sm'
                : 'border border-[#DCE5DD] bg-[#FCFBF8] text-[#1B3B2B] hover:bg-[#EDF2EE]'
            }`}
          >
            {sector}
          </button>
        ))}
      </div>

      {/* Clients Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredClients.map((client, idx) => (
          <Reveal key={client.id} delay={idx * 0.04}>
            <article className="group flex h-full flex-col rounded-2xl border border-[#E2D9C5]/90 bg-[#FCFBF8] p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#8DA897] hover:shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B3B2B] font-serif text-lg font-bold tracking-wider text-[#F8F5EE] shadow-sm">
                  {client.monogram}
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF2EE] px-3 py-1 text-[11px] font-semibold text-[#1B3B2B]">
                  <SectorIcon sector={client.sector} />
                  <span>{client.sector}</span>
                </span>
              </div>

              <h2 className="mt-5 font-serif text-2xl font-semibold leading-snug text-[#1B3B2B]">
                {client.name}
              </h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#6E543E]">
                {client.role}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#43524A]">
                {client.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE9DC] pt-4 text-xs">
                {client.locationNote && (
                  <span className="inline-flex items-center gap-1 font-medium text-[#536259]">
                    <MapPin className="h-3.5 w-3.5 text-[#6E543E]" />
                    <span>{client.locationNote}</span>
                  </span>
                )}

                {client.projectSlug ? (
                  <Link
                    to={`/projects/${client.projectSlug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1B3B2B] hover:underline"
                  >
                    <span>View Portfolio Case</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 font-medium text-[#557661] hover:text-[#1B3B2B]"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Partnership CTA */}
      <section className="mt-14 rounded-3xl border border-[#DCE5DD] bg-[#EFE9DC] p-6 sm:p-10">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E543E]">
              Work With Us
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1B3B2B]">
              Looking for a Reliable Landscaping &amp; Maintenance Partner?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#43524A] sm:text-base">
              Whether for a residential township, hospitality property, school campus, or corporate
              facility, our team delivers end-to-end execution and Annual Maintenance Contracts.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <WhatsAppButton
              message={buildGeneralEnquiryMessage('Corporate / Institutional Landscaping Partnership')}
              label="Discuss a Project"
              className="w-full"
            />
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B3B2B] px-5 py-3 text-sm font-semibold text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#F8F5EE]"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
