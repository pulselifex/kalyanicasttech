import { ArrowRight, Award, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";

export function HomeIntegratedHero() {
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
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* ========================================================== */}
          {/* LEFT AUTHORITY COLUMN (7 Cols on LG)                      */}
          {/* ========================================================== */}
          <div className="lg:col-span-6 xl:col-span-7">
            {/* Supporting Brand Line */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>Built for what India moves.</span>
            </div>

            {/* Strategic Transformation Headline */}
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
              Engineering India&apos;s Industrial Freight:{" "}
              <span className="text-[#5b8def]">
                From Foundry Heritage to Integrated Multimodal Logistics
              </span>
            </h1>

            {/* Factual Narrative Statement */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Kalyani Cast Tech Limited designs and manufactures specialised freight containers and railway castings at Rewari Works (Haryana), expanding into rail-linked multimodal terminal infrastructure at the Integrated Shivlakha Project (Kachchh, Gujarat).
            </p>

            {/* 2 Clear Primary Navigation Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg bg-[#1b4b96] px-7 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#143a75] hover:shadow-xl hover:-translate-y-0.5"
              >
                <SiteLink to="/manufacturing">
                  Explore Manufacturing <ArrowRight className="ml-2 h-4 w-4" />
                </SiteLink>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg border border-white/30 bg-white/10 px-7 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#07162c]"
              >
                <SiteLink to="/shivlakha-rail-logistics">
                  Discover Shivlakha
                </SiteLink>
              </Button>
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT COLUMN: CLEAN LARGE-FORMAT VISUAL SHOWCASE           */}
          {/* ========================================================== */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/5 shadow-2xl backdrop-blur-md">
              {/* Large-format framing aspect-[16/10] */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <img
                  src="/assets/containers/Salt  n multipurpose Containers.png"
                  alt="Kalyani Cast Tech specialized freight containers in assembly yard"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07162c]/90 via-[#07162c]/20 to-transparent pointer-events-none" />

                {/* Floating Engineering Badge 1 (Top-Left) */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-emerald-400/40 bg-[#07162c]/85 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-md shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Engineered Container Solutions</span>
                </div>

                {/* Floating Engineering Badge 2 (Top-Right) */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-2 rounded-full border border-amber-400/40 bg-[#07162c]/85 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-md shadow-lg">
                  <Award className="h-3.5 w-3.5 text-amber-400" />
                  <span>Up to 80T Gross Rating</span>
                </div>

                {/* Subtle Industrial Caption Bar */}
                <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-[#07162c]/90 px-5 py-3 backdrop-blur-md flex items-center justify-between text-xs font-mono text-white/80">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">Specialized Freight Containers</span>
                    <span className="text-white/40">·</span>
                    <span className="text-white/70">Rewari Works (Haryana)</span>
                  </div>
                  <span className="text-emerald-400 font-semibold text-xs">ISO 1496 Series-1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
