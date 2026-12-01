"use client";

import { personalInfo } from "@/data/portfolio";

export default function HeroHeading() {
  return (
    <div className="z-10">
      {/* Tag */}
      <div className="hero-tag section-label mb-6">
        ✦   Available for work
      </div>

      {/* Static small label */}
      <p
        className="text-muted-foreground font-medium tracking-wide mb-1"
        style={{ fontSize: "clamp(0.9rem, 1.8vw, 1.4rem)" }}
      >
        Hi, aku seorang
      </p>

      {/* Role */}
      <h1
        className="font-bold tracking-tighter text-foreground mb-6"
        style={{
          fontSize: "clamp(2.5rem, 7vw, 6.5rem)",
          lineHeight: 1.15,
          paddingBottom: "0.1em",
        }}
      >
        <span className="text-gradient inline-block">Web Developer</span>
      </h1>

      {/* Tagline */}
      <p className="hero-sub text-base md:text-lg text-muted-foreground max-w-md leading-relaxed">
        {personalInfo.tagline}
      </p>
    </div>
  );
}
