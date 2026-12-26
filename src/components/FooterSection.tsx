/* ==================== START: LUXURY FOOTER SECTION COMPONENT ==================== */
import React from "react";
import { ChevronDown, MessageCircle, Star } from "lucide-react";
import {
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  YOUTUBE_CHANNEL_URL,
} from "../data/media";

interface FooterSectionProps {
  onOpenPolicy: (title: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenPolicy,
}) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="px-3 sm:px-6 pt-12 pb-6">
      {/* Main Rounded Top Footer Container with Subtle Architectural Grid Texture */}
      <div
        className="footer-grid-pattern relative mx-auto max-w-7xl rounded-t-[28px] rounded-b-[24px] border overflow-hidden px-6 sm:px-10 lg:px-14 pt-14 pb-6"
        style={{
          backgroundColor: "var(--footer-bg)",
          borderColor: "rgba(212, 163, 72, 0.22)",
        }}
      >
        {/* Subtle glowing accent dots matching architectural grid intersections */}
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-14 left-1/3 w-2 h-2 rounded-full bg-[#d4a348]/50 blur-[2px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute bottom-28 right-1/4 w-2 h-2 rounded-full bg-[#d4a348]/45 blur-[2px]"
        />

        {/* Top 4-Column Layout (40% Left Brand / 60% Right 3 Nav Columns) */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Brand Column (40% ~ 5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("home");
              }}
              className="flex items-center gap-3 mb-4 group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#d4a348]/50 bg-[#d4a348]/15 text-[#d4a348] transition-transform duration-500 group-hover:rotate-45">
                <svg
                  width="20"
                  height="20"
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
              <span className="font-serif-luxury text-2xl font-bold text-white tracking-wide">
                Anand <span className="text-[#d4a348]">Photography</span>
              </span>
            </a>

            <p className="text-sm text-stone-400 leading-relaxed max-w-sm mb-6">
              Anand Photography captures weddings, pre-weddings, and
              celebrations with timeless 4K cinematic storytelling for couples
              and families everywhere.
            </p>

            {/* 5 Circular White/Gold Social Media Buttons (36px) */}
            <div className="flex items-center gap-3 mb-7">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white text-[#120e0a] hover:bg-[#d4a348] flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              {/* YouTube (Anand Edition) */}
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Anand Edition"
                className="w-9 h-9 rounded-full bg-white text-[#120e0a] hover:bg-[#d4a348] flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white text-[#120e0a] hover:bg-[#d4a348] flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hii`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white text-[#120e0a] hover:bg-[#d4a348] flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              {/* Twitter / X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter X"
                className="w-9 h-9 rounded-full bg-white text-[#120e0a] hover:bg-[#d4a348] flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {/* Review / Rating Badges */}
            <p className="text-xs text-stone-400 mb-2.5">
              See our glowing reviews on
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-[#120e0a] text-xs font-bold shadow-sm">
                <Star className="w-3.5 h-3.5 fill-[#d4a348] text-[#d4a348]" />
                <span>Google Reviews 5.0</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-[#120e0a] text-xs font-bold shadow-sm">
                <span>WedMeGood</span>
                <span className="text-stone-400">/</span>
                <span>Justdial</span>
              </div>
            </div>
          </div>

          {/* Right Navigation Columns (60% ~ 7 cols — 3 Clean Columns) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Services */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4a348] mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  "Wedding Shoot",
                  "Pre-Wedding Shoot",
                  "Cinematic 4K Video",
                  "Haldi & Reception",
                  "Birthday & Events",
                  "Anniversary Shoot",
                ].map((label) => (
                  <li key={label}>
                    <a
                      href="#book-now"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("book-now");
                      }}
                      className="text-stone-200 hover:text-[#d4a348] transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Studio */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4a348] mb-4">
                Studio
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Home", target: "home" },
                  { label: "Latest Work", target: "latest" },
                  { label: "Birthday Events", target: "birthday" },
                  { label: "Wedding Stories", target: "wedding" },
                  { label: "Book Now", target: "book-now" },
                  { label: "Contact Us", target: "contact-us" },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={`#${item.target}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(item.target);
                      }}
                      className="text-stone-200 hover:text-[#d4a348] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4a348] mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-200 hover:text-[#d4a348] transition-colors"
                  >
                    Anand Edition (YouTube)
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20please%20share%20your%20photography%20and%20video%20packages`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-200 hover:text-[#d4a348] transition-colors"
                  >
                    Custom Packages
                  </a>
                </li>
                <li>
                  <a
                    href="#wedding"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("wedding");
                    }}
                    className="text-stone-200 hover:text-[#d4a348] transition-colors"
                  >
                    Wedding Guide
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy("FAQ")}
                    className="text-stone-200 hover:text-[#d4a348] transition-colors cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <a
                    href="#book-now"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("book-now");
                    }}
                    className="text-stone-200 hover:text-[#d4a348] transition-colors"
                  >
                    Shoot Availability
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="text-stone-200 hover:text-[#d4a348] transition-colors tabular-nums"
                  >
                    Support ({PHONE_DISPLAY})
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Centered Downward Chevron Scroll Indicator */}
        <div className="relative z-10 flex justify-center my-6">
          <ChevronDown
            aria-hidden="true"
            className="w-5 h-5 text-[#d4a348]/75"
          />
        </div>

        {/* Bottom Inset Rounded Copyright Bar */}
        <div
          className="relative z-10 rounded-[16px] px-5 sm:px-7 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border"
          style={{
            backgroundColor: "var(--footer-inset)",
            borderColor: "rgba(212, 163, 72, 0.14)",
          }}
        >
          <p className="text-xs sm:text-sm text-stone-400 text-center sm:text-left">
            Copyright © 2026 Anand Photography. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
            {["Privacy Policy", "Terms of Service", "Booking Policy"].map(
              (policy) => (
                <button
                  key={policy}
                  type="button"
                  onClick={() => onOpenPolicy(policy)}
                  className="text-white hover:text-[#d4a348] transition-colors cursor-pointer"
                >
                  {policy}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
/* ==================== END: LUXURY FOOTER SECTION COMPONENT ==================== */
