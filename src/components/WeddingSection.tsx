/* ==================== START: WEDDING SECTION COMPONENT ==================== */
import React from "react";
import { Eye, Film, Heart, Play } from "lucide-react";
import { STUDIO_MEDIA, type LightboxItem } from "../data/media";
import { YouTubeHoverBar } from "./YouTubeHoverBar";

interface WeddingSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

const WEDDING_FRAMES = [
  {
    src: STUDIO_MEDIA.royalWedding,
    title: "Royal Courtyard Pheras",
    meta: "Twilight · Brass Candlelight",
    caption:
      "Heirloom red-and-gold bridal couture illuminated by hundreds of flickering diyas beneath sandstone arches.",
  },
  {
    src: STUDIO_MEDIA.haldiJoy,
    title: "Sunlit Haldi Rituals",
    meta: "Morning · Marigold Shower",
    caption:
      "Joyful laughter and vibrant turmeric hues suspended inside a shower of fresh marigold petals.",
  },
  {
    src: STUDIO_MEDIA.grandReception,
    title: "Chandelier Grand Reception",
    meta: "Night · First Dance",
    caption:
      "Opulent evening elegance as the couple glides beneath warm crystal chandeliers.",
  },
];

export const WeddingSection: React.FC<WeddingSectionProps> = ({
  onOpenLightbox,
}) => {
  return (
    <section
      id="wedding"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* ==================== START: WEDDING SECTION TITLE BAR ==================== */}
        <div className="text-center mb-14">
          <span
            className="inline-flex items-center px-4 py-1.5 rounded-full border text-xs font-semibold tracking-[0.18em] mb-4"
            style={{
              borderColor: "var(--glass-border)",
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-bright)",
            }}
          >
            ETERNAL LOVE STORIES
          </span>
          <h2
            className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight"
            style={{ color: "var(--text-color)" }}
          >
            Wedding
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#d4a348] to-transparent" />
        </div>
        {/* ==================== END: WEDDING SECTION TITLE BAR ==================== */}

        {/* ==================== START: REVERSED SPLIT LAYOUT (INFO LEFT, VIDEO RIGHT) ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          {/* Left Column: Video Title, Metadata Pills & ~100-Word Emotional Caption */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <h3
              className="font-serif-luxury text-2xl sm:text-3xl font-bold leading-snug mb-4"
              style={{ color: "var(--text-color)" }}
            >
              Royal Indian Wedding —{" "}
              <span style={{ color: "var(--accent-color)" }}>
                Cinematic 4K Film
              </span>
            </h3>

            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold"
                style={{
                  borderColor: "var(--glass-border)",
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent-bright)",
                }}
              >
                <Film className="w-3.5 h-3.5" />
                4K Ultra HD 60fps
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold tabular-nums"
                style={{
                  borderColor: "var(--glass-border)",
                  backgroundColor: "var(--surface-color)",
                  color: "var(--text-color)",
                }}
              >
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                18.2K Likes
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold tabular-nums"
                style={{
                  borderColor: "var(--glass-border)",
                  backgroundColor: "var(--surface-color)",
                  color: "var(--text-color)",
                }}
              >
                <Eye
                  className="w-3.5 h-3.5"
                  style={{ color: "var(--accent-color)" }}
                />
                120K Views
              </span>
            </div>

            <p
              className="text-sm sm:text-[15px] leading-[1.85]"
              style={{ color: "var(--text-muted)" }}
            >
              A royal Indian wedding is a symphony of heritage rituals, quiet
              devotion, and breathtaking grandeur. From the radiant elegance of
              the bride&apos;s entrance beneath crimson silk to the heartfelt
              promises spoken beside sacred fire, every single frame deserves
              to feel timeless. Our cinema team blends unobtrusive documentary
              storytelling with poetic lighting and rich warm-gold color
              grading, preserving the laughter of elders, the vibrant bursts of
              marigold and mehendi, and the breathless pause right before the
              first glance. Crafted in razor-sharp 4K Ultra HD so your love
              story lives vibrantly for generations.
            </p>
          </div>

          {/* Right Column: Featured 16:9 Wedding Film Showcase & YouTube Hover Card */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: STUDIO_MEDIA.grandReception,
                  title: "Royal Indian Wedding — Cinematic 4K Film",
                  category: "Wedding Cinema",
                  caption:
                    "Full multi-camera wedding coverage and theatrical color grading by Mismaul Photography & Vision Studio.",
                  isVideoShowcase: true,
                  meta: "4K Ultra HD 60fps · 18.2K Likes · 120K Views",
                })
              }
              className="group relative block w-full aspect-video rounded-[16px] overflow-hidden border-2 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
              style={{
                borderColor: "rgba(212, 163, 72, 0.55)",
                boxShadow: "0 20px 50px -15px rgba(212, 163, 72, 0.28)",
              }}
            >
              <img
                src={STUDIO_MEDIA.grandReception}
                alt="Royal Indian Wedding Cinematic 4K Film preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center">
                <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#d4a348]/95 text-[#120e0a] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#120e0a] ml-1" />
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/90 font-medium">
                <span>Wedding Feature Film</span>
                <span>4K · 60fps</span>
              </div>
            </button>

            <YouTubeHoverBar description="4K Cinematic Wedding Films, Pre-Weddings & Visual Storytelling • Subscribe for Latest Edits" />
          </div>
        </div>
        {/* ==================== END: REVERSED SPLIT LAYOUT ==================== */}

        {/* Signature 3-Frame Wedding Moments Preview Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WEDDING_FRAMES.map((frame) => (
            <button
              key={frame.title}
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: frame.src,
                  title: frame.title,
                  category: "Wedding Gallery",
                  caption: frame.caption,
                  meta: frame.meta,
                })
              }
              className="group relative aspect-[16/10] rounded-2xl overflow-hidden border text-left cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
              style={{ borderColor: "var(--glass-border)" }}
            >
              <img
                src={frame.src}
                alt={frame.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-[11px] font-medium text-[#e7be6a] tracking-wider uppercase">
                  {frame.meta}
                </span>
                <span className="font-serif-luxury text-lg font-semibold text-white mt-0.5">
                  {frame.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
/* ==================== END: WEDDING SECTION COMPONENT ==================== */
