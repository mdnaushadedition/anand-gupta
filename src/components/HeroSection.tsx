/* ==================== START: HERO / HOME SECTION COMPONENT ==================== */
import React, { useEffect, useState } from "react";
import {
  Camera,
  Cake,
  Clapperboard,
  Heart,
  Sparkles,
  Sun,
  Wine,
} from "lucide-react";
import { STUDIO_MEDIA } from "../data/media";

// Words cycled continuously by the typewriter loop
const TYPEWRITER_WORDS = [
  "Photography",
  "Videography",
  "Cinematography",
  "Visual Arts",
];

// 7 floating badges arranged evenly (every 360/7 deg) around the circular orbit wheel
const ORBIT_BADGES = [
  { label: "Cinematic 4K Video", icon: Clapperboard },
  { label: "Wedding Shoot", icon: Heart },
  { label: "Pre-Wedding Shoot", icon: Camera },
  { label: "Haldi", icon: Sun },
  { label: "Reception", icon: Wine },
  { label: "Birthday", icon: Cake },
  { label: "Anniversary", icon: Sparkles },
];

export const HeroSection: React.FC = () => {
  // Typewriter state: types forward, pauses, deletes backward, moves to next word
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPEWRITER_WORDS[wordIndex];
    const typingSpeed = isDeleting ? 55 : 105;

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayedText === currentWord) {
        // Brief pause after completing a word before starting to delete
        window.setTimeout(() => setIsDeleting(true), 1200);
        return;
      }
      if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
        return;
      }
      const nextText = isDeleting
        ? currentWord.slice(0, displayedText.length - 1)
        : currentWord.slice(0, displayedText.length + 1);
      setDisplayedText(nextText);
    }, typingSpeed);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, wordIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Subtle warm ambient radial backlight behind the hero focal area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "var(--accent-color)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[400px] h-[400px] rounded-full opacity-15 blur-[110px]"
        style={{ background: "#b87928" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* ==================== START: HERO LEFT COLUMN (TEXT & INFO) ==================== */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Top gold-bordered pill badge */}
          <span
            className="hero-stagger inline-flex items-center px-4 py-1.5 rounded-full border text-xs sm:text-sm font-medium tracking-wide mb-5"
            style={{
              animationDelay: "80ms",
              borderColor: "var(--glass-border)",
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-bright)",
            }}
          >
            Naushad edition
          </span>

          {/* Main Heading with bold white "Anand" + continuous gold typewriter animation */}
          <h1
            className="hero-stagger font-serif-luxury text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.08] mb-5"
            style={{
              animationDelay: "180ms",
              color: "var(--text-color)",
              textWrap: "balance",
            }}
          >
            <span className="block">Anand</span>
            <span
              className="block min-h-[1.18em] mt-1"
              style={{ color: "var(--accent-color)" }}
            >
              <span>{displayedText}</span>
              <span
                aria-hidden="true"
                className="typewriter-cursor inline-block w-[3px] h-[0.88em] align-middle ml-1 rounded-full"
                style={{ backgroundColor: "var(--accent-color)" }}
              />
            </span>
          </h1>

          {/* Hero Subtext */}
          <p
            className="hero-stagger max-w-xl text-base sm:text-lg leading-relaxed mb-8"
            style={{ animationDelay: "280ms", color: "var(--text-muted)" }}
          >
            Capturing light, emotion and fleeting moments — turning ordinary
            frames into timeless stories.
          </p>

          {/* Dual CTA Pill Buttons */}
          <div
            className="hero-stagger flex flex-wrap items-center gap-4 mb-10"
            style={{ animationDelay: "380ms" }}
          >
            <button
              type="button"
              onClick={() => scrollToSection("latest")}
              className="px-7 py-3.5 rounded-full text-sm font-semibold text-[#120e0a] bg-[#d4a348] hover:bg-[#e5b85f] shadow-lg shadow-[#d4a348]/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              Explore Work
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("book-now")}
              className="px-7 py-3.5 rounded-full text-sm font-semibold border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              style={{
                borderColor: "var(--glass-border)",
                backgroundColor: "var(--surface-color)",
                color: "var(--text-color)",
              }}
            >
              Book a Shoot
            </button>
          </div>

          {/* Bottom Stats Row */}
          <div
            className="hero-stagger w-full max-w-lg grid grid-cols-3 gap-6 pt-6 border-t"
            style={{
              animationDelay: "480ms",
              borderColor: "var(--border-color)",
            }}
          >
            <div>
              <p
                className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight"
                style={{ color: "var(--accent-color)" }}
              >
                2000+
              </p>
              <p
                className="text-xs font-medium tracking-[0.14em] mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                PHOTOS
              </p>
            </div>
            <div>
              <p
                className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight"
                style={{ color: "var(--accent-color)" }}
              >
                6+
              </p>
              <p
                className="text-xs font-medium tracking-[0.14em] mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                CATEGORIES
              </p>
            </div>
            <div>
              <p
                className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight"
                style={{ color: "var(--accent-color)" }}
              >
                50+
              </p>
              <p
                className="text-xs font-medium tracking-[0.14em] mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                CLIENTS
              </p>
            </div>
          </div>
        </div>
        {/* ==================== END: HERO LEFT COLUMN ==================== */}

        {/* ==================== START: HERO RIGHT COLUMN (CIRCULAR PHOTO & ORBIT WHEEL) ==================== */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="orbit-container relative w-[310px] h-[310px] sm:w-[440px] sm:h-[440px] xl:w-[500px] xl:h-[500px] flex items-center justify-center select-none">
            {/* Inner subtle dotted concentric orbit ring (slow reverse spin) */}
            <div
              aria-hidden="true"
              className="orbit-inner-ring absolute w-[76%] h-[76%] rounded-full border border-dashed"
              style={{ borderColor: "rgba(212, 163, 72, 0.35)" }}
            />

            {/* Outer dashed concentric orbit ring */}
            <div
              aria-hidden="true"
              className="absolute w-[96%] h-[96%] rounded-full border border-dashed"
              style={{ borderColor: "rgba(212, 163, 72, 0.25)" }}
            />

            {/* Centerpiece Circular Portfolio Photo with Glowing Gold Border */}
            <div
              className="relative z-10 w-[56%] h-[56%] rounded-full p-2 transition-transform duration-500 hover:scale-[1.03]"
              style={{
                background:
                  "linear-gradient(135deg, #f3d284, #d4a348, #8c6018, #e5b85f)",
                boxShadow:
                  "0 0 55px -8px rgba(212, 163, 72, 0.55), 0 24px 60px rgba(0,0,0,0.45)",
              }}
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-[#120e0a]">
                <img
                  src={STUDIO_MEDIA.heroPortrait}
                  alt="Anand Photography lead cinematographer with cinema camera"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Revolving Ferris-Wheel Ring of 7 Floating Badges */}
            <div className="orbit-wheel absolute inset-0 pointer-events-none">
              {ORBIT_BADGES.map((badge, index) => {
                const Icon = badge.icon;
                // Evenly distribute badges along the outer circle path (radius 48%)
                const angleDeg = (360 / ORBIT_BADGES.length) * index;
                const angleRad = (angleDeg * Math.PI) / 180;
                const radiusPct = 47;
                const leftPct = 50 + radiusPct * Math.cos(angleRad);
                const topPct = 50 + radiusPct * Math.sin(angleRad);

                return (
                  <div
                    key={badge.label}
                    className="absolute pointer-events-auto"
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                  >
                    {/* Counter-rotating wrapper keeps badge text upright at all 360° */}
                    <div className="orbit-badge-upright">
                      <div
                        className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full border shadow-xl whitespace-nowrap text-[10px] sm:text-xs font-medium backdrop-blur-md transition-colors"
                        style={{
                          backgroundColor: "var(--glass-bg)",
                          borderColor: "var(--glass-border)",
                          color: "var(--text-color)",
                          boxShadow: "0 10px 26px -8px rgba(0,0,0,0.55)",
                        }}
                      >
                        <Icon
                          className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0"
                          style={{ color: "var(--accent-color)" }}
                        />
                        <span>{badge.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {/* ==================== END: HERO RIGHT COLUMN ==================== */}
      </div>
    </section>
  );
};
/* ==================== END: HERO / HOME SECTION COMPONENT ==================== */
