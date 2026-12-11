import React, { useMemo, useState } from 'react';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { PLANT_CATEGORIES, PLANTS } from '@/data/plants';
import { PlantCard } from '@/components/PlantCard/PlantCard';
import { useWishlist } from '@/context/WishlistContext';
import { usePageMeta } from '@/utils/seo';
import { PlantCategory } from '@/types';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

export const PlantsPage: React.FC = () => {
  usePageMeta(
    'Plants & Online Store',
    'Browse editable demo plant listings across Indoor Plants, Outdoor Plants, Flowering Plants, Foliage Plants, Trees, Succulents, and Terrariums.'
  );

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PlantCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyWishlist, setOnlyWishlist] = useState(false);
  const { wishlistIds } = useWishlist();

  const filteredPlants = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = PLANTS.filter((plant) => {
      if (selectedCategory !== 'All' && plant.category !== selectedCategory) return false;
      if (onlyWishlist && !wishlistIds.includes(plant.id)) return false;
      if (!query) return true;
      return (
        plant.name.toLowerCase().includes(query) ||
        plant.botanicalName.toLowerCase().includes(query) ||
        plant.shortDescription.toLowerCase().includes(query) ||
        plant.category.toLowerCase().includes(query)
      );
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') sorted.sort((a, b) => b.name.localeCompare(a.name));
    return sorted;
  }, [search, selectedCategory, sortBy, onlyWishlist, wishlistIds]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSortBy('featured');
    setOnlyWishlist(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E543E]">
          Online Plant Catalog
        </span>
        <h1 className="heading-section mt-2 font-serif font-semibold text-[#1B3B2B]">
          Plants, Green Gifts &amp; Terrariums
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#536259] sm:text-base">
          Explore indoor foliage, flowering courtyard shrubs, ornamental palms, succulents, and
          handcrafted glass terrariums with detailed care requirements.
        </p>
      </div>

      {/* Search, Sort & Mobile Category Controls */}
      <div className="mt-8 rounded-2xl border border-[#E2D9C5] bg-[#FCFBF8] p-4 shadow-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-12 md:items-center">
          {/* Search Input */}
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E543E]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search plants, botanical names, terrariums..."
              aria-label="Search plants"
              className="w-full rounded-full border border-[#DCE5DD] bg-[#F8F5EE] py-2.5 pl-10 pr-9 text-sm text-[#1C2621] placeholder:text-[#707F77] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/20"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E543E] hover:text-[#1B3B2B]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Mobile Category Dropdown */}
          <div className="md:hidden">
            <label htmlFor="mobile-category" className="sr-only">
              Filter by category
            </label>
            <select
              id="mobile-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'All' | PlantCategory)}
              className="w-full rounded-full border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-2.5 text-sm font-medium text-[#1B3B2B] focus:border-[#1B3B2B] focus:outline-none"
            >
              <option value="All">All Categories ({PLANTS.length})</option>
              {PLANT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2 md:col-span-4">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#6E543E]" />
            <label htmlFor="sort-plants" className="sr-only">
              Sort plants
            </label>
            <select
              id="sort-plants"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-full border border-[#DCE5DD] bg-[#F8F5EE] px-4 py-2.5 text-sm font-medium text-[#1B3B2B] focus:border-[#1B3B2B] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>

          {/* Wishlist Toggle */}
          <div className="md:col-span-3 md:flex md:justify-end">
            <button
              type="button"
              onClick={() => setOnlyWishlist((prev) => !prev)}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition md:w-auto ${
                onlyWishlist
                  ? 'border-[#A66A46] bg-[#A66A46] text-white'
                  : 'border-[#DCE5DD] bg-[#F8F5EE] text-[#1B3B2B] hover:bg-[#EDF2EE]'
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyWishlist ? 'fill-current' : ''}`} />
              <span>Saved ({wishlistIds.length})</span>
            </button>
          </div>
        </div>

        {/* Desktop Category Pills */}
        <div className="mt-4 hidden flex-wrap gap-2 border-t border-[#EFE9DC] pt-4 md:flex">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selectedCategory === 'All'
                ? 'bg-[#1B3B2B] text-[#F8F5EE]'
                : 'bg-[#F8F5EE] text-[#2C3A32] hover:bg-[#EDF2EE]'
            }`}
          >
            All ({PLANTS.length})
          </button>
          {PLANT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#1B3B2B] text-[#F8F5EE]'
                  : 'bg-[#F8F5EE] text-[#2C3A32] hover:bg-[#EDF2EE]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-sm text-[#536259]">
        <p>
          Showing <strong className="text-[#1B3B2B]">{filteredPlants.length}</strong>{' '}
          {filteredPlants.length === 1 ? 'plant' : 'plants'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>
        {(search || selectedCategory !== 'All' || onlyWishlist || sortBy !== 'featured') && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#1B3B2B] underline hover:text-[#2F644B]"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredPlants.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPlants.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-[#E2D9C5] bg-[#FCFBF8] px-6 py-16 text-center">
          <p className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            No matching plants found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#536259]">
            Try clearing your search term, switching categories, or viewing all demo listings.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-full bg-[#1B3B2B] px-6 py-2.5 text-sm font-semibold text-[#F8F5EE] hover:bg-[#254E3A]"
          >
            Show All Plants
          </button>
        </div>
      )}
    </div>
  );
};
