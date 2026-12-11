import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Droplets,
  Gauge,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Sprout,
  Sun,
  Mountain,
} from 'lucide-react';
import { PLANTS } from '@/data/plants';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { PlantCard } from '@/components/PlantCard/PlantCard';
import { ImageLightbox } from '@/components/ImageLightbox/ImageLightbox';
import { buildPlantEnquiryMessage } from '@/utils/whatsapp';
import { usePageMeta } from '@/utils/seo';

export const PlantDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const plant = PLANTS.find((p) => p.slug === slug);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  usePageMeta(
    plant ? plant.name : 'Plant Not Found',
    plant ? plant.shortDescription : 'Plant details and care guide'
  );

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!plant) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-[#1B3B2B]">Plant Not Found</h1>
        <p className="mt-3 text-sm text-[#536259]">
          The requested plant listing could not be found in our demo catalog.
        </p>
        <Link
          to="/plants"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#F8F5EE]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Plant Store</span>
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(plant.id);
  const relatedPlants = PLANTS.filter(
    (p) => p.id !== plant.id && (p.category === plant.category || p.isGiftable)
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(plant, quantity);
    showToast(`Added ${quantity} × "${plant.name}" to your cart`);
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(plant.id);
    showToast(
      added ? `Saved "${plant.name}" to wishlist` : `Removed "${plant.name}" from wishlist`,
      'info'
    );
  };

  const lightboxImages = plant.images.map((src, i) => ({
    src,
    caption: `${plant.name} — View ${i + 1}`,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link
        to="/plants"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Plants</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Left Image Gallery */}
        <div className="space-y-4 lg:col-span-6">
          <button
            type="button"
            onClick={() => setLightboxIdx(activeImageIdx)}
            aria-label="Open full-size plant photograph"
            className="block w-full overflow-hidden rounded-3xl border border-[#E2D9C5] bg-[#EFE9DC] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]"
          >
            <img
              src={plant.images[activeImageIdx]}
              alt={plant.name}
              className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.02]"
            />
          </button>

          {plant.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {plant.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    idx === activeImageIdx
                      ? 'border-[#1B3B2B] ring-2 ring-[#1B3B2B]/20'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${plant.name} thumbnail ${idx + 1}`}
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info & Actions */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#EDF2EE] px-3 py-1 text-xs font-semibold text-[#1B3B2B]">
              {plant.category}
            </span>
            <span className="rounded-full border border-[#DCE5DD] bg-[#FCFBF8] px-3 py-1 text-xs font-medium text-[#557661]">
              {plant.availability}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold text-[#1B3B2B] sm:text-4xl lg:text-5xl">
            {plant.name}
          </h1>
          <p className="mt-1 text-sm italic text-[#6E543E]">{plant.botanicalName}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#1B3B2B]">
              ₹{plant.price.toLocaleString('en-IN')}
            </span>
          </div>

          {plant.potIncluded && (
            <p className="mt-2 text-xs font-medium text-[#557661]">
              Shown with: {plant.potIncluded}
            </p>
          )}

          <p className="mt-5 text-base leading-relaxed text-[#43524A]">{plant.description}</p>

          {/* Quantity & Action Buttons */}
          <div className="mt-6 space-y-4 border-t border-[#E2D9C5] pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm font-semibold text-[#1B3B2B]">Quantity</span>
              <div className="inline-flex items-center rounded-full border border-[#DCE5DD] bg-[#FCFBF8] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] hover:bg-[#EDF2EE]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-[#1B3B2B]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] hover:bg-[#EDF2EE]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleWishlist}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  wishlisted
                    ? 'border-[#A66A46] bg-[#A66A46] text-white'
                    : 'border-[#DCE5DD] bg-[#FCFBF8] text-[#1B3B2B] hover:bg-[#EDF2EE]'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${wishlisted ? 'fill-current' : ''}`} />
                <span>{wishlisted ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-sm font-semibold text-[#F8F5EE] shadow-sm transition hover:bg-[#254E3A]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>

              <WhatsAppButton
                message={buildPlantEnquiryMessage(plant, quantity)}
                label="Enquire on WhatsApp"
                variant="outline"
                className="w-full py-3.5"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Plant Care Requirements */}
      <section className="mt-14 rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] p-6 sm:p-8 lg:p-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
            Horticultural Care Guide
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1B3B2B]">
            Care &amp; Growth Requirements
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl bg-[#F8F5EE] p-5">
            <div className="flex items-center gap-2 text-[#1B3B2B]">
              <Droplets className="h-5 w-5 text-[#2F644B]" />
              <h3 className="font-serif text-xl font-semibold">Watering</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#43524A]">{plant.care.watering}</p>
          </div>

          <div className="rounded-2xl bg-[#F8F5EE] p-5">
            <div className="flex items-center gap-2 text-[#1B3B2B]">
              <Sun className="h-5 w-5 text-[#A66A46]" />
              <h3 className="font-serif text-xl font-semibold">Sunlight</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#43524A]">{plant.care.sunlight}</p>
          </div>

          <div className="rounded-2xl bg-[#F8F5EE] p-5">
            <div className="flex items-center gap-2 text-[#1B3B2B]">
              <Mountain className="h-5 w-5 text-[#6E543E]" />
              <h3 className="font-serif text-xl font-semibold">Soil &amp; Media</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#43524A]">{plant.care.soil}</p>
          </div>

          <div className="rounded-2xl bg-[#F8F5EE] p-5">
            <div className="flex items-center gap-2 text-[#1B3B2B]">
              <Gauge className="h-5 w-5 text-[#557661]" />
              <h3 className="font-serif text-xl font-semibold">Maintenance Difficulty</h3>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#1B3B2B]">{plant.care.difficulty}</p>
          </div>

          <div className="rounded-2xl bg-[#F8F5EE] p-5 sm:col-span-2">
            <div className="flex items-center gap-2 text-[#1B3B2B]">
              <Sprout className="h-5 w-5 text-[#2F644B]" />
              <h3 className="font-serif text-xl font-semibold">Growth Information</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#43524A]">{plant.care.growthInfo}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-[#EFE9DC] pt-6">
          <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Practical Care Instructions
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {plant.care.instructions.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm text-[#43524A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F644B]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Plants */}
      {relatedPlants.length > 0 && (
        <section className="mt-16">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B]">Related Plants</h2>
            <Link to="/plants" className="text-sm font-semibold text-[#1B3B2B] hover:underline">
              View All
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedPlants.map((rel) => (
              <PlantCard key={rel.id} plant={rel} />
            ))}
          </div>
        </section>
      )}

      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
