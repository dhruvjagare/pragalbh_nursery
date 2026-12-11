import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface LightboxImage {
  src: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + images.length) % images.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Project photograph lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1711]/92 p-3 backdrop-blur-sm sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-3 flex w-full max-w-5xl items-center justify-between text-xs text-[#DCE5DD] sm:text-sm"
          >
            <span>
              Image {activeIndex + 1} of {images.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Image & Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl items-center justify-center"
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white sm:left-3 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <img
              src={images[activeIndex].src}
              alt={images[activeIndex].caption || 'Gallery image'}
              className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white sm:right-3 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {images[activeIndex].caption && (
            <p
              onClick={(e) => e.stopPropagation()}
              className="mt-3 max-w-2xl text-center text-xs leading-relaxed text-[#E6ECE7] sm:text-sm"
            >
              {images[activeIndex].caption}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
