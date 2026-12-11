import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  phoneNumber?: string;
  variant?: 'primary' | 'outline' | 'subtle';
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  label = 'Enquire on WhatsApp',
  phoneNumber,
  variant = 'primary',
  className = '',
}) => {
  const href = buildWhatsAppUrl(message, phoneNumber);

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#1F5E3B] text-[#FCFBF8] hover:bg-[#17492D] shadow-sm'
      : variant === 'outline'
        ? 'border border-[#1F5E3B] text-[#1F5E3B] bg-transparent hover:bg-[#1F5E3B] hover:text-[#FCFBF8]'
        : 'bg-[#E9F1EC] text-[#1B3B2B] hover:bg-[#DCE5DD]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:ring-offset-2 ${variantClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
};
