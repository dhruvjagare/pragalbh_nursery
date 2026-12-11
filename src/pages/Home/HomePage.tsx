import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Droplets,
  Gift,
  Leaf,
  Sprout,
  Trees,
} from 'lucide-react';
import { Hero } from '@/components/Hero/Hero';
import { Reveal } from '@/components/common/Reveal';
import { ServiceCard } from '@/components/ServiceCard/ServiceCard';
import { PlantCard } from '@/components/PlantCard/PlantCard';
import { ProjectCard } from '@/components/ProjectCard/ProjectCard';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider/BeforeAfterSlider';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { SERVICES } from '@/data/services';
import { PLANTS } from '@/data/plants';
import { PROJECTS } from '@/data/projects';
import { CLIENTS } from '@/data/clients';
import { BUSINESS_INFO } from '@/data/business';
import { DOC_IMAGES } from '@/assets/documentImages';
import { NURSERY_GALLERY } from '@/assets/nurseryGalleryImages';
import { buildGeneralEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

const FEATURED_SERVICE_IDS = [
  'landscaping',
  'garden-consultancy-maintenance',
  'farm-management',
  'micro-irrigation',
  'vertical-gardens',
  'terrace-gardens',
];

const SHOWCASE_TRANSFORMATIONS = [
  {
    id: 'giriraj-dream',
    label: 'Giriraj Dream — Terrace Garden',
    before: DOC_IMAGES.girirajDream.before,
    after: DOC_IMAGES.girirajDream.after,
    beforeCaption: 'Raw structural rooftop terrace slab before landscape execution.',
    afterCaption: 'Completed terrace lawn with Plumeria, bamboo planters & glass pergola.',
  },
  {
    id: 'ramratna',
    label: 'Ramratna Engineering — Campus',
    before: DOC_IMAGES.ramratna.borderBefore,
    after: DOC_IMAGES.ramratna.borderAfter,
    beforeCaption: 'Prepared red-soil perimeter bed with staged saplings.',
    afterCaption: 'Established Heliconia, Plumeria, and variegated foliage borders.',
  },
  {
    id: 'uran',
    label: 'Uran Range Forest Office',
    before: DOC_IMAGES.uranForest.before,
    after: DOC_IMAGES.uranForest.after,
    beforeCaption: 'Rocky red-soil terrain prior to landscape development.',
    afterCaption: 'Lush lawn sculpted around preserved natural boulders.',
  },
  {
    id: 'curvilinear-hedges',
    label: 'Curvilinear Hedge & Topiary Garden',
    before: NURSERY_GALLERY.maintenanceCare.hedgeBedPrep,
    after: NURSERY_GALLERY.maintenanceCare.completedCurvedHedges,
    beforeCaption: 'Raised brick planting bed with curved partitions and freshly laid soil.',
    afterCaption: 'Completed double-ribbon Ficus hedges and manicured topiaries.',
  },
];

export const HomePage: React.FC = () => {
  usePageMeta(
    'Home',
    'Pragalbh Nursery Garden & Farm Developers — Landscaping, Garden Maintenance, Farm Management, Micro-Irrigation, Green Gifting, and curated plants in Shahapur, Thane.'
  );

  const [activeTransformIdx, setActiveTransformIdx] = useState(0);
  const activeTransform = SHOWCASE_TRANSFORMATIONS[activeTransformIdx];

  const featuredServices = SERVICES.filter((s) => FEATURED_SERVICE_IDS.includes(s.id));
  const featuredPlants = PLANTS.slice(0, 4);
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div>
      <Hero />

      {/* 1. Introduction to the Nursery */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
                About Pragalbh Nursery
              </span>
              <h2 className="heading-section mt-3 font-serif font-semibold text-[#1B3B2B]">
                Rooted in Soilscape. Crafted into Living Landscapes.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#43524A]">
                Headquartered in {BUSINESS_INFO.shortLocation},{' '}
                <strong className="font-semibold text-[#1B3B2B]">{BUSINESS_INFO.name}</strong> plans,
                designs, and develops land into formal and informal hard and soft landscapes.
                Landscaping begins like an initial sketch at the vital grass-root stage—
                <em>Soilscape</em>—and evolves into a verdant picture through thoughtful planning
                and strategic plantation.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#43524A]">
                Supported by qualified senior horticulturists alongside skilled senior gardeners and
                Malis, we serve terrace gardens, private farms, housing colonies, bungalow schemes,
                institutions, resorts, and orchards with end-to-end execution and care.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-4">
                  <Sprout className="h-5 w-5 text-[#1B3B2B]" />
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#1B3B2B]">
                    Senior Horticulturists &amp; Malis
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#536259]">
                    Qualified horticultural supervision paired with trained on-site caretakers.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-4">
                  <Gift className="h-5 w-5 text-[#6E543E]" />
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#1B3B2B]">
                    Gift of Earth &amp; Terrariums
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#536259]">
                    Thoughtful living plants and glass terrariums for milestones and corporate gifting.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#F8F5EE] transition hover:bg-[#254E3A]"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1B3B2B]/30 px-6 py-3 text-sm font-semibold text-[#1B3B2B] transition hover:bg-[#EDF2EE]"
                >
                  <span>All 13 Services</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#EFE9DC] shadow-sm">
                  <img
                    src={DOC_IMAGES.otherLandscapes[1]}
                    alt="Granite stepped landscape and pavilion garden"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#EFE9DC] shadow-sm">
                  <img
                    src={DOC_IMAGES.terrariums[4]}
                    alt="Handcrafted glass bowl terrarium by Pragalbh Nursery"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-6 sm:space-y-4 sm:pt-10">
                <div className="overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#EFE9DC] shadow-sm">
                  <img
                    src={DOC_IMAGES.verticalGarden[0]}
                    alt="Exterior vertical green wall installation"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#EFE9DC] shadow-sm">
                  <img
                    src={NURSERY_GALLERY.gazeboTerraceGarden[0]}
                    alt="Terrace garden with wooden gazebo and stepping-stone lawn"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. Featured Services */}
      <section className="border-y border-[#E2D9C5]/80 bg-[#F3EFE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
                  What We Do
                </span>
                <h2 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
                  Comprehensive Garden &amp; Farm Solutions
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] hover:underline"
              >
                <span>View All 13 Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Garden Transformation Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
              Real Site Transformations
            </span>
            <h2 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
              From Raw Earth &amp; Concrete to Thriving Greens
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
              Slide across actual project photographs from our portfolio to see how Pragalbh Nursery
              transforms barren terraces, rocky slopes, and industrial perimeters.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {SHOWCASE_TRANSFORMATIONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTransformIdx(idx)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  idx === activeTransformIdx
                    ? 'bg-[#1B3B2B] text-[#F8F5EE] shadow-sm'
                    : 'border border-[#DCE5DD] bg-[#FCFBF8] text-[#1B3B2B] hover:bg-[#EDF2EE]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-4xl">
            <BeforeAfterSlider
              beforeImage={activeTransform.before}
              afterImage={activeTransform.after}
              beforeCaption={activeTransform.beforeCaption}
              afterCaption={activeTransform.afterCaption}
            />
          </div>
        </Reveal>
      </section>

      {/* 4. Featured Plants */}
      <section className="border-y border-[#E2D9C5]/80 bg-[#FCFBF8] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
                  Online Plant Nursery
                </span>
                <h2 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
                  Curated Plants, Gifts &amp; Terrariums
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#536259]">
                  Explore indoor foliage, flowering courtyard shrubs, ornamental palms, succulents,
                  and handcrafted glass terrariums with detailed care guidance.
                </p>
              </div>
              <Link
                to="/plants"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-semibold text-[#F8F5EE] transition hover:bg-[#254E3A]"
              >
                <span>Browse Plant Store</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPlants.map((plant, idx) => (
              <Reveal key={plant.id} delay={idx * 0.05}>
                <PlantCard plant={plant} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Pragalbh Nursery */}
      <section className="bg-[#1B3B2B] py-16 text-[#F8F5EE] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8DA897]">
                Our Method &amp; Commitment
              </span>
              <h2 className="heading-section mt-2 font-serif font-semibold text-[#FCFBF8]">
                Why Property Owners &amp; Institutions Trust Pragalbh Nursery
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Award,
                  title: 'Five-Stage Execution',
                  text: 'Structured Conceptual Design, Design Development, Construction Documentation, Execution, and Post-Project Maintenance.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Caretaker Training & AMC',
                  text: 'Periodic site inspections, organic pest treatment, soil & water checks, plus hands-on caretaker training.',
                },
                {
                  icon: Droplets,
                  title: 'Precision Micro-Irrigation',
                  text: 'Technical land survey, soil testing, foggers, drip lines, pop-ups, and irriguns tailored to crop and turf needs.',
                },
                {
                  icon: Trees,
                  title: 'Ecological Concepts',
                  text: 'Specialized expertise across Miyawaki mini-forests, butterfly gardens, vertical walls, rock gardens, and terrariums.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <pillar.icon className="h-6 w-6 text-[#8DA897]" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C4D3C8]">{pillar.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Featured Projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
                Documented Portfolio
              </span>
              <h2 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
                Featured Landscape &amp; Maintenance Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] hover:underline"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. Our Clients (After Our Work & Before Green Gifting) */}
      <section className="border-y border-[#E2D9C5]/80 bg-[#F3EFE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
                  Trusted Partnerships
                </span>
                <h2 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
                  Our Clients
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#536259]">
                  Partnering with leading builders, hospitality landmarks, educational campuses,
                  healthcare centres, and forest department offices.
                </p>
              </div>
              <Link
                to="/clients"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] hover:underline"
              >
                <span>View Client Profiles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {CLIENTS.map((client, idx) => (
              <Reveal key={client.id} delay={idx * 0.03}>
                <article className="flex h-full flex-col rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#8DA897] hover:shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B3B2B] font-serif text-sm font-bold tracking-wider text-[#F8F5EE]">
                      {client.monogram}
                    </span>
                    <span className="rounded-full bg-[#EDF2EE] px-2.5 py-0.5 text-[10px] font-semibold text-[#1B3B2B]">
                      {client.sector.split(' ')[0]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#1B3B2B]">
                    {client.name}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#6E543E]">
                    {client.role}
                  </p>
                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-[#536259]">
                    {client.description}
                  </p>

                  {client.projectSlug && (
                    <Link
                      to={`/projects/${client.projectSlug}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B2B] hover:underline"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Green Gifting Concept */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF2EE] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B3B2B]">
                <Gift className="h-3.5 w-3.5" />
                <span>Green Gifting Concept</span>
              </div>
              <h2 className="heading-section mt-3 font-serif font-semibold text-[#1B3B2B]">
                Choose Your &ldquo;Gift of Earth&rdquo;
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#43524A] sm:text-base">
                Celebrate Birthdays, Weddings, Anniversaries, and Corporate occasions with living
                indoor plants and handcrafted terrariums—gifts that grow stronger every day instead
                of fading like cut bouquets.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/green-gifting"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#F8F5EE] transition hover:bg-[#254E3A]"
                >
                  <span>Explore Green Gifting</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <WhatsAppButton
                  message={buildGeneralEnquiryMessage('Green Gifting & Corporate Plant Gifts')}
                  label="Custom Gift Enquiry"
                  variant="outline"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <img
                src={DOC_IMAGES.greenGifting[3]}
                alt="Pink Aglaonema ceramic gift planter"
                loading="lazy"
                className="aspect-square w-full rounded-2xl border border-[#E2D9C5] object-cover"
              />
              <img
                src={DOC_IMAGES.greenGifting[4]}
                alt="ZZ Plant ceramic corporate gift pot"
                loading="lazy"
                className="aspect-square w-full rounded-2xl border border-[#E2D9C5] object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9. Customer Enquiry CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#DCE5DD] bg-[#EFE9DC] px-6 py-12 sm:px-12 lg:py-16">
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6E543E]">
                  <Leaf className="h-4 w-4 text-[#1B3B2B]" />
                  <span>Start Your Project</span>
                </div>
                <h2 className="heading-section mt-3 font-serif font-semibold text-[#1B3B2B]">
                  Planning a Terrace Garden, Farm, or Landscape Contract?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#43524A] sm:text-base">
                  Connect with our Shahapur, Thane office to schedule a site assessment, discuss an
                  Annual Maintenance Contract, or enquire about customized Green Gifting plants.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                <WhatsAppButton
                  message={buildGeneralEnquiryMessage()}
                  label="Enquire on WhatsApp"
                  className="w-full"
                />
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B3B2B] bg-transparent px-5 py-3 text-sm font-semibold text-[#1B3B2B] transition hover:bg-[#1B3B2B] hover:text-[#F8F5EE]"
                >
                  <span>Send Enquiry Form</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
