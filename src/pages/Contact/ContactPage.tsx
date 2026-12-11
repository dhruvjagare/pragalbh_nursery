import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO } from '@/data/business';
import { SERVICES } from '@/data/services';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { useToast } from '@/context/ToastContext';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Contact Us',
    'Reach Pragalbh Nursery Garden & Farm Developers in Nadgaon, Shahapur, Thane — phone numbers, email, Nadgaon Nursery map, WhatsApp, and enquiry form.'
  );

  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!service) {
      next.service = 'Please select the service or enquiry type.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitted(true);
    showToast('Enquiry validated! You can also send it directly via WhatsApp.');
  };

  const formattedWhatsAppEnquiry = [
    `🌿 *NEW WEBSITE ENQUIRY — ${BUSINESS_INFO.shortName}*`,
    ``,
    `👤 *Name:* *${name.trim()}*`,
    `📞 *Phone:* ${phone.trim()}`,
    email.trim() ? `📧 *Email:* ${email.trim()}` : null,
    `🌿 *Service Required:* *${service}*`,
    ``,
    `💬 *Message:*`,
    `_${message.trim()}_`,
    ``,
    `✅ Looking forward to connecting with your team! 🌱`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
          Get In Touch
        </span>
        <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
          Contact {BUSINESS_INFO.shortName}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
          Reach out for landscaping consultations, Annual Maintenance Contracts, farm management,
          micro-irrigation surveys, green gifting, or plant availability enquiries.
        </p>
      </div>

      {/* Top Row: Contact Details + Enquiry Form */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Contact Details Card */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B] sm:text-3xl">
                Official Contact Details
              </h2>

              <div className="mt-6 space-y-6 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EDF2EE] text-[#1B3B2B]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1B3B2B]">Nadgaon Nursery &amp; Office</p>
                    <p className="mt-0.5 leading-relaxed text-[#43524A]">
                      {BUSINESS_INFO.officeAddress}
                    </p>
                    <a
                      href={BUSINESS_INFO.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1F5E3B] hover:underline"
                    >
                      <span>Open Nadgaon Nursery in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EDF2EE] text-[#1B3B2B]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1B3B2B]">Phone Numbers (Click to Call)</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {BUSINESS_INFO.phones.map((p) => (
                        <a
                          key={p.display}
                          href={`tel:${p.tel}`}
                          className="rounded-full border border-[#DCE5DD] bg-[#F8F5EE] px-3.5 py-1.5 text-xs font-semibold text-[#1B3B2B] transition hover:border-[#1B3B2B] hover:bg-[#EDF2EE]"
                        >
                          {p.formatted}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EDF2EE] text-[#1B3B2B]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#1B3B2B]">Email Addresses</p>
                    <div className="mt-1 flex flex-col gap-1 break-all">
                      {BUSINESS_INFO.emails.map((addr) => (
                        <a
                          key={addr}
                          href={`mailto:${addr}`}
                          className="text-sm text-[#1F5E3B] hover:underline"
                        >
                          {addr}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EDF2EE] text-[#1B3B2B]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="w-full">
                    <p className="font-semibold text-[#1B3B2B]">Business Hours</p>
                    <div className="mt-1.5 space-y-1 text-sm text-[#43524A]">
                      {BUSINESS_INFO.businessHours.map((row) => (
                        <div key={row.days} className="flex flex-wrap justify-between gap-2">
                          <span className="font-medium text-[#1B3B2B]">{row.days}:</span>
                          <span>{row.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#EFE9DC] pt-6">
              <WhatsAppButton
                message={buildGeneralEnquiryMessage()}
                label="Chat Immediately on WhatsApp"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7">
          <div className="h-full rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 shadow-sm sm:p-8">
            <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B]">
              Send an Enquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#536259]">
              Fill out the form below to prepare your enquiry for email or instant WhatsApp handoff.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#B7C7BC] bg-[#EDF2EE] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1F5E3B]" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                      Enquiry Ready to Send
                    </h3>
                    <p className="mt-1 text-sm text-[#43524A]">
                      Thank you, <strong>{name}</strong>. Send your enquiry directly via WhatsApp
                      or email below so our team receives it immediately.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(formattedWhatsAppEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F5E3B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#17492D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp Now</span>
                  </a>
                  <a
                    href={`mailto:${BUSINESS_INFO.emails[0]}?subject=${encodeURIComponent(
                      `Website Enquiry: ${service}`
                    )}&body=${encodeURIComponent(formattedWhatsAppEnquiry)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#1B3B2B] hover:bg-white"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Email Draft</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setService('');
                      setMessage('');
                    }}
                    className="text-xs font-semibold text-[#6E543E] underline sm:ml-auto"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-3 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-3 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-3 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]"
                    >
                      Service Required *
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-3 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
                    >
                      <option value="">Select a service...</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Plant Order / Nursery Enquiry">
                        Plant Order / Nursery Enquiry
                      </option>
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]"
                  >
                    Project / Enquiry Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your site location, approximate area or plant needs, and preferred timing..."
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-3 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-sm font-semibold text-[#F8F5EE] shadow-sm transition hover:bg-[#254E3A] sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Prepare &amp; Submit Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Expanded Full-Width Nadgaon Nursery Google Map Section */}
      <section className="mt-10 overflow-hidden rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EFE9DC] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1B3B2B] text-[#F8F5EE]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                Visit Our Nadgaon Nursery
              </h2>
              <p className="mt-0.5 text-sm text-[#536259]">{BUSINESS_INFO.officeAddress}</p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-xs font-semibold text-[#F8F5EE] transition hover:bg-[#254E3A] sm:text-sm"
          >
            <span>Get Directions on Google Maps</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <iframe
          title="Pragalbh Nursery — Nadgaon, Shahapur, Dist. Thane Location Map"
          src={BUSINESS_INFO.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border-0 sm:h-96 lg:h-[440px]"
        />
      </section>
    </div>
  );
};
