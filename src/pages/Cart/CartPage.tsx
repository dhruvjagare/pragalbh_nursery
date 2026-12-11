import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { buildCartOrderMessage, buildWhatsAppUrl } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

export const CartPage: React.FC = () => {
  usePageMeta(
    'Shopping Cart',
    'Review your selected plants and send a WhatsApp order enquiry to Pragalbh Nursery Garden & Farm Developers.'
  );

  const { items, totalItems, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  const handleCheckoutWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildCartOrderMessage(items, subtotal, {
      name: customerName.trim() || undefined,
      phone: customerPhone.trim() || undefined,
      location: deliveryLocation.trim() || undefined,
      notes: orderNotes.trim() || undefined,
    });
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your order summary');
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EDF2EE] text-[#1B3B2B]">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-serif text-4xl font-semibold text-[#1B3B2B]">
          Your Plant Cart is Empty
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#536259]">
          Explore our sample catalog of indoor plants, flowering shrubs, trees, succulents, and
          handcrafted terrariums to build your enquiry list.
        </p>
        <Link
          to="/plants"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-7 py-3.5 text-sm font-semibold text-[#F8F5EE] transition hover:bg-[#254E3A]"
        >
          <span>Browse Plants</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
            Order Enquiry Cart
          </span>
          <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
            Your Selected Plants ({totalItems})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            clearCart();
            showToast('Cart cleared', 'info');
          }}
          className="text-xs font-semibold text-[#6E543E] underline hover:text-[#1B3B2B]"
        >
          Clear All Items
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Cart Items List */}
        <div className="space-y-4 lg:col-span-7">
          {items.map(({ plant, quantity }) => (
            <div
              key={plant.id}
              className="flex flex-col gap-4 rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <Link
                to={`/plants/${plant.slug}`}
                className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-[#EFE9DC] sm:h-28 sm:w-32"
              >
                <img
                  src={plant.images[0]}
                  alt={plant.name}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E543E]">
                  {plant.category}
                </span>
                <Link to={`/plants/${plant.slug}`}>
                  <h2 className="font-serif text-xl font-semibold text-[#1B3B2B] hover:underline">
                    {plant.name}
                  </h2>
                </Link>
                <p className="mt-0.5 text-sm font-semibold text-[#2F644B]">
                  ₹{plant.price.toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-normal text-[#536259]">each</span>
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-full border border-[#DCE5DD] bg-[#F8F5EE] p-0.5">
                    <button
                      type="button"
                      onClick={() => updateQuantity(plant.id, quantity - 1)}
                      aria-label={`Decrease quantity of ${plant.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] hover:bg-[#EDF2EE]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold text-[#1B3B2B]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(plant.id, quantity + 1)}
                      aria-label={`Increase quantity of ${plant.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] hover:bg-[#EDF2EE]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-base font-bold text-[#1B3B2B]">
                      ₹{(plant.price * quantity).toLocaleString('en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromCart(plant.id);
                        showToast(`Removed "${plant.name}" from cart`, 'info');
                      }}
                      aria-label={`Remove ${plant.name}`}
                      className="rounded-full p-2 text-[#6E543E] transition hover:bg-[#EFE9DC] hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary & WhatsApp Checkout Form */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleCheckoutWhatsApp}
            className="rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 shadow-sm"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
              Order Summary &amp; Enquiry
            </h2>

            <div className="mt-4 space-y-2.5 border-b border-[#EFE9DC] pb-4 text-sm">
              <div className="flex justify-between text-[#536259]">
                <span>Estimated Subtotal ({totalItems} items)</span>
                <span className="font-semibold text-[#1B3B2B]">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#536259]">
                <span>Delivery / Packaging</span>
                <span className="text-xs font-medium text-[#6E543E]">Confirmed on WhatsApp</span>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold text-[#1B3B2B]">
                <span>Estimated Total</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6E543E]">
                Optional Delivery Details
              </p>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Full Name"
                aria-label="Your Full Name"
                className="w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-2.5 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
              />
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Phone / WhatsApp Number"
                aria-label="Phone or WhatsApp Number"
                className="w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-2.5 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
              />
              <input
                type="text"
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                placeholder="City / Delivery Location (e.g., Shahapur, Thane)"
                aria-label="Delivery Location"
                className="w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-2.5 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
              />
              <textarea
                rows={2}
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Pot preferences, gifting occasion, or notes..."
                aria-label="Order notes"
                className="w-full rounded-xl border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-2.5 text-sm text-[#1C2621] focus:border-[#1B3B2B] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F5E3B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#17492D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Place Order Enquiry via WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
