import { BUSINESS_INFO } from '@/data/business';
import { CartItem, PlantProduct } from '@/types';

/**
 * Generates a WhatsApp deep link using `api.whatsapp.com/send` rather than `wa.me`
 * so multi-byte UTF-8 emojis are preserved cleanly without redirect corruption.
 */
export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = BUSINESS_INFO.whatsappNumber
): string {
  const sanitizedNumber = phoneNumber.replace(/[^0-9]/g, '');
  return `https://api.whatsapp.com/send?phone=${sanitizedNumber}&text=${encodeURIComponent(
    message
  )}`;
}

export function buildGeneralEnquiryMessage(serviceName?: string): string {
  if (!serviceName) {
    return [
      `🌿 *Hello ${BUSINESS_INFO.name}!*`,
      ``,
      `I visited your website and would love to connect with your team.`,
      ``,
      `✨ *I am interested in:*`,
      `• 🏡 Landscaping / Terrace Garden`,
      `• 🌱 Nursery Plants & Terrariums`,
      `• 🎁 Green Gifting ("Gift of Earth")`,
      `• 🌳 Garden Maintenance / Farm Management`,
      `• 💧 Micro-Irrigation Systems`,
      ``,
      `📍 *My Location:* _[Please share your city / area]_`,
      `💬 *Details:* _[Briefly tell us what you're looking for]_`,
      ``,
      `Looking forward to hearing from you! 🌱`,
    ].join('\n');
  }

  const lower = serviceName.toLowerCase();

  if (lower.includes('gift')) {
    return [
      `🎁 *Green Gifting Enquiry — ${BUSINESS_INFO.shortName}*`,
      ``,
      `Hello team! I would like to enquire about *${serviceName}*.`,
      ``,
      `🌱 *Occasion:* _[Birthday / Wedding / Anniversary / Corporate]_`,
      `🔢 *Estimated Quantity:* _[e.g., 10 / 50 / 100+ plants]_`,
      `🏺 *Planter Preference:* _[Ceramic / Terracotta / Glass Terrarium]_`,
      `📍 *Delivery Location:* _[Your city / area]_`,
      ``,
      `Please share available plant options and customization details. Thank you! 🌿`,
    ].join('\n');
  }

  if (lower.includes('terrarium')) {
    return [
      `🌿 *Terrarium Concept Enquiry — ${BUSINESS_INFO.shortName}*`,
      ``,
      `Hello team! I am interested in your handcrafted *${serviceName}*.`,
      ``,
      `🌱 *Style:* _[Glass Globe / Open Bowl / Custom Desk Set]_`,
      `🔢 *Quantity:* _[1 / Multiple / Gifting]_`,
      `📍 *Location:* _[Your city / area]_`,
      ``,
      `Please share current designs, sizes, and availability. Thank you! ✨`,
    ].join('\n');
  }

  return [
    `🌿 *Service Enquiry — ${BUSINESS_INFO.shortName}*`,
    ``,
    `Hello team! I would like to enquire about: *${serviceName}*`,
    ``,
    `📋 *Project Details:*`,
    `• 📍 *Site Location:* _[Your city / area]_`,
    `• 📐 *Approx. Area:* _[Sq. ft. / Acres / Balcony size]_`,
    `• 📅 *Preferred Consultation:* _[Weekday / Time]_`,
    ``,
    `Please share how we can schedule a discussion or site assessment. 🙏🌱`,
  ].join('\n');
}

export function buildPlantEnquiryMessage(plant: PlantProduct, quantity = 1): string {
  return [
    `🌱 *Plant Enquiry — ${BUSINESS_INFO.shortName}*`,
    ``,
    `Hello team! I would like to order / enquire about this plant:`,
    ``,
    `🌿 *Plant Name:* *${plant.name}*`,
    `🔬 *Botanical Name:* _${plant.botanicalName}_`,
    `🌺 *Category:* ${plant.category}`,
    `🔢 *Quantity:* *${quantity}*`,
    `💰 *Listed Price:* ₹${plant.price.toLocaleString('en-IN')} each`,
    plant.potIncluded ? `🏺 *Planter Style:* ${plant.potIncluded}` : null,
    ``,
    `📍 *Delivery / Pickup Location:* _[Nadgaon Nursery Pickup / Your City]_`,
    ``,
    `Please confirm stock availability and next steps. Thank you! 🌿`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildCartOrderMessage(
  items: CartItem[],
  subtotal: number,
  customerNote?: { name?: string; phone?: string; location?: string; notes?: string }
): string {
  const lines = [
    `🛒 *NEW PLANT ORDER ENQUIRY — ${BUSINESS_INFO.shortName}*`,
    ``,
    `Hello team! I would like to place an enquiry for the following plants:`,
    ``,
    `📋 *Selected Items:*`,
    ...items.map(
      (item, idx) =>
        `${idx + 1}. 🌱 *${item.plant.name}* × *${item.quantity}* — ₹${(
          item.plant.price * item.quantity
        ).toLocaleString('en-IN')}`
    ),
    ``,
    `💰 *Estimated Subtotal:* *₹${subtotal.toLocaleString('en-IN')}*`,
    `──────────────────────`,
  ];

  if (customerNote?.name || customerNote?.phone || customerNote?.location || customerNote?.notes) {
    lines.push('', `👤 *Customer Details:*`);
    if (customerNote.name) lines.push(`• *Name:* ${customerNote.name}`);
    if (customerNote.phone) lines.push(`• *Phone:* ${customerNote.phone}`);
    if (customerNote.location) lines.push(`• *Location:* ${customerNote.location}`);
    if (customerNote.notes) lines.push(`• *Notes:* _${customerNote.notes}_`);
  }

  lines.push(
    ``,
    `✅ Please confirm nursery stock availability, packaging, and delivery timeline. Thank you! 🌿`
  );

  return lines.join('\n');
}
