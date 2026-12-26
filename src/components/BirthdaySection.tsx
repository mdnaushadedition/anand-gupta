/* ==================== START: BIRTHDAY EVENT SECTION COMPONENT ==================== */
import React from "react";
import { Crown, Eye, Film, Heart, Play } from "lucide-react";
import { STUDIO_MEDIA, type LightboxItem } from "../data/media";
import { YouTubeHoverBar } from "./YouTubeHoverBar";

interface BirthdaySectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export const BirthdaySection: React.FC<BirthdaySectionProps> = ({
  onOpenLightbox,
}) => {
  const scrollToBookNow = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("book-now");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openPhoto = (
    src: string,
    title: string,
    caption: string,
    meta?: string
  ) => {
    onOpenLightbox({
      src,
      title,
      category: "Birthday Event",
      caption,
      meta,
    });
  };

  // Mini December calendar grid with the 26th highlighted with a gold heart
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <section
      id="birthday"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* ==================== START: BIRTHDAY SECTION TITLE BAR ==================== */}
        <div className="text-center mb-14">
          <span
            className="inline-flex items-center px-4 py-1.5 rounded-full border text-xs font-semibold tracking-[0.18em] mb-4"
            style={{
              borderColor: "var(--glass-border)",
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-bright)",
            }}
          >
            CELEBRATIONS &amp; MILESTONES
          </span>
          <h2
            className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight"
            style={{ color: "var(--text-color)" }}
          >
            Birthday{" "}
            <span style={{ color: "var(--accent-color)" }}>Event</span>
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-28 rounded-full bg-gradient-to-r from-transparent via-[#d4a348] to-transparent" />
        </div>
        {/* ==================== END: BIRTHDAY SECTION TITLE BAR ==================== */}

        {/* ==================== START: FEATURED BIRTHDAY VIDEO & FESTIVE CAPTION ROW ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          {/* Left Column: 16:9 Birthday Video Player & YouTube Hover Card */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: STUDIO_MEDIA.birthdayBash,
                  title: "Grand Birthday Bash — Cinematic 4K Highlights",
                  category: "Birthday Highlight Film",
                  caption:
                    "Sparkling indoor fountains, golden champagne toasts, and heartfelt laughter captured in vivid 4K clarity by Anand Edition.",
                  isVideoShowcase: true,
                  meta: "4K Ultra HD · 9.4K Likes · 62K Views",
                })
              }
              className="group relative block w-full aspect-video rounded-[16px] overflow-hidden border-2 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
              style={{
                borderColor: "rgba(212, 163, 72, 0.55)",
                boxShadow: "0 20px 50px -15px rgba(212, 163, 72, 0.28)",
              }}
            >
              <img
                src={STUDIO_MEDIA.birthdayBash}
                alt="Grand Birthday Bash 4K film showcase"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center">
                <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#d4a348]/95 text-[#120e0a] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#120e0a] ml-1" />
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/90 font-medium">
                <span>Birthday Film Preview</span>
                <span>4K Ultra HD</span>
              </div>
            </button>

            <YouTubeHoverBar description="4K Cinematic Birthday Films, Grand Celebrations & Creative Storytelling • Subscribe for Latest Videos" />
          </div>

          {/* Right Column: Title, Metadata Pills & Festive Watermark Caption Card */}
          <div className="lg:col-span-6">
            <h3
              className="font-serif-luxury text-2xl sm:text-3xl font-bold leading-snug mb-4"
              style={{ color: "var(--text-color)" }}
            >
              Grand Birthday Bash —{" "}
              <span style={{ color: "var(--accent-color)" }}>
                Cinematic 4K Highlights
              </span>
            </h3>

            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold"
                style={{
                  borderColor: "var(--glass-border)",
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent-bright)",
                }}
              >
                <Film className="w-3.5 h-3.5" />
                4K Ultra HD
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
                9.4K Likes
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
                62K Views
              </span>
            </div>

            {/* Translucent Caption Card with Low-Opacity (10%-15%) Gold Line-Art Birthday Illustrations */}
            <div
              className="relative overflow-hidden rounded-2xl border p-6 sm:p-7"
              style={{
                backgroundColor: "var(--glass-bg)",
                borderColor: "var(--glass-border)",
                backdropFilter: "blur(8px)",
              }}
            >
              {/* Decorative low-opacity gold SVG line-art illustrations: tiered cake, balloons, party caps, sparklers & confetti */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 220"
                fill="none"
                stroke="#d4a348"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14]"
              >
                {/* Tiered Birthday Cake (right bottom) */}
                <g transform="translate(295, 92)">
                  <rect x="0" y="68" width="90" height="36" rx="4" />
                  <rect x="12" y="38" width="66" height="30" rx="4" />
                  <rect x="26" y="14" width="38" height="24" rx="4" />
                  <line x1="45" y1="0" x2="45" y2="14" />
                  <circle cx="45" cy="-4" r="3.5" fill="#d4a348" />
                  <path d="M0 80 Q15 90 30 80 T60 80 T90 80" />
                  <path d="M12 50 Q25 58 38 50 T64 50 T78 50" />
                </g>
                {/* Balloons (top left) */}
                <g transform="translate(18, 12)">
                  <ellipse cx="22" cy="28" rx="16" ry="20" />
                  <path d="M22 48 Q16 70 24 90" />
                  <ellipse cx="52" cy="36" rx="13" ry="17" />
                  <path d="M52 53 Q58 72 48 92" />
                </g>
                {/* Party Cap (bottom left) */}
                <g transform="translate(28, 138) rotate(-14)">
                  <polygon points="24,0 0,54 48,54" />
                  <circle cx="24" cy="0" r="4" fill="#d4a348" />
                  <line x1="12" y1="27" x2="36" y2="27" />
                  <line x1="6" y1="42" x2="42" y2="42" />
                </g>
                {/* Sparklers & Confetti */}
                <g transform="translate(185, 22)">
                  <line x1="0" y1="28" x2="26" y2="2" />
                  <circle cx="26" cy="2" r="2" fill="#d4a348" />
                  <line x1="26" y1="-10" x2="26" y2="-4" />
                  <line x1="38" y1="2" x2="44" y2="2" />
                  <line x1="18" y1="-6" x2="22" y2="-2" />
                  <line x1="34" y1="10" x2="38" y2="14" />
                </g>
                <circle cx="135" cy="40" r="3" />
                <circle cx="255" cy="56" r="2.5" />
                <path d="M120 175 q10 -12 20 0 t20 0" />
                <path d="M210 185 q8 -10 16 0 t16 0" />
                <polygon points="160,120 166,132 154,132" />
              </svg>

              <p
                className="relative z-10 text-sm sm:text-[15px] leading-[1.8]"
                style={{ color: "var(--text-color)" }}
              >
                Golden sparklers erupt above a tiered black-velvet cake as
                closest friends and family raise their glasses in a roaring
                toast. Every candid laugh, surprise reveal, and shimmering
                balloon backdrop comes alive in crisp 4K clarity. Our low-light
                cinema lenses embrace warm ambient bokeh so every joyful tear
                and celebratory dance move radiates richness without harsh
                flash. From intimate candlelit dinners to dazzling milestone
                galas, Anand Photography crafts energetic highlight films that
                bottle the exact sparkle, music, and warmth of your special
                night — letting you relive the celebration for a lifetime.
              </p>
            </div>
          </div>
        </div>
        {/* ==================== END: FEATURED BIRTHDAY VIDEO & FESTIVE CAPTION ROW ==================== */}

        {/* ==================== START: SCRAPBOOK-STYLE BIRTHDAY PHOTO COLLAGE ==================== */}
        <div
          className="relative rounded-3xl border-2 p-5 sm:p-8 lg:p-10 shadow-2xl"
          style={{
            backgroundColor: "var(--surface-color)",
            borderColor: "rgba(212, 163, 72, 0.45)",
            boxShadow: "0 24px 60px -20px rgba(0,0,0,0.55)",
          }}
        >
          {/* Decorative inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-2xl border border-dashed opacity-35"
            style={{ borderColor: "var(--accent-color)" }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT COLUMN: Mini Calendar + Cursive Birthday Wish + Bottom Horizontal Group Photo */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {/* Mini Celebration Calendar Card */}
              <div
                className="rounded-2xl border p-4"
                style={{
                  backgroundColor: "var(--surface-elevated)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-serif-luxury text-base font-bold"
                    style={{ color: "var(--accent-color)" }}
                  >
                    December 2026
                  </span>
                  <span
                    className="text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Save the Date
                  </span>
                </div>
                <div
                  className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold mb-1.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                    <span key={i}>{d}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs tabular-nums">
                  {/* Offset for December 2026 starting Tuesday */}
                  <span />
                  <span />
                  {calendarDays.map((day) => {
                    const isBirthday = day === 26;
                    return (
                      <span
                        key={day}
                        className={`relative flex items-center justify-center h-7 rounded-full font-medium ${
                          isBirthday
                            ? "text-[#120e0a] font-bold bg-[#d4a348] shadow-md shadow-[#d4a348]/40"
                            : ""
                        }`}
                        style={{
                          color: isBirthday ? "#120e0a" : "var(--text-color)",
                        }}
                      >
                        {day}
                        {isBirthday && (
                          <Heart className="absolute -top-1 -right-1 w-3 h-3 text-rose-500 fill-rose-500" />
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Warm Cursive Birthday Wish Block */}
              <div
                className="rounded-2xl border p-5 text-center"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  borderColor: "var(--glass-border)",
                }}
              >
                <p
                  className="font-script-wish text-3xl sm:text-4xl leading-snug mb-1.5"
                  style={{ color: "var(--accent-bright)" }}
                >
                  Make a wish &amp; shine
                </p>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  Another golden chapter filled with laughter, music, unforgettable
                  toasts, and cherished memories with everyone you love.
                </p>
              </div>

              {/* Horizontal Group Portrait Photo */}
              <button
                type="button"
                onClick={() =>
                  openPhoto(
                    STUDIO_MEDIA.birthdayBash,
                    "Champagne Toast & Friends",
                    "Warm golden lights and joyful cheering during the midnight cake cutting.",
                    "Group Portrait"
                  )
                }
                className="group relative flex-1 min-h-[160px] rounded-2xl overflow-hidden border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
                style={{ borderColor: "var(--glass-border)" }}
              >
                <img
                  src={STUDIO_MEDIA.birthdayBash}
                  alt="Birthday celebration group toast portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-left transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3 text-xs font-medium text-white">
                  Midnight Celebration Toast
                </span>
              </button>
            </div>

            {/* CENTER COLUMN: Gold Rose Accent + 3 Stacked Candid Photos + Gold Crown Accent */}
            <div className="lg:col-span-4 flex flex-col items-center gap-4">
              {/* Top Gold Floral Rose Accent */}
              <div
                className="flex items-center gap-3 w-full justify-center"
                style={{ color: "var(--accent-color)" }}
              >
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4a348]/60" />
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M12 3a4 4 0 0 1 4 4c0 2-1.5 3.5-4 5-2.5-1.5-4-3-4-5a4 4 0 0 1 4-4Z" />
                  <path d="M12 12c3-1 6 0 7 2.5-2 1.5-4.5 2-7 .5-2.5 1.5-5 1-7-.5 1-2.5 4-3.5 7-2.5Z" />
                  <line x1="12" y1="15" x2="12" y2="21" />
                </svg>
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4a348]/60" />
              </div>

              {/* 3 Vertically Stacked Candid Birthday Frames */}
              <div className="grid grid-cols-1 gap-3.5 w-full flex-1">
                {[
                  {
                    src: STUDIO_MEDIA.haldiJoy,
                    title: "Golden Petals & Laughter",
                    pos: "object-center",
                  },
                  {
                    src: STUDIO_MEDIA.birthdayBash,
                    title: "Sparkling Tiered Cake",
                    pos: "object-center",
                  },
                  {
                    src: STUDIO_MEDIA.grandReception,
                    title: "Chandelier Dance Floor",
                    pos: "object-top",
                  },
                ].map((photo, idx) => (
                  <button
                    key={photo.title}
                    type="button"
                    onClick={() =>
                      openPhoto(
                        photo.src,
                        photo.title,
                        "Candid scrapbook highlight from our milestone celebration gallery.",
                        `Candid 0${idx + 1}`
                      )
                    }
                    className="group relative h-36 sm:h-40 w-full rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-[#d4a348]/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
                    style={{ borderColor: "var(--glass-border)" }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${photo.pos} transition-transform duration-500 group-hover:scale-105`}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-2.5 text-xs font-medium text-white">
                      {photo.title}
                    </span>
                  </button>
                ))}
              </div>

              {/* Bottom Golden Crown Icon Accent */}
              <div
                className="flex items-center gap-3 w-full justify-center"
                style={{ color: "var(--accent-color)" }}
              >
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4a348]/60" />
                <Crown className="w-6 h-6" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4a348]/60" />
              </div>
            </div>

            {/* RIGHT COLUMN: Hanging Quote Tags + Butterfly + 2 Side-by-Side Candid + Wide Party Moment */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {/* Hanging Quote / Tag Badges with Delicate Butterfly SVG */}
              <div
                className="relative rounded-2xl border p-4 pt-6 flex items-center justify-around gap-3"
                style={{
                  backgroundColor: "var(--surface-elevated)",
                  borderColor: "var(--border-color)",
                }}
              >
                {/* Delicate Butterfly SVG Accent */}
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#d4a348"
                  strokeWidth="1.4"
                  className="absolute -top-3 right-5 bg-[#1b150f] rounded-full p-0.5"
                  style={{ backgroundColor: "var(--surface-color)" }}
                >
                  <path d="M12 12c-2-5-8-6-9-2s3 5 9 2Z" />
                  <path d="M12 12c2-5 8-6 9-2s-3 5-9 2Z" />
                  <path d="M12 12c-2 2-6 4-5 7s4 1 5-7Z" />
                  <path d="M12 12c2 2 6 4 5 7s-4 1-5-7Z" />
                </svg>

                <div
                  className="px-3 py-2.5 rounded-xl border text-center -rotate-3 shadow-sm"
                  style={{
                    backgroundColor: "var(--surface-color)",
                    borderColor: "var(--glass-border)",
                  }}
                >
                  <p
                    className="font-serif-luxury text-xs font-bold"
                    style={{ color: "var(--accent-color)" }}
                  >
                    Pure Joy
                  </p>
                  <p
                    className="text-[10px] mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Best Moments
                  </p>
                </div>
                <div
                  className="px-3 py-2.5 rounded-xl border text-center rotate-3 shadow-sm"
                  style={{
                    backgroundColor: "var(--surface-color)",
                    borderColor: "var(--glass-border)",
                  }}
                >
                  <p
                    className="font-serif-luxury text-xs font-bold"
                    style={{ color: "var(--accent-color)" }}
                  >
                    Cheers!
                  </p>
                  <p
                    className="text-[10px] mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Forever Young
                  </p>
                </div>
              </div>

              {/* Two Side-by-Side Candid Celebration Photos */}
              <div className="grid grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    openPhoto(
                      STUDIO_MEDIA.preWedding,
                      "Golden Hour Wishes",
                      "Warm sunset portrait captured before the evening festivities began.",
                      "Candid Portrait"
                    )
                  }
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.05] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
                  style={{ borderColor: "var(--glass-border)" }}
                >
                  <img
                    src={STUDIO_MEDIA.preWedding}
                    alt="Evening celebration portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openPhoto(
                      STUDIO_MEDIA.birthdayBash,
                      "Sparkler Wishes",
                      "Warm fountain sparklers framing the evening's centerpiece cake.",
                      "Cake Moment"
                    )
                  }
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.05] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
                  style={{ borderColor: "var(--glass-border)" }}
                >
                  <img
                    src={STUDIO_MEDIA.birthdayBash}
                    alt="Birthday sparkler cake detail"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </div>

              {/* Wide Party-Moment Photo at Bottom-Right */}
              <button
                type="button"
                onClick={() =>
                  openPhoto(
                    STUDIO_MEDIA.grandReception,
                    "Grand Evening Gala",
                    "Dazzling chandelier lights and nonstop laughter across the ballroom.",
                    "Wide Highlight"
                  )
                }
                className="group relative flex-1 min-h-[160px] rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.03] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
                style={{ borderColor: "var(--glass-border)" }}
              >
                <img
                  src={STUDIO_MEDIA.grandReception}
                  alt="Wide party moment under crystal chandeliers"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3 text-xs font-medium text-white">
                  Grand Party Finale
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Footer Strip inside Scrapbook Collage */}
          <div
            className="relative z-10 mt-8 pt-6 border-t flex items-center justify-center gap-4 text-center"
            style={{ borderColor: "var(--border-color)" }}
          >
            <svg
              aria-hidden="true"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#d4a348"
              strokeWidth="1.4"
              className="shrink-0 opacity-75"
            >
              <path d="M12 4a3.5 3.5 0 0 1 3.5 3.5c0 2-1.5 3-3.5 4.5-2-1.5-3.5-2.5-3.5-4.5A3.5 3.5 0 0 1 12 4Z" />
              <path d="M6 12c2.5-1 4.5 0 6 2-1.5 1.5-3.5 2-6 1-1.5-.5-2-2 0-3Z" />
              <path d="M18 12c-2.5-1-4.5 0-6 2 1.5 1.5 3.5 2 6 1 1.5-.5 2-2 0-3Z" />
            </svg>
            <p
              className="font-script-wish text-2xl sm:text-4xl tracking-wide"
              style={{ color: "var(--accent-bright)" }}
            >
              Happy Birthday — Cherishing Every Smile
            </p>
            <svg
              aria-hidden="true"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#d4a348"
              strokeWidth="1.4"
              className="shrink-0 opacity-75"
            >
              <path d="M12 4a3.5 3.5 0 0 1 3.5 3.5c0 2-1.5 3-3.5 4.5-2-1.5-3.5-2.5-3.5-4.5A3.5 3.5 0 0 1 12 4Z" />
              <path d="M6 12c2.5-1 4.5 0 6 2-1.5 1.5-3.5 2-6 1-1.5-.5-2-2 0-3Z" />
              <path d="M18 12c-2.5-1-4.5 0-6 2 1.5 1.5 3.5 2 6 1 1.5-.5 2-2 0-3Z" />
            </svg>
          </div>
        </div>
        {/* ==================== END: SCRAPBOOK-STYLE BIRTHDAY PHOTO COLLAGE ==================== */}

        {/* ==================== START: BOTTOM STUDIO CLOSING TEXT & CTA ==================== */}
        <p
          className="mt-14 mx-auto max-w-4xl text-center text-sm sm:text-base leading-[1.85]"
          style={{ color: "var(--text-muted)" }}
        >
          At{" "}
          <span
            className="font-semibold"
            style={{ color: "var(--text-color)" }}
          >
            Vision Studio (Mismaul Photography)
          </span>
          , we believe every birthday is a milestone worth reliving forever.
          From candid cake-cutting smiles and kids&apos; playful moments to
          grand surprise parties and family gatherings, our team captures the
          true joy, colors, and energy of your celebration in stunning 4K
          clarity. Want us to capture your upcoming birthday celebration?{" "}
          <a
            href="#book-now"
            onClick={scrollToBookNow}
            className="font-bold underline decoration-[#d4a348]/70 underline-offset-4 transition-all hover:opacity-90"
            style={{
              color: "var(--accent-bright)",
              textShadow: "0 0 18px rgba(212, 163, 72, 0.45)",
            }}
          >
            Book your dates with us today!
          </a>{" "}
          Contact us for custom birthday photo and cinematic video packages.
        </p>
        {/* ==================== END: BOTTOM STUDIO CLOSING TEXT & CTA ==================== */}
      </div>
    </section>
  );
};
/* ==================== END: BIRTHDAY EVENT SECTION COMPONENT ==================== */
