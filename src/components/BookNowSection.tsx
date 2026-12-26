/* ==================== START: BOOK NOW SECTION COMPONENT ==================== */
import React from "react";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { PHONE_DISPLAY, STUDIO_MEDIA, WHATSAPP_NUMBER } from "../data/media";

interface BookingEventCard {
  title: string;
  image: string;
  objectPosition?: string;
  whatsappUrl: string;
}

// 11 photo-based event cards with exact pre-filled WhatsApp booking URLs
const BOOKING_EVENTS: BookingEventCard[] = [
  {
    title: "Wedding Shoot",
    image: STUDIO_MEDIA.royalWedding,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Wedding%20Shoot`,
  },
  {
    title: "Pre-Wedding Shoot",
    image: STUDIO_MEDIA.preWedding,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Pre-Wedding%20Shoot`,
  },
  {
    title: "Birthday Event",
    image: STUDIO_MEDIA.birthdayBash,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Birthday%20Event`,
  },
  {
    title: "Cinematic 4K Video",
    image: STUDIO_MEDIA.heroPortrait,
    objectPosition: "object-top",
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Cinematic%204K%20Video`,
  },
  {
    title: "Haldi Ceremony",
    image: STUDIO_MEDIA.haldiJoy,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Haldi%20Ceremony`,
  },
  {
    title: "Mehendi & Sangeet",
    image: STUDIO_MEDIA.haldiJoy,
    objectPosition: "object-right",
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Mehendi%20%26%20Sangeet`,
  },
  {
    title: "Grand Reception",
    image: STUDIO_MEDIA.grandReception,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Grand%20Reception`,
  },
  {
    title: "Anniversary Celebration",
    image: STUDIO_MEDIA.birthdayBash,
    objectPosition: "object-left",
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Anniversary%20Celebration`,
  },
  {
    title: "Maternity & Baby Shoot",
    image: STUDIO_MEDIA.preWedding,
    objectPosition: "object-center",
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Maternity%20%26%20Baby%20Shoot`,
  },
  {
    title: "Engagement / Ring Ceremony",
    image: STUDIO_MEDIA.royalWedding,
    objectPosition: "object-center",
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Engagement%20Ceremony`,
  },
  {
    title: "Corporate & Special Events",
    image: STUDIO_MEDIA.grandReception,
    objectPosition: "object-bottom",
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20I%20want%20to%20book%20for%20Corporate%20%26%20Special%20Events`,
  },
];

export const BookNowSection: React.FC = () => {
  return (
    <section
      id="book-now"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Soft radial golden-pink backlight aura behind title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[460px] h-[220px] rounded-full blur-[110px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,133,0.75) 0%, rgba(212,163,72,0.75) 60%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* ==================== START: BOOK NOW TITLE BAR ==================== */}
        <div className="text-center mb-14">
          <span
            className="inline-flex items-center px-4 py-1.5 rounded-full border text-xs font-semibold tracking-[0.18em] mb-4"
            style={{
              borderColor: "var(--glass-border)",
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-bright)",
            }}
          >
            RESERVE YOUR DATES
          </span>
          <h2 className="book-now-glow-text font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span style={{ color: "var(--text-color)" }}>Book </span>
            <span style={{ color: "var(--accent-color)" }}>Now</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Choose your event below to book instantly on WhatsApp, or connect
            directly with our customer support.
          </p>
        </div>
        {/* ==================== END: BOOK NOW TITLE BAR ==================== */}

        {/* ==================== START: 11 GLOWING EVENT BOOKING CARDS GRID ==================== */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mb-14">
          {BOOKING_EVENTS.map((event) => (
            <div key={event.title} className="glow-event-card group">
              <div className="relative h-56 sm:h-64 w-full rounded-[16px] overflow-hidden bg-[#120e0a]">
                <img
                  src={event.image}
                  alt={event.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    event.objectPosition ?? "object-center"
                  } transition-transform duration-500 group-hover:scale-110`}
                />
                {/* Dark gradient scrim for crisp legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 flex flex-col justify-end p-3.5 sm:p-4">
                  <h3 className="font-serif-luxury text-sm sm:text-[15px] font-bold text-white leading-snug mb-2.5">
                    {event.title}
                  </h3>
                  <a
                    href={event.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full py-2 px-3 rounded-full text-xs font-bold text-white border border-[#ff6ec7]/70 bg-gradient-to-r from-[#ff2a85]/90 via-[#d4a348]/90 to-[#ff2a85]/90 bg-[length:200%_100%] hover:bg-right transition-all duration-300 shadow-lg shadow-[#ff2a85]/30 whitespace-nowrap"
                  >
                    Book Event
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* ==================== END: 11 GLOWING EVENT BOOKING CARDS GRID ==================== */}

        {/* ==================== START: DIRECT WHATSAPP & SUPPORT ACTION BAR ==================== */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {/* Primary WhatsApp Quick Chat Button */}
          <div className="glow-action-btn">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hii`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#16110c] text-white text-sm font-semibold hover:bg-[#1f1710] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Chat on WhatsApp (Book Now)</span>
            </a>
          </div>

          {/* Customer Support Call Button */}
          <div className="glow-action-btn">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#16110c] text-white text-sm font-semibold hover:bg-[#1f1710] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#d4a348]" />
              <span className="tabular-nums">
                Customer Support: {PHONE_DISPLAY}
              </span>
            </a>
          </div>

          {/* Custom Package Inquiry Button */}
          <div className="glow-action-btn">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hii%2C%20please%20share%20your%20photography%20and%20video%20packages`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#16110c] text-white text-sm font-semibold hover:bg-[#1f1710] transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-[#ff6ec7]" />
              <span>Get Custom Package Quote</span>
            </a>
          </div>
        </div>
        {/* ==================== END: DIRECT WHATSAPP & SUPPORT ACTION BAR ==================== */}
      </div>
    </section>
  );
};
/* ==================== END: BOOK NOW SECTION COMPONENT ==================== */
