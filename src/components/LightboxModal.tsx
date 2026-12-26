/* ==================== START: FULLSCREEN LIGHTBOX VIEWER MODAL ==================== */
import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { LightboxItem } from "../data/media";

interface LightboxModalProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;

  // Keyboard navigation: ESC closes, Left/Right arrows switch images
  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((currentIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;
  const item = items[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/92 backdrop-blur-md"
    >
      {/* Top-right Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 cursor-pointer transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Previous Button */}
      {items.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((currentIndex - 1 + items.length) % items.length);
          }}
          aria-label="Previous image"
          className="absolute left-3 sm:left-6 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-[#d4a348]/80 text-white border border-white/20 cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Next Button */}
      {items.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((currentIndex + 1) % items.length);
          }}
          aria-label="Next image"
          className="absolute right-3 sm:right-6 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-[#d4a348]/80 text-white border border-white/20 cursor-pointer transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Lightbox Image + Details Frame */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full flex flex-col items-center"
      >
        <div className="relative w-full max-h-[72vh] rounded-2xl overflow-hidden border border-[#d4a348]/40 bg-[#120e0a] shadow-2xl">
          <img
            src={item.src}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="w-full max-h-[72vh] object-contain"
          />
          {item.isVideoShowcase && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 border border-[#d4a348]/60 text-xs font-semibold text-[#e7be6a]">
              4K Film Frame Preview
            </div>
          )}
        </div>

        <div className="mt-4 text-center max-w-2xl px-4">
          <p className="text-xs font-medium tracking-[0.14em] text-[#d4a348] uppercase mb-1">
            {item.category}
            {item.meta ? ` · ${item.meta}` : ""}
            {` · ${currentIndex + 1} / ${items.length}`}
          </p>
          <h3 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-white">
            {item.title}
          </h3>
          <p className="text-sm text-stone-300 mt-1.5 leading-relaxed">
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
/* ==================== END: FULLSCREEN LIGHTBOX VIEWER MODAL ==================== */
