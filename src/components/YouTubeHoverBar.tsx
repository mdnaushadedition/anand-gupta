/* ==================== START: REUSABLE YOUTUBE CHANNEL HOVER PREVIEW BAR ==================== */
import React from "react";
import { ExternalLink, Play } from "lucide-react";
import { YOUTUBE_CHANNEL_URL } from "../data/media";

interface YouTubeHoverBarProps {
  description: string;
}

export const YouTubeHoverBar: React.FC<YouTubeHoverBarProps> = ({
  description,
}) => {
  return (
    <div className="relative group mt-4">
      {/* Interactive Floating Hover Preview Card for "Anand Edition" */}
      <div
        role="tooltip"
        className="pointer-events-none opacity-0 translate-y-3 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100 transition-all duration-300 ease-out absolute bottom-full left-0 mb-3 w-full max-w-sm rounded-2xl border p-4 z-30 shadow-2xl"
        style={{
          backgroundColor: "var(--surface-elevated)",
          borderColor: "var(--glass-border)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-600 text-white shrink-0 shadow-md">
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </span>
          <div>
            <p
              className="text-sm font-bold leading-tight"
              style={{ color: "var(--text-color)" }}
            >
              Anand Edition
            </p>
            <p
              className="text-xs font-medium"
              style={{ color: "var(--accent-color)" }}
            >
              Official YouTube Channel
            </p>
          </div>
        </div>
        <p
          className="text-xs leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {description}
        </p>
      </div>

      {/* Main YouTube Channel Link Button/Bar */}
      <a
        href={YOUTUBE_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-3 w-full rounded-2xl border px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a348]"
        style={{
          backgroundColor: "var(--surface-color)",
          borderColor: "var(--glass-border)",
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex items-center justify-center w-9 h-7 rounded-lg bg-gradient-to-br from-red-600 to-[#b91c1c] border border-[#d4a348]/40 text-white shrink-0">
            <Play className="w-4 h-4 fill-white ml-0.5" />
          </span>
          <div className="min-w-0">
            <p
              className="text-sm font-semibold truncate"
              style={{ color: "var(--text-color)" }}
            >
              Watch on YouTube — Anand Edition
            </p>
            <p
              className="text-xs truncate"
              style={{ color: "var(--text-muted)" }}
            >
              Hover for channel preview · Subscribe for 4K films
            </p>
          </div>
        </div>
        <ExternalLink
          className="w-4 h-4 shrink-0"
          style={{ color: "var(--accent-color)" }}
        />
      </a>
    </div>
  );
};
/* ==================== END: REUSABLE YOUTUBE CHANNEL HOVER PREVIEW BAR ==================== */
