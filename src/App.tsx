/* ==================== START: ANAND PHOTOGRAPHY MAIN APPLICATION ==================== */
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { LatestSection } from "./components/LatestSection";
import { BirthdaySection } from "./components/BirthdaySection";
import { WeddingSection } from "./components/WeddingSection";
import { BookNowSection } from "./components/BookNowSection";
import { ContactSection } from "./components/ContactSection";
import { FooterSection } from "./components/FooterSection";
import { LightboxModal } from "./components/LightboxModal";
import { STUDIO_MEDIA, type LightboxItem } from "./data/media";

// Ordered section IDs tracked by the scroll-spy for navbar highlighting
const SECTION_IDS = [
  "home",
  "latest",
  "birthday",
  "wedding",
  "book-now",
  "contact-us",
];

// Master gallery list so Next/Prev buttons work seamlessly across the Lightbox
const BASE_LIGHTBOX_ITEMS: LightboxItem[] = [
  {
    src: STUDIO_MEDIA.royalWedding,
    title: "Royal Wedding",
    category: "Wedding Gallery",
    caption: "Twilight vows beneath glowing heritage sandstone arches.",
  },
  {
    src: STUDIO_MEDIA.preWedding,
    title: "Pre-Wedding Magic",
    category: "Pre-Wedding Gallery",
    caption: "Golden-hour sunbeams sweeping through palace corridors.",
  },
  {
    src: STUDIO_MEDIA.haldiJoy,
    title: "Haldi Celebrations",
    category: "Haldi Ceremony",
    caption: "Vibrant marigold petals suspended mid-air in sunlight.",
  },
  {
    src: STUDIO_MEDIA.grandReception,
    title: "Grand Reception",
    category: "Reception Night",
    caption: "First dance beneath cascading crystal chandeliers.",
  },
  {
    src: STUDIO_MEDIA.birthdayBash,
    title: "Grand Birthday Bash",
    category: "Birthday Event",
    caption: "Black-velvet tiered cake sparkling with warm fountain candles.",
  },
];

// Clean policy copy displayed when clicking footer policy links
const POLICY_COPY: Record<string, string> = {
  "Privacy Policy":
    "Anand Photography respects your privacy. Contact details shared via our booking form or WhatsApp are used solely to coordinate shoots, share custom packages, and deliver your private photo/video galleries. We never sell or share client media without explicit written consent.",
  "Terms of Service":
    "All photography and 4K cinematic footage created by Anand Photography (Naushad Edition / Vision Studio) are delivered in high resolution on agreed timelines. Raw project files remain archived safely for 60 days following final delivery.",
  "Booking Policy":
    "Event dates are confirmed upon receipt of a booking advance via our official customer support channel (+91 9329813265). Rescheduling requests are accommodated based on date availability with prior notice.",
  FAQ: "We cover weddings, pre-weddings, haldi, reception, birthdays, maternity, and corporate events across India. Final 4K highlight films and curated photo albums are delivered within 2–4 weeks of your event.",
};

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Celestial Sun/Moon sweep overlay animation state
  const [sweepMode, setSweepMode] = useState<"to-light" | "to-dark" | null>(
    null
  );
  const [sweepKey, setSweepKey] = useState(0);

  // Fullscreen Lightbox state
  const [lightboxItems, setLightboxItems] =
    useState<LightboxItem[]>(BASE_LIGHTBOX_ITEMS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Footer policy modal state
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // Scroll-spy: updates the active navbar link & morphing liquid pill as you scroll through each section
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.34;
      let current = "home";

      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.offsetTop;
        if (scrollMarker >= top) {
          current = id;
        }
      }

      // Snap cleanly to Contact us if scrolled near the very bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = "contact-us";
      }

      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("resize", handleScrollSpy);
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
      window.removeEventListener("resize", handleScrollSpy);
    };
  }, []);

  // Day/Night toggle with screen-wide Sun & Moon celestial arc left-to-right animation
  const handleToggleTheme = useCallback(() => {
    const nextIsDark = !isDark;
    setSweepMode(nextIsDark ? "to-dark" : "to-light");
    setSweepKey((k) => k + 1);
    // Switch colors midway so the CSS 0.8s transition syncs perfectly with the orb sweep
    window.setTimeout(() => setIsDark(nextIsDark), 160);
    window.setTimeout(() => setSweepMode(null), 1000);
  }, [isDark]);

  // Open fullscreen Lightbox with the clicked item pushed to the front if not already present
  const handleOpenLightbox = useCallback((item: LightboxItem) => {
    const existingIdx = BASE_LIGHTBOX_ITEMS.findIndex(
      (i) => i.src === item.src && i.title === item.title
    );
    if (existingIdx >= 0) {
      setLightboxItems(BASE_LIGHTBOX_ITEMS);
      setLightboxIndex(existingIdx);
    } else {
      setLightboxItems([item, ...BASE_LIGHTBOX_ITEMS]);
      setLightboxIndex(0);
    }
  }, []);

  return (
    <div className="min-h-screen relative selection:bg-[#d4a348]/30">
      {/* ==================== START: CINEMATIC SUN & MOON TRANSITION OVERLAY ==================== */}
      {sweepMode && (
        <div
          key={sweepKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
        >
          {/* Ambient sky wash */}
          <div
            className={`absolute inset-0 ${
              sweepMode === "to-light" ? "sky-wash-light" : "sky-wash-dark"
            }`}
          />
          {/* Left-to-right sweeping glowing Sun or crescent Moon */}
          <div className="celestial-orb-sweep absolute top-[22%] left-0">
            {sweepMode === "to-light" ? (
              /* Glowing Golden Sun */
              <div
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(circle, #fff8d6 0%, #f8c64f 45%, #d4a348 75%, transparent 100%)",
                  boxShadow:
                    "0 0 80px 25px rgba(248, 198, 79, 0.7), 0 0 140px 45px rgba(212, 163, 72, 0.45)",
                }}
              />
            ) : (
              /* Luminous Crescent Moon with subtle star sparkles */
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center">
                <svg
                  width="110"
                  height="110"
                  viewBox="0 0 64 64"
                  fill="none"
                  className="drop-shadow-[0_0_28px_rgba(200,220,255,0.85)]"
                >
                  <path
                    d="M42 12a20 20 0 1 0 10 37.3A17 17 0 0 1 42 12Z"
                    fill="#eef4ff"
                  />
                  <circle cx="48" cy="18" r="1.8" fill="#fef3c7" />
                  <circle cx="56" cy="28" r="1.4" fill="#e0e7ff" />
                  <circle cx="14" cy="16" r="1.5" fill="#fef3c7" />
                </svg>
              </div>
            )}
          </div>
        </div>
      )}
      {/* ==================== END: CINEMATIC SUN & MOON TRANSITION OVERLAY ==================== */}

      {/* Floating Glassmorphism Liquid Navbar */}
      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      {/* Main Page Sections */}
      <main>
        <HeroSection />
        <LatestSection onOpenLightbox={handleOpenLightbox} />
        <BirthdaySection onOpenLightbox={handleOpenLightbox} />
        <WeddingSection onOpenLightbox={handleOpenLightbox} />
        <BookNowSection />
        <ContactSection />
      </main>

      {/* Luxury Rounded Grid Footer */}
      <FooterSection onOpenPolicy={setActivePolicy} />

      {/* Fullscreen Lightbox Modal */}
      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      {/* Policy / FAQ Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePolicy}
          onClick={() => setActivePolicy(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl border p-6 sm:p-8 shadow-2xl"
            style={{
              backgroundColor: "var(--surface-color)",
              borderColor: "var(--glass-border)",
              color: "var(--text-color)",
            }}
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border cursor-pointer"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--text-muted)",
              }}
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-serif-luxury text-2xl font-bold text-[#d4a348] mb-3">
              {activePolicy}
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {POLICY_COPY[activePolicy]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
/* ==================== END: ANAND PHOTOGRAPHY MAIN APPLICATION ==================== */
