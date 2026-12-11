export const BUSINESS_INFO = {
  name: 'Pragalbh Nursery Garden & Farm Developers',
  shortName: 'Pragalbh Nursery',
  tagline: 'Bringing Nature Closer to Your Life.',
  officeAddress:
    'Samarth Nagar, At. Post – Nadgaon, Taluka – Shahapur, District – Thane, Maharashtra',
  shortLocation: 'Nadgaon, Shahapur, Dist. Thane, Maharashtra',
  emails: ['pragalbhnursery2019@gmail.com', 'prashant.jagare@gmail.com'] as const,
  phones: [
    { display: '7769847713', formatted: '+91 77698 47713', tel: '+917769847713' },
    { display: '9699497974', formatted: '+91 96994 97974', tel: '+919699497974' },
  ] as const,
  // Configurable default WhatsApp enquiry destination (without '+' prefix)
  whatsappNumber: '917769847713',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Pragalbh+Nursery+Samarth+Nagar+Nadgaon+Shahapur+Thane+Maharashtra',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Nadgaon%2C%20Shahapur%2C%20Thane%2C%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed',
  businessHours: [
    { days: 'Monday – Saturday', hours: '9:00 AM – 6:30 PM' },
  ] as const,
  leadershipProfile: {
    heading: 'Horticultural Leadership & Field Team',
    designation: 'Senior Horticulturists, Gardeners & Malis',
    summary:
      'Pragalbh Nursery Garden & Farm Developers is guided by qualified senior horticulturists working alongside skilled senior gardeners and Malis. Together, our team plans, executes, and maintains formal and informal softscapes, hardscapes, terrace gardens, farms, micro-irrigation installations, and living green gifts across Thane, Mumbai, Virar, Khopoli, Kalyan, and neighbouring regions.',
  },
};
