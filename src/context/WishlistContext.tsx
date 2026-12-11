import React, { createContext, useContext, useEffect, useState } from 'react';

const WISHLIST_STORAGE_KEY = 'pragalbh_nursery_wishlist_v1';

interface WishlistContextValue {
  wishlistIds: string[];
  isWishlisted: (plantId: string) => boolean;
  toggleWishlist: (plantId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

function loadWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  const isWishlisted = (plantId: string) => wishlistIds.includes(plantId);

  const toggleWishlist = (plantId: string): boolean => {
    let added = false;
    setWishlistIds((prev) => {
      if (prev.includes(plantId)) {
        added = false;
        return prev.filter((id) => id !== plantId);
      }
      added = true;
      return [...prev, plantId];
    });
    return added;
  };

  return (
    <WishlistContext.Provider value={{ wishlistIds, isWishlisted, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
