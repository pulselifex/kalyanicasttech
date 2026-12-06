import { lazy, useEffect, useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { HomeHeroCarousel } from "./HomeHeroCarousel";
import { Client3DBoundary, lazyClient3D } from "@/components/three/Client3DBoundary";

const LazyHero3DStage = lazyClient3D(() => import("@/components/three/Hero3DStage"));

/**
 * KEGS Shivlakha corporate introduction film — self-hosted on Netlify in
 * /public/assets/videos. Click-to-play with preload="none" and a poster frame,
 * so the 720p file only downloads when the user presses play (reduced-motion safe).
 */
const CORPORATE_FILM_SRC = "/assets/videos/kegs-shivlakha-corp-intro.mp4";
const CORPORATE_FILM_POSTER = "/assets/videos/kegs-shivlakha-corp-intro-poster.jpg";

export function HomeIntegratedHero() {
  const [filmOpen, setFilmOpen] = useState(false);

  // Close the film modal on Escape for keyboard users.
  useEffect(() => {
    if (!filmOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFilmOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filmOpen]);
  return (
    <section className="relative overflow-hidden bg-[#07162c] text-white">
      {/* Background Subtle Gradient & Grid Pattern */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 40%, rgba(27,75,150,0.35) 0%, rgba(7,22,44,0.95) 70%, #050e1d 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* ========================================================== */}
          {/* LEFT SUPPORTING AUTHORITY COLUMN (5 Cols on LG / XL)       */}
          {/* ========================================================== */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center">
            {/* Supporting Brand Line */}
            <div className="inline-flex self-start items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>Built for what India moves.</span>
            </div>

            {/* Approved Executive Headline */}
            <h1 className="mt-3.5 font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-[2.65rem]">
              Engineering Solutions for Freight and Industry
            </h1>

            {/* Approved Supporting Paragraph */}
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Kalyani Cast Tech manufactures freight containers and precision castings, while developing rail-linked logistics infrastructure at Shivlakha, Gujarat.
            </p>

            {/* 2 Clear Primary Navigation Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button
                asChild
                size="lg"
                className="h-11 rounded-lg bg-[#1b4b96] px-6 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#143a75] hover:shadow-xl hover:-translate-y-0.5"
              >
                <SiteLink to="/manufacturing">
                  Explore Manufacturing <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-11 rounded-lg border border-white/30 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#07162c]"
              >
                <SiteLink to="/shivlakha-rail-logistics">
                  Discover Shivlakha
                </SiteLink>
              </Button>
            </div>

            {/* Corporate Film — click-to-play (deferred, no autoplay) */}
            <button
              type="button"
              onClick={() => setFilmOpen(true)}
              aria-label="Watch the Shivlakha corporate introduction film"
              data-testid="hero-corporate-film-trigger"
              className="group mt-6 inline-flex w-fit items-center gap-3 rounded-full border border-blue-400/30 bg-blue-500/10 py-2 pl-2 pr-4 text-left text-sm font-semibold text-blue-100 transition-colors hover:border-blue-300/60 hover:bg-blue-500/20"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/90 text-white transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>
                Watch the Shivlakha film
                <span className="block text-xs font-normal text-blue-300/90">
                  Corporate introduction · 2:36
                </span>
              </span>
            </button>
          </div>

          {/* ========================================================== */}
          {/* RIGHT COLUMN: 3D HERO STAGE / 2D FALLBACK CAROUSEL (7 Cols)*/}
          {/* ========================================================== */}
          <div className="lg:col-span-7 xl:col-span-7">
            <Client3DBoundary
              label="Interactive 3D Freight Container & Electrified Rail Stage"
              testId="hero-3d-boundary"
              scene3D={<LazyHero3DStage preset="orbit" />}
              fallback={<HomeHeroCarousel />}
            />
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* CORPORATE FILM MODAL — the <video> mounts only when opened,  */}
      {/* so the ~37 MB 720p file is never fetched until the user asks */}
      {/* ============================================================ */}
      {filmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050e1d]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Shivlakha corporate introduction film"
          data-testid="hero-corporate-film-modal"
          onClick={() => setFilmOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFilmOpen(false)}
              aria-label="Close film"
              className="absolute -top-10 right-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#07162c]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <video
              controls
              preload="none"
              playsInline
              poster={CORPORATE_FILM_POSTER}
              className="aspect-video w-full rounded-lg bg-black shadow-2xl"
            >
              <source src={CORPORATE_FILM_SRC} type="video/mp4" />
              <track kind="captions" />
              Your browser does not support embedded video playback.
            </video>
            <p className="mt-3 text-center text-xs text-white/70">
              KEGS Shivlakha corporate introduction · inaugurated 15 September 2026 by the Ministry of Railways.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
