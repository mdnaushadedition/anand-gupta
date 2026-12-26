/* ==================== START: GLASSMORPHISM LIQUID NAVBAR COMPONENT ==================== */
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "latest", label: "Latest" },
  { id: "birthday", label: "Birthday" },
  { id: "wedding", label: "Wedding" },
  { id: "book-now", label: "Book Now" },
  { id: "contact-us", label: "Contact us" },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  activeSection,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Refs used to measure and glide the morphing liquid glass pill indicator
  const navTrackRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{
    x: number;
    width: number;
    opacity: number;
  }>({ x: 0, width: 0, opacity: 0 });

  // Active target for the liquid pill: hovered link first, otherwise the current scrolled section
  const targetId = hoveredId ?? activeSection;

  // Update the liquid pill position & width using compositor transform translateX
  const updateLiquidPill = () => {
    const track = navTrackRef.current;
    const targetEl = linkRefs.current[targetId];
    if (!track || !targetEl) return;

    const trackRect = track.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    setPillStyle({
      x: targetRect.left - trackRect.left,
      width: targetRect.width,
      opacity: 1,
    });
  };

  useLayoutEffect(() => {
    updateLiquidPill();
  }, [targetId, isDark]);

  // Recalculate pill position on resize and after webfonts finish loading
  useEffect(() => {
    const handleResize = () => updateLiquidPill();
    window.addEventListener("resize", handleResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateLiquidPill);
    }
    return () => window.removeEventListener("resize", handleResize);
  }, [targetId]);

  // Enhance navbar blur shadow slightly once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
    const sectionEl = document.getElementById(id);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      {/* Floating frosted-glass pill navbar container */}
      <div
        className={`pointer-events-auto mx-auto max-w-7xl flex items-center justify-between gap-4 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 border transition-all duration-500 ${
          scrolled ? "shadow-2xl" : ""
        }`}
        style={{
          backgroundColor: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        {/* Zone 1: Minimalist Camera Aperture SVG + Luxury Serif Brand Name */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "home")}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348] rounded-full pr-2"
        >
          <span
            className="flex items-center justify-center w-8 h-8 rounded-full border transition-transform duration-500 group-hover:rotate-45"
            style={{
              borderColor: "var(--glass-border)",
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-color)",
            }}
          >
            {/* Minimalist camera aperture icon */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9.5" />
              <circle cx="12" cy="12" r="3" />
              <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
              <line x1="9.69" y1="8" x2="21.17" y2="8" />
              <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
              <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
              <line x1="14.31" y1="16" x2="2.83" y2="16" />
              <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
            </svg>
          </span>
          <span
            className="font-serif-luxury text-base sm:text-lg font-semibold tracking-[0.04em]"
            style={{ color: "var(--text-color)" }}
          >
            Anand{" "}
            <span style={{ color: "var(--accent-color)" }}>Photography</span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links with Morphing Liquid Glass Pill Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center"
          onMouseLeave={() => setHoveredId(null)}
        >
          <div ref={navTrackRef} className="relative flex items-center gap-1">
            {/* Morphing liquid glass pill indicator — slides with elastic cubic-bezier physics */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translateX(${pillStyle.x}px)`,
                opacity: pillStyle.opacity,
                background: "var(--liquid-pill-bg)",
                boxShadow: "var(--liquid-pill-highlight)",
                border: "1px solid var(--glass-border)",
                transition:
                  "transform 0.52s cubic-bezier(0.34, 1.38, 0.42, 1), width 0.46s cubic-bezier(0.34, 1.38, 0.42, 1), opacity 0.25s ease",
                willChange: "transform, width",
              }}
            >
              {/* Glossy top refraction highlight inside the liquid pill */}
              <span
                className="absolute inset-x-3 top-0.5 h-[2px] rounded-full opacity-75"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
                }}
              />
            </div>

            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const isHighlighted = targetId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className="relative z-10 px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
                  style={{
                    color: isHighlighted
                      ? "var(--accent-bright)"
                      : "var(--text-color)",
                    textShadow:
                      isActive && !isDark
                        ? "none"
                        : isActive
                        ? "0 0 12px rgba(212,163,72,0.35)"
                        : "none",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Zone 3: Day/Night Glassmorphic Theme Toggle + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="relative flex items-center justify-center w-10 h-10 rounded-full border cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--glass-border)",
              color: "var(--accent-color)",
            }}
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px]" />
            ) : (
              <Moon className="w-[18px] h-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--glass-border)",
              color: "var(--text-color)",
            }}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Glassmorphic Mobile Drawer */}
      <div
        className={`pointer-events-auto lg:hidden mx-auto max-w-md mt-2.5 rounded-3xl border overflow-hidden transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-3 scale-95 pointer-events-none h-0 border-0"
        }`}
        style={{
          backgroundColor: "var(--glass-bg)",
          borderColor: mobileOpen ? "var(--glass-border)" : "transparent",
          boxShadow: mobileOpen ? "var(--glass-shadow)" : "none",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col p-3 gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors"
                style={{
                  background: isActive
                    ? "var(--liquid-pill-bg)"
                    : "transparent",
                  color: isActive ? "var(--accent-color)" : "var(--text-color)",
                  border: isActive
                    ? "1px solid var(--glass-border)"
                    : "1px solid transparent",
                }}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-xs font-semibold tracking-wide">
                    Viewing
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
/* ==================== END: GLASSMORPHISM LIQUID NAVBAR COMPONENT ==================== */
