/* ==================== START: LATEST SECTION COMPONENT ==================== */
import React from "react";
import { Eye, Film, Heart, Play } from "lucide-react";
import { STUDIO_MEDIA, type LightboxItem } from "../data/media";
import { YouTubeHoverBar } from "./YouTubeHoverBar";

interface LatestSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

const POLAROID_FRAMES = [
  {
    src: STUDIO_MEDIA.royalWedding,
    title: "Royal Wedding",
    tilt: "2.4deg",
    position: "md:col-start-2 md:row-start-1 md:mt-0 md:ml-4",
    caption:
      "Twilight vows beneath glowing heritage palace arches, framed with warm brass candlelight and royal crimson silk.",
  },
  {
    src: STUDIO_MEDIA.preWedding,
    title: "Pre-Wedding Magic",
    tilt: "-2.2deg",
    position: "md:col-start-1 md:row-start-1 md:mt-20 md:mr-4",
    caption:
      "Golden-hour sunbeams streaming through sandstone corridors as the veil catches the evening breeze.",
  },
  {
    src: STUDIO_MEDIA.haldiJoy,
    title: "Haldi Celebrations",
    tilt: "1.8deg",
    position: "md:col-start-2 md:row-start-2 md:-mt-6 md:ml-8",
    caption:
      "Pure laughter frozen mid-air under a shower of marigold petals and radiant morning sunlight.",
  },
  {
    src: STUDIO_MEDIA.grandReception,
    title: "Grand Reception",
    tilt: "-1.9deg",
    position: "md:col-start-1 md:row-start-2 md:mt-14 md:mr-8",
    caption:
      "A timeless first dance beneath cascading crystal chandeliers and reflective obsidian marble.",
  },
];

export const LatestSection: React.FC<LatestSectionProps> = ({
  onOpenLightbox,
}) => {
  const scrollToBookNow = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("book-now");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="latest"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* ==================== START: LATEST SECTION TITLE BAR ==================== */}
        <div className="text-center mb-14">
          <span
            className="inline-flex items-center px-4 py-1.5 rounded-full border text-xs font-semibold tracking-[0.18em] mb-4"
            style={{
              borderColor: "var(--glass-border)",
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-bright)",
            }}
          >
            RECENT WORK
          </span>
          <h2
            className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight"
            style={{ color: "var(--text-color)" }}
          >
            Latest
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#d4a348] to-transparent" />
        </div>
        {/* ==================== END: LATEST SECTION TITLE BAR ==================== */}

        {/* ==================== START: FEATURED VIDEO & DETAILS SPLIT ROW ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
          {/* Left Column: 16:9 Video Player Showcase & YouTube Hover Card */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: STUDIO_MEDIA.royalWedding,
                  title: "Cinematic 4K Wedding Highlight Film",
                  category: "Latest Release",
                  caption:
                    "Directed, graded, and mastered in 4K Ultra HD 60fps by Anand Photography (Naushad Edition). Full film available on YouTube @AnandEdition.",
                  isVideoShowcase: true,
                  meta: "4K Ultra HD 60fps · 12.5K Likes · 85K Views",
                })
              }
              className="group relative block w-full aspect-video rounded-[16px] overflow-hidden border-2 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
              style={{
                borderColor: "rgba(212, 163, 72, 0.55)",
                boxShadow: "0 20px 50px -15px rgba(212, 163, 72, 0.28)",
              }}
            >
              <img
                src={STUDIO_MEDIA.royalWedding}
                alt="Cinematic 4K Wedding Highlight Film preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Measured dark scrim for contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 flex items-center justify-center">
                <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#d4a348]/95 text-[#120e0a] shadow-2xl shadow-[#d4a348]/40 transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#120e0a] ml-1" />
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/90 font-medium">
                <span>Featured Film Preview</span>
                <span>4K · 60fps</span>
              </div>
            </button>

            <YouTubeHoverBar description="4K Cinematic Wedding Films, Pre-Weddings & Visual Storytelling • Subscribe for Latest Edits" />
          </div>

          {/* Right Column: Video Title, Metadata Badges & ~200-Word Storytelling Caption */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3
              className="font-serif-luxury text-2xl sm:text-3xl font-bold leading-snug mb-4"
              style={{ color: "var(--text-color)" }}
            >
              Cinematic 4K Wedding{" "}
              <span style={{ color: "var(--accent-color)" }}>
                Highlight Film
              </span>
            </h3>

            {/* Metadata Pill Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold tabular-nums"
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
                12.5K Likes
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
                85K Views
              </span>
            </div>

            {/* Detailed ~200-Word Storytelling Caption */}
            <div
              className="space-y-4 text-sm sm:text-[15px] leading-[1.75]"
              style={{ color: "var(--text-muted)" }}
            >
              <p>
                Every wedding carries a rhythm of its own — quiet glances before
                the ceremony, trembling hands fastening heirloom jewelry, and the
                thunderous laughter of two families uniting under a canopy of
                warm golden light. In this latest 4K highlight film, our
                cinematography team approached every ritual like a page from a
                classic feature film, pairing natural twilight ambiance with
                carefully sculpted brass candlelight to preserve authentic skin
                tones and deep architectural shadows.
              </p>
              <p>
                Captured on full-frame cinema optics at 60 frames per second and
                stabilized for effortless floating movement, the sequence flows
                seamlessly from the sun-drenched exuberance of the morning haldi
                to the regal stillness of the evening pheras. In the grading
                suite, we crafted a bespoke espresso-and-gold film emulation
                that enriches crimson bridal silk while giving every highlight a
                velvety theatrical glow. Sound design weaves live shehnai,
                heartfelt spoken vows, and ambient courtyard echoes into an
                immersive narrative you will return to for decades. Press play
                above to step back into the magic, and visit Anand Edition on
                YouTube for the full uncut director&apos;s presentation.
              </p>
            </div>
          </div>
        </div>
        {/* ==================== END: FEATURED VIDEO & DETAILS SPLIT ROW ==================== */}

        {/* ==================== START: STAGGERED POLAROID COLLAGE GRID ==================== */}
        <div className="relative mx-auto max-w-4xl py-6 sm:py-10">
          {/* Subtle decorative gold ribbon path behind the staggered collage */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 560"
            fill="none"
            className="hidden md:block pointer-events-none absolute inset-0 w-full h-full opacity-25"
          >
            <path
              d="M120 90 C 310 10, 480 210, 680 120 C 780 75, 580 390, 400 320 C 220 250, 90 470, 260 510"
              stroke="#d4a348"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
          </svg>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-6 items-start">
            {POLAROID_FRAMES.map((frame, index) => (
              <div
                key={frame.title}
                className={`polaroid-card group rounded-[16px] p-3 pb-5 border cursor-pointer shadow-2xl ${frame.position}`}
                style={
                  {
                    "--tilt": frame.tilt,
                    backgroundColor: "var(--polaroid-bg)",
                    borderColor: "rgba(212, 163, 72, 0.45)",
                  } as React.CSSProperties
                }
                onClick={() =>
                  onOpenLightbox({
                    src: frame.src,
                    title: frame.title,
                    category: "Latest Gallery",
                    caption: frame.caption,
                    meta: `Frame 0${index + 1}`,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenLightbox({
                      src: frame.src,
                      title: frame.title,
                      category: "Latest Gallery",
                      caption: frame.caption,
                    });
                  }
                }}
              >
                {/* Decorative gold ribbon pin tape accent at top of Polaroid */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-5 rounded-sm bg-[#d4a348]/45 border border-[#e7be6a]/50 backdrop-blur-sm z-10 rotate-[-2deg]"
                />

                {/* Floral gold corner ornament */}
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="absolute bottom-2 right-2.5 opacity-60"
                  style={{ color: "var(--accent-color)" }}
                >
                  <path
                    d="M12 3C13.5 7 17 10.5 21 12C17 13.5 13.5 17 12 21C10.5 17 7 13.5 3 12C7 10.5 10.5 7 12 3Z"
                    fill="currentColor"
                    fillOpacity="0.25"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="aspect-[4/3] w-full rounded-[10px] overflow-hidden bg-black">
                  <img
                    src={frame.src}
                    alt={frame.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p
                  className="font-serif-luxury text-center text-base sm:text-lg font-semibold mt-3.5 tracking-wide"
                  style={{ color: "var(--text-color)" }}
                >
                  {frame.title}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* ==================== END: STAGGERED POLAROID COLLAGE GRID ==================== */}

        {/* ==================== START: BOTTOM WELCOME & CTA PARAGRAPH ==================== */}
        <div
          className="mt-16 mx-auto max-w-4xl text-center text-sm sm:text-base leading-[1.85] px-2"
          style={{ color: "var(--text-muted)" }}
        >
          Welcome to{" "}
          <span
            className="font-semibold"
            style={{ color: "var(--text-color)" }}
          >
            Vision Studio
          </span>
          , where we turn your special moments into timeless memories. Browse
          our latest photography and cinematic video gallery to experience our
          storytelling style, creative vision, and high-quality editing. Whether
          it&apos;s a grand wedding, pre-wedding shoot, maternity session,
          birthday, or corporate event, our dedicated team captures every
          emotion with perfection and modern equipment. We believe every frame
          tells a unique story, and we are passionate about making yours
          unforgettable. Loved what you saw in our recent work?{" "}
          <a
            href="#book-now"
            onClick={scrollToBookNow}
            className="font-bold underline decoration-[#d4a348]/70 underline-offset-4 transition-all hover:opacity-90"
            style={{
              color: "var(--accent-bright)",
              textShadow: "0 0 18px rgba(212, 163, 72, 0.5)",
            }}
          >
            Book your dates with us today!
          </a>{" "}
          Contact us now for customized packages and let&apos;s create magic
          together.
        </div>
        {/* ==================== END: BOTTOM WELCOME & CTA PARAGRAPH ==================== */}
      </div>
    </section>
  );
};
/* ==================== END: LATEST SECTION COMPONENT ==================== */
