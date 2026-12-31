import React from "react";
import Image from "next/image";
import type { WorkItem } from "@/data/content";

const PROJECT_IMAGES: Record<
  WorkItem["previewTheme"],
  { src: string; alt: string; objectPosition?: string }
> = {
  sentiment: { src: "/projects/sentiment.png", alt: "AI Resume Analyzer" },
  gitsum: { src: "/projects/gitsum.png", alt: "PasteVault" },
  robotics: { src: "/projects/robotics.png", alt: "Currency Converter" },
  speech: { src: "/projects/speech.png", alt: "AI Virtual Mouse" },
};

export function ProjectArtwork({
  theme,
  colorMode,
  variant = "card",
}: {
  theme: WorkItem["previewTheme"];
  colorMode: boolean;
  variant?: "thumbnail" | "hover" | "card";
}) {
  const asset = PROJECT_IMAGES[theme];
  const isThumb = variant === "thumbnail";
  const isHover = variant === "hover";

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#0a0a0c] ${
        colorMode ? "grayscale-0 opacity-100" : "grayscale opacity-80"
      }`}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        quality={65}
        sizes={isThumb ? "56px" : isHover ? "216px" : "(max-width: 640px) 320px, 380px"}
        className={`${"object-cover"} transition-transform duration-500 ${
          asset.objectPosition ?? "object-center"
        }`}
      />
      {/* Subtle inner rim for crisp edge separation inside circular & card frames */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isHover
            ? "shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]"
            : isThumb
              ? "shadow-[inset_0_0_12px_rgba(0,0,0,0.35)]"
              : "bg-gradient-to-t from-black/45 via-transparent to-black/10"
        }`}
      />
    </div>
  );
}
