import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandMark } from '@/components/common/BrandMark';
import { useCart } from '@/context/CartContext';
import { BUSINESS_INFO } from '@/data/business';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/plants', label: 'Plants' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Our Work' },
  { to: '/clients', label: 'Our Clients' },
  { to: '/green-gifting', label: 'Green Gifting' },
  { to: '/garden-ideas', label: 'Garden Ideas' },
  { to: '/about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E2D9C5]/80 bg-[#FCFBF8]/95 shadow-sm backdrop-blur-md'
          : 'border-b border-[#E2D9C5]/50 bg-[#F8F5EE]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] rounded-lg"
        >
          <BrandMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-lg font-bold tracking-tight text-[#1B3B2B] sm:text-xl">
              Pragalbh Nursery
            </span>
            <span className="hidden truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6E543E] sm:block">
              Garden &amp; Farm Developers
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition xl:px-3 xl:text-sm ${
                  isActive
                    ? 'bg-[#1B3B2B] text-[#F8F5EE]'
                    : 'text-[#2C3A32] hover:bg-[#E9EFEA] hover:text-[#1B3B2B]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <Link
            to="/cart"
            aria-label={`Shopping cart with ${totalItems} items`}
            className="relative inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#DCE5DD] bg-[#FCFBF8] px-3 text-sm font-semibold text-[#1B3B2B] transition hover:border-[#1B3B2B] hover:bg-[#EDF2EE] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1B3B2B] px-1.5 text-[11px] font-bold text-[#F8F5EE]">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            to="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#1B3B2B] px-4 py-2.5 text-sm font-semibold text-[#F8F5EE] shadow-sm transition hover:bg-[#254E3A] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] focus:ring-offset-2 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Contact Us</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5DD] bg-[#FCFBF8] text-[#1B3B2B] transition hover:bg-[#EDF2EE] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#E2D9C5] bg-[#FCFBF8] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? 'bg-[#1B3B2B] text-[#F8F5EE]'
                        : 'text-[#1C2621] hover:bg-[#EDF2EE]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-2">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B3B2B] px-4 py-3 text-base font-semibold text-[#F8F5EE]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Contact Us</span>
                </Link>
              </div>
              <p className="pt-2 text-center text-xs text-[#536259]">
                {BUSINESS_INFO.shortLocation} &bull; {BUSINESS_INFO.phones[1].display}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
