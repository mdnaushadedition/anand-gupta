/* ==================== START: CONTACT US SECTION COMPONENT ==================== */
import React, { useState } from "react";
import { Camera, CheckCircle2, Headphones, MapPin, MessageCircle, Phone } from "lucide-react";
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from "../data/media";

export const ContactSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !name.trim()) return;
    setSubmitted(true);
    setEmail("");
    setName("");
    setMessage("");
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact-us"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* ==================== START: 3-COLUMN SPLIT WITH FLANKING SUPPORT ILLUSTRATIONS ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          {/* Left Flanking Illustration: Glowing Golden-Cyan Support Desk with Monitor & Studio Microphone */}
          <div className="hidden lg:flex lg:col-span-3 items-center justify-center">
            <div className="support-float relative w-56 h-56 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full blur-2xl opacity-25"
                style={{
                  background:
                    "radial-gradient(circle, #38bdf8 0%, #d4a348 70%, transparent 100%)",
                }}
              />
              <svg
                viewBox="0 0 220 220"
                fill="none"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10 w-full h-full"
                aria-label="Customer support desk with monitor and studio microphone"
              >
                <defs>
                  <linearGradient id="deskGrad" x1="0" y1="0" x2="220" y2="220">
                    <stop offset="0%" stopColor="#d4a348" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
                {/* Computer Monitor */}
                <rect
                  x="38"
                  y="46"
                  width="120"
                  height="80"
                  rx="12"
                  stroke="url(#deskGrad)"
                  fill="rgba(212,163,72,0.06)"
                />
                <path d="M56 76 h52 M56 92 h74 M56 108 h36" stroke="#38bdf8" strokeWidth="2" opacity="0.7" />
                <path d="M88 126 v22 M64 148 h68" stroke="url(#deskGrad)" />
                {/* Studio Desk Surface */}
                <path d="M22 162 h176" stroke="url(#deskGrad)" strokeWidth="2.6" />
                {/* Studio Microphone on Stand */}
                <rect
                  x="156"
                  y="78"
                  width="24"
                  height="42"
                  rx="12"
                  stroke="url(#deskGrad)"
                  fill="rgba(56,189,248,0.08)"
                />
                <path d="M148 106 a20 20 0 0 0 40 0" stroke="url(#deskGrad)" />
                <path d="M168 126 v36 M154 162 h28" stroke="url(#deskGrad)" />
                {/* Ambient floating waves */}
                <path d="M188 86 c6 6 6 18 0 24" stroke="#38bdf8" opacity="0.65" />
                <circle cx="48" cy="30" r="3" fill="#d4a348" opacity="0.8" />
                <circle cx="192" cy="48" r="2.5" fill="#38bdf8" opacity="0.8" />
              </svg>
            </div>
          </div>

          {/* Center Main Contact Form */}
          <div className="lg:col-span-6 text-center">
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight">
              <span style={{ color: "var(--text-color)" }}>Contact </span>
              <span style={{ color: "var(--accent-color)" }}>Us</span>
            </h2>
            <p
              className="mt-3 text-sm sm:text-base mb-8"
              style={{ color: "var(--text-muted)" }}
            >
              Any questions or remarks? Just write us a message!
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 text-left max-w-xl mx-auto"
            >
              {/* 2-Column Pill Input Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold ml-4 mb-1.5"
                    style={{ color: "var(--text-color)" }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter a valid email address"
                    className="w-full px-5 py-3.5 rounded-full border text-sm outline-none transition-all focus:ring-2 focus:ring-[#d4a348]"
                    style={{
                      backgroundColor: "var(--surface-color)",
                      borderColor: "var(--glass-border)",
                      color: "var(--text-color)",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold ml-4 mb-1.5"
                    style={{ color: "var(--text-color)" }}
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your Name"
                    className="w-full px-5 py-3.5 rounded-full border text-sm outline-none transition-all focus:ring-2 focus:ring-[#d4a348]"
                    style={{
                      backgroundColor: "var(--surface-color)",
                      borderColor: "var(--glass-border)",
                      color: "var(--text-color)",
                    }}
                  />
                </div>
              </div>

              {/* Optional Message / Event Note Pill Input */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold ml-4 mb-1.5"
                  style={{ color: "var(--text-color)" }}
                >
                  Event or Message (Optional)
                </label>
                <input
                  id="contact-message"
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Wedding date, city, or quick note..."
                  className="w-full px-5 py-3.5 rounded-full border text-sm outline-none transition-all focus:ring-2 focus:ring-[#d4a348]"
                  style={{
                    backgroundColor: "var(--surface-color)",
                    borderColor: "var(--glass-border)",
                    color: "var(--text-color)",
                  }}
                />
              </div>

              {/* Full-Width Warm Gold Pill Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#d4a348] hover:bg-[#e7be6a] text-[#120e0a] font-bold text-sm tracking-[0.14em] uppercase cursor-pointer shadow-lg shadow-[#d4a348]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
              >
                SUBMIT
              </button>

              {/* Confirmation Toast */}
              {submitted && (
                <div
                  role="status"
                  className="flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-xs sm:text-sm font-medium bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Thank you! Your message has been received — we&apos;ll reach
                    out shortly.
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Right Flanking Illustration: Customer Support Specialist Headset with Mic & Screen */}
          <div className="hidden lg:flex lg:col-span-3 items-center justify-center">
            <div className="support-float-delayed relative w-56 h-56 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full blur-2xl opacity-25"
                style={{
                  background:
                    "radial-gradient(circle, #d4a348 0%, #38bdf8 70%, transparent 100%)",
                }}
              />
              <svg
                viewBox="0 0 220 220"
                fill="none"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10 w-full h-full"
                aria-label="Customer support specialist headset and screen"
              >
                <defs>
                  <linearGradient id="headGrad" x1="0" y1="0" x2="220" y2="220">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#d4a348" />
                  </linearGradient>
                </defs>
                {/* Headset Arc */}
                <path
                  d="M66 108 a44 44 0 0 1 88 0"
                  stroke="url(#headGrad)"
                  strokeWidth="3"
                />
                {/* Left & Right Earcups */}
                <rect
                  x="54"
                  y="102"
                  width="20"
                  height="36"
                  rx="10"
                  stroke="url(#headGrad)"
                  fill="rgba(212,163,72,0.12)"
                />
                <rect
                  x="146"
                  y="102"
                  width="20"
                  height="36"
                  rx="10"
                  stroke="url(#headGrad)"
                  fill="rgba(56,189,248,0.12)"
                />
                {/* Boom Mic */}
                <path
                  d="M156 138 c0 18 -18 24 -38 22"
                  stroke="url(#headGrad)"
                />
                <circle cx="112" cy="160" r="6" fill="#d4a348" />
                {/* 24/7 Screen Ring Accent */}
                <circle
                  cx="110"
                  cy="112"
                  r="76"
                  stroke="url(#headGrad)"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                  opacity="0.55"
                />
                {/* Live Wave Bars */}
                <path d="M96 106 v16 M106 98 v32 M116 102 v24 M126 108 v12" stroke="#38bdf8" opacity="0.8" />
                <circle cx="174" cy="40" r="3" fill="#d4a348" opacity="0.8" />
                <circle cx="42" cy="158" r="2.5" fill="#38bdf8" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>
        {/* ==================== END: 3-COLUMN SPLIT ==================== */}

        {/* ==================== START: 3-COLUMN OVERLAPPING GOLD BADGE INFO CARD STRIP ==================== */}
        <div
          className="relative mt-16 rounded-3xl border pt-14 pb-10 px-6 sm:px-10 shadow-2xl"
          style={{
            backgroundColor: "var(--surface-color)",
            borderColor: "var(--glass-border)",
          }}
        >
          {/* Warm gold accent bottom bar */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 h-2 rounded-b-3xl bg-gradient-to-r from-[#b88224] via-[#f3d284] to-[#b88224]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center">
            {/* Column 1: ABOUT STUDIO */}
            <div className="relative pt-8 md:pt-0">
              <div
                className="mx-auto -mt-[86px] mb-5 w-[72px] h-[72px] rounded-full flex items-center justify-center border-4 shadow-xl"
                style={{
                  backgroundColor: "#d4a348",
                  borderColor: "var(--bg-color)",
                  color: "#120e0a",
                  boxShadow: "0 0 28px -2px rgba(212, 163, 72, 0.6)",
                }}
              >
                <Camera className="w-8 h-8" />
              </div>
              <h3
                className="text-sm font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: "var(--accent-color)" }}
              >
                ABOUT STUDIO
              </h3>
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--text-color)" }}
              >
                Mismaul Photography &amp; Vision Studio
              </p>
              <p
                className="text-xs sm:text-sm mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                4K Wedding, Pre-Wedding &amp; Cinematic Films
              </p>
            </div>

            {/* Column 2: PHONE & WHATSAPP SUPPORT */}
            <div className="relative pt-8 md:pt-0">
              <div
                className="mx-auto -mt-[86px] mb-5 w-[72px] h-[72px] rounded-full flex items-center justify-center border-4 shadow-xl"
                style={{
                  backgroundColor: "#d4a348",
                  borderColor: "var(--bg-color)",
                  color: "#120e0a",
                  boxShadow: "0 0 28px -2px rgba(212, 163, 72, 0.6)",
                }}
              >
                <Headphones className="w-8 h-8" />
              </div>
              <h3
                className="text-sm font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: "var(--accent-color)" }}
              >
                PHONE (SUPPORT)
              </h3>
              <div className="flex flex-col items-center gap-1.5 text-sm">
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="inline-flex items-center gap-1.5 font-semibold hover:underline tabular-nums"
                  style={{ color: "var(--text-color)" }}
                >
                  <Phone
                    className="w-3.5 h-3.5"
                    style={{ color: "var(--accent-color)" }}
                  />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hii`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm hover:underline tabular-nums"
                  style={{ color: "var(--text-muted)" }}
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  WhatsApp: {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            {/* Column 3: OUR STUDIO LOCATION */}
            <div className="relative pt-8 md:pt-0">
              <div
                className="mx-auto -mt-[86px] mb-5 w-[72px] h-[72px] rounded-full flex items-center justify-center border-4 shadow-xl"
                style={{
                  backgroundColor: "#d4a348",
                  borderColor: "var(--bg-color)",
                  color: "#120e0a",
                  boxShadow: "0 0 28px -2px rgba(212, 163, 72, 0.6)",
                }}
              >
                <MapPin className="w-8 h-8" />
              </div>
              <h3
                className="text-sm font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: "var(--accent-color)" }}
              >
                OUR STUDIO LOCATION
              </h3>
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--text-color)" }}
              >
                Vision Studio / Mismaul Photography
              </p>
              <p
                className="text-xs sm:text-sm mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                Available for Destination &amp; Local Shoots Across India
              </p>
            </div>
          </div>
        </div>
        {/* ==================== END: 3-COLUMN OVERLAPPING INFO CARD STRIP ==================== */}
      </div>
    </section>
  );
};
/* ==================== END: CONTACT US SECTION COMPONENT ==================== */
