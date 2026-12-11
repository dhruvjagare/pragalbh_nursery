import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BrandMark } from '@/components/common/BrandMark';
import { BUSINESS_INFO } from '@/data/business';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#10241A] text-[#E6ECE7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark className="h-11 w-11 shrink-0" light />
              <div>
                <p className="font-serif text-xl font-bold text-[#F8F5EE]">
                  {BUSINESS_INFO.shortName}
                </p>
                <p className="text-xs uppercase tracking-[0.15em] text-[#8DA897]">
                  Garden &amp; Farm Developers
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#C4D3C8]">
              {BUSINESS_INFO.tagline} Designing, executing, and maintaining formal and informal
              landscapes, terrace gardens, farms, and living green gifts across Maharashtra.
            </p>
            <a
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#254E3A] px-4 py-2.5 text-xs font-semibold text-[#F8F5EE] transition hover:bg-[#2F644B]"
            >
              <MessageCircle className="h-4 w-4 text-[#8DA897]" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F8F5EE]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C4D3C8]">
              <li>
                <Link to="/plants" className="transition hover:text-white">
                  Plants &amp; Online Store
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-white">
                  Landscaping &amp; Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition hover:text-white">
                  Project Portfolio
                </Link>
              </li>
              <li>
                <Link to="/clients" className="transition hover:text-white">
                  Our Clients
                </Link>
              </li>
              <li>
                <Link to="/green-gifting" className="transition hover:text-white">
                  Green Gifting Concept
                </Link>
              </li>
              <li>
                <Link to="/garden-ideas" className="transition hover:text-white">
                  Garden Ideas &amp; Inspiration
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F8F5EE]">Our Expertise</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C4D3C8]">
              <li>
                <Link to="/services#landscaping" className="transition hover:text-white">
                  Hard &amp; Soft Landscaping
                </Link>
              </li>
              <li>
                <Link
                  to="/services#garden-consultancy-maintenance"
                  className="transition hover:text-white"
                >
                  Garden Maintenance Contracts
                </Link>
              </li>
              <li>
                <Link to="/services#farm-management" className="transition hover:text-white">
                  Farm Management
                </Link>
              </li>
              <li>
                <Link to="/services#micro-irrigation" className="transition hover:text-white">
                  Micro-Irrigation Systems
                </Link>
              </li>
              <li>
                <Link to="/services#vertical-gardens" className="transition hover:text-white">
                  Vertical &amp; Terrace Gardens
                </Link>
              </li>
              <li>
                <Link to="/services#terrarium-concepts" className="transition hover:text-white">
                  Terrarium &amp; Miyawaki Concepts
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#F8F5EE]">Contact Office</h3>
            <div className="space-y-3 text-sm text-[#C4D3C8]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8DA897]" />
                <div className="space-y-1">
                  <p className="leading-relaxed">{BUSINESS_INFO.officeAddress}</p>
                  <a
                    href={BUSINESS_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#8DA897] underline-offset-2 transition hover:text-white hover:underline"
                  >
                    View Nadgaon Nursery on Google Maps &rarr;
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8DA897]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {BUSINESS_INFO.phones.map((p) => (
                    <a
                      key={p.display}
                      href={`tel:${p.tel}`}
                      className="transition hover:text-white"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8DA897]" />
                <div className="flex flex-col gap-1 break-all">
                  {BUSINESS_INFO.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="transition hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9BB0A1] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Samarth Nagar, Nadgoan, Shahapur, Dist. Thane, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
};
