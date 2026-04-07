import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  void React;

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-dark px-6 text-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(8,145,178,0.08),transparent_45%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(2,6,23,0.55),rgba(4,19,48,0.9))]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center pt-24 pb-16">
        <span className="mb-8 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
          Ocean Conservation Blog
        </span>

        <h1 className="max-w-4xl font-['Merriweather'] text-5xl font-black leading-[1.1] text-white sm:text-6xl md:text-7xl lg:text-[88px]">
          Discover the Secrets of
          <br />
          the <span className="text-cyan-400">Deep</span>
        </h1>

        <p className="mt-8 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
          Exploring the mysteries of marine life, from the coral reefs to the
          abyssal plains.
          <br className="hidden sm:block" />
          Join us in protecting our blue planet.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <button className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-4 text-base font-semibold text-white shadow-[0_10px_30px_rgba(6,182,212,0.28)] transition hover:bg-cyan-400">
            Start Reading
            <ArrowRight size={18} />
          </button>

          <button className="rounded-full border border-white/15 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/15">
            Latest Issue
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
