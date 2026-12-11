import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { PlantProduct } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

interface PlantCardProps {
  plant: PlantProduct;
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isWishlisted(plant.id);

  const handleAdd = () => {
    addToCart(plant, 1);
    showToast(`Added "${plant.name}" to your cart`);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(plant.id);
    showToast(
      added ? `Saved "${plant.name}" to wishlist` : `Removed "${plant.name}" from wishlist`,
      'info'
    );
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2D9C5]/80 bg-[#FCFBF8] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DC]">
        <Link to={`/plants/${plant.slug}`} className="block h-full w-full">
          <img
            src={plant.images[0]}
            alt={`${plant.name} — ${plant.category}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#FCFBF8]/92 px-2.5 py-1 text-[11px] font-semibold text-[#1B3B2B] shadow-sm backdrop-blur-sm">
            {plant.category}
          </span>
        </div>
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${plant.name} from wishlist` : `Save ${plant.name} to wishlist`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] ${
            wishlisted
              ? 'border-[#A66A46] bg-[#A66A46] text-white'
              : 'border-white/50 bg-[#FCFBF8]/90 text-[#1B3B2B] hover:bg-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/plants/${plant.slug}`} className="min-w-0 flex-1">
            <h3 className="font-serif text-xl font-semibold leading-snug text-[#1B3B2B] transition group-hover:text-[#2F644B]">
              {plant.name}
            </h3>
          </Link>
        </div>
        <p className="mt-0.5 text-xs italic text-[#6E543E]">{plant.botanicalName}</p>
        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-[#536259]">
          {plant.shortDescription}
        </p>

        <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-[#EFE9DC] pt-3.5">
          <div>
            <span className="text-lg font-bold text-[#1B3B2B]">
              ₹{plant.price.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#557661]">{plant.care.difficulty}</span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Link
            to={`/plants/${plant.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCE5DD] bg-[#F8F5EE] px-3 py-2.5 text-xs font-semibold text-[#1B3B2B] transition hover:border-[#1B3B2B] hover:bg-[#EDF2EE]"
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            <span>View Details</span>
          </Link>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1B3B2B] px-3 py-2.5 text-xs font-semibold text-[#F8F5EE] transition hover:bg-[#254E3A] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
};
