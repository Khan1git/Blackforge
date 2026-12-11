"use client";

import { useState } from "react";
import type { ProjectStoryReel } from "@/lib/types";
import { cn } from "@/lib/utils";

type AiStoryReelProps = {
  reels: ProjectStoryReel[];
  client: string;
};

/** Video-style frame for looping SVG demos clients can understand at a glance. */
export function AiStoryReel({ reels, client }: AiStoryReelProps) {
  const [active, setActive] = useState(0);
  if (reels.length === 0) return null;

  const current = reels[active] ?? reels[0];

  return (
    <section
      aria-label={`${client} AI story demos`}
      className="border-b border-line bg-bg"
    >
      <div className="shell py-10 md:py-14">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="label text-accent">Watch the loop</p>
            <h2 className="title-lg mt-3 max-w-[22ch]">
              How the AI chats — and actually does the work.
            </h2>
            <p className="body-sm mt-3 max-w-prose text-muted">
              Short SVG demos. No voiceover needed. Clients see ask → plan →
              confirm → done.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {reels.map((reel, index) => (
              <button
                key={reel.src}
                type="button"
                onClick={() => setActive(index)}
                className={cn(
                  "label border px-3 py-2 transition-colors",
                  index === active
                    ? "border-accent bg-accent text-accent-contrast"
                    : "border-line bg-surface text-muted hover:text-ink",
                )}
              >
                {String(index + 1).padStart(2, "0")} / {reel.title}
              </button>
            ))}
          </div>
        </div>

        <figure className="mt-8 overflow-hidden border border-line bg-[#0b1220]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="label ml-3 text-white/50">
              {current.title} · autoplay loop
            </span>
          </div>
          <div className="relative aspect-[960/620] w-full bg-[#0b1220]">
            {/* object keeps SMIL animations alive (img often freezes them) */}
            <object
              key={current.src}
              data={current.src}
              type="image/svg+xml"
              aria-label={current.caption}
              className="absolute inset-0 h-full w-full"
            >
              <img src={current.src} alt={current.caption} className="h-full w-full object-contain" />
            </object>
          </div>
          <figcaption className="border-t border-white/10 px-4 py-4 text-sm text-white/70">
            {current.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
