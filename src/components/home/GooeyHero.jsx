import React from "react"
import { useScreenSize } from "../../hooks/use-screen-size"
import { PixelTrail } from "../ui/PixelTrail"
import { GooeyFilter } from "../ui/GooeyFilter"

export default function GooeyHero() {
  const screenSize = useScreenSize()

  return (
    <div className="relative w-full h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden bg-black">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&auto=format&fit=crop&q=80"
        alt="hero background"
        className="w-full h-full object-cover absolute inset-0 opacity-60 pointer-events-none select-none"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 pointer-events-none" />

      {/* Gooey SVG filter definition */}
      <GooeyFilter id="gooey-filter-pixel-trail" strength={5} />

      {/* Pixel Trail layer */}
      <div
        className="absolute inset-0 z-10"
        style={{ filter: "url(#gooey-filter-pixel-trail)" }}
      >
        <PixelTrail
          pixelSize={screenSize.lessThan("md") ? 24 : 32}
          fadeDuration={0}
          delay={500}
          pixelClassName="bg-white/90"
        />
      </div>

      {/* Hero Text Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 pointer-events-none select-none">
        {/* Eyebrow label */}
        <span className="text-xs uppercase tracking-[0.4em] text-white/50 mb-6 font-light">
          Premium Digital Agency
        </span>

        {/* Main headline */}
        <h1
          className="text-[13vw] sm:text-[10vw] md:text-[8vw] font-black text-white uppercase leading-[0.9] tracking-tight mb-6"
          style={{
            textShadow: "0 0 80px rgba(255,255,255,0.15)",
          }}
        >
          WE ARE
          <br />
          <span className="italic text-transparent"
            style={{
              WebkitTextStroke: "2px rgba(255,255,255,0.85)",
            }}
          >
            CODE CLOVER
          </span>
        </h1>

        {/* Divider line */}
        <div className="w-16 h-[2px] rounded-full bg-white/40 mb-6" />

        {/* Subtitle */}
        <p className="text-white/60 text-sm sm:text-base md:text-lg font-light tracking-[0.15em] uppercase max-w-md">
          Immersive Web · High-End Design · Frontend Engineering
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-40 pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.4em] text-white">Scroll</span>
        <svg width="2" height="40" viewBox="0 0 2 40" fill="none">
          <defs>
            <linearGradient id="scroll-line-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="1" y1="0" x2="1" y2="40" stroke="url(#scroll-line-gradient)" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  )
}
