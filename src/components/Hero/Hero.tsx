import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { DOC_IMAGES } from '@/assets/documentImages';
import { BUSINESS_INFO } from '@/data/business';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#10241A] text-[#F8F5EE]">
      {/* Real Garden Background Photograph */}
      <div className="absolute inset-0">
        <img
          src={DOC_IMAGES.madhavbaug[0]}
          alt="Lush manicured garden landscape developed by Pragalbh Nursery"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#10241A]/75 via-[#10241A]/65 to-[#10241A]/90 lg:bg-gradient-to-r lg:from-[#10241A]/92 lg:via-[#10241A]/72 lg:to-[#10241A]/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8DA897]/40 bg-[#1B3B2B]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#DCE5DD] backdrop-blur-sm">
              <Leaf className="h-3.5 w-3.5 text-[#8DA897]" />
              <span>{BUSINESS_INFO.shortLocation}</span>
            </div>

            <h1 className="heading-hero mt-5 font-serif font-semibold text-[#FCFBF8]">
              {BUSINESS_INFO.tagline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#DCE5DD] sm:text-lg">
              Welcome to <strong className="font-semibold text-white">{BUSINESS_INFO.name}</strong>
              —a botanical nursery and landscape studio crafting formal and informal gardens,
              terrace retreats, sustainable farms, micro-irrigation systems, and living green gifts.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/plants"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F8F5EE] px-6 py-3.5 text-sm font-semibold text-[#1B3B2B] shadow-md transition hover:bg-[#EFE9DC]"
              >
                <span>Explore Plants</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCE5DD]/60 bg-[#1B3B2B]/60 px-6 py-3.5 text-sm font-semibold text-[#F8F5EE] backdrop-blur-sm transition hover:bg-[#1B3B2B]"
              >
                <span>Explore Our Work</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8DA897]/50 px-6 py-3.5 text-sm font-semibold text-[#DCE5DD] transition hover:border-white hover:text-white"
              >
                <Phone className="h-4 w-4" />
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>

          {/* Editorial Right Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#FCFBF8]/10 p-3 backdrop-blur-md">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={DOC_IMAGES.girirajDream.after}
                  alt="Giriraj Dream Terrace Garden developed by Pragalbh Nursery"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#DCE5DD]">
                    Featured Transformation
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-semibold text-white">
                    Giriraj Dream — Green Building Terrace
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-3 text-center text-xs text-[#DCE5DD]">
                <div className="rounded-xl bg-black/25 px-2 py-2.5">
                  <p className="font-serif text-lg font-bold text-white">13</p>
                  <p className="text-[11px] text-[#B7C7BC]">Services</p>
                </div>
                <div className="rounded-xl bg-black/25 px-2 py-2.5">
                  <p className="font-serif text-lg font-bold text-white">12+</p>
                  <p className="text-[11px] text-[#B7C7BC]">Portfolio Sites</p>
                </div>
                <div className="rounded-xl bg-black/25 px-2 py-2.5">
                  <p className="font-serif text-lg font-bold text-white">AMC</p>
                  <p className="text-[11px] text-[#B7C7BC]">Maintenance</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
