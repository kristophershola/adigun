import type { Metadata } from "next";
import { AWARDS, CLIENT_LOGOS, STATS } from "@/data/projects";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Adigun - Premium Agency & Portfolio",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-white">
      {/* 1. Header */}
      <section className="site-container px-6 pt-[180px] pb-8 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-[200px] min-[1200px]:pb-12 border-b border-black/10">
        <Reveal className="flex flex-col gap-6">
          <h1 className="type-h1 text-left">ABOUT</h1>
          <p className="type-meta uppercase max-w-[460px]">
            A PERSONAL OVERVIEW OF EXPERIENCE
            <br />
            THAT REFLECTS THOUGHTFUL DESIGN,
            <br />
            CREATIVE THINKING, &amp; ATTENTION TO DETAIL.
          </p>
        </Reveal>
      </section>

      {/* 2. About Me Split */}
      <section className="site-container px-6 py-14 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-24 border-b border-black/10">
        <div className="flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
          <Reveal className="min-[810px]:w-[280px] shrink-0">
            <span className="type-body text-black/50">About Me</span>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-10 max-w-[820px] flex-1">
            <h3 className="type-h3 leading-[1.15em]">
              Adigun is a multidisciplinary designer focused on creating work that is both clear and considered. His practice blends art direction, graphic design, and digital design, with an emphasis on thoughtful and solid execution, attention to detail, beautiful designs.
            </h3>
            <h3 className="type-h3 leading-[1.15em] text-black/80">
              His approach is rooted in simplicity and purpose—shaping ideas into refined outcomes that communicate effectively and stand the test of time. Purposeful design only.
            </h3>
          </Reveal>
        </div>
      </section>

      {/* 3. Clients Marquee */}
      <section className="site-container px-6 py-14 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-20 border-b border-black/10">
        <Reveal className="flex items-center justify-between mb-12">
          <span className="type-body text-black/50">Clients</span>
          <span className="type-meta uppercase">[ 100+ BRAND ]</span>
        </Reveal>

        <div className="relative w-full overflow-hidden py-4">
          <div className="animate-marquee flex items-center gap-12 min-[1200px]:gap-20">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map(
              (logo, i) => (
                <div
                  key={`${logo.alt}-${i}`}
                  className="flex h-[68px] w-[140px] shrink-0 items-center justify-center rounded-[10px] bg-white px-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="max-h-[42px] w-auto max-w-[110px] object-contain opacity-80"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 4. Process Section */}
      <section className="site-container px-6 py-14 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-24 border-b border-black/10">
        <Reveal className="flex flex-col gap-10">
          <span className="type-body text-black/50">Process</span>
          <h2 className="type-h2 leading-[1.08em] max-w-[1260px]">
            <span className="hidden min-[810px]:inline-block w-[120px] min-[1200px]:w-[160px]" />
            Design is iterative: I understand the problem, explore ideas, and refine solutions through feedback and testing.
          </h2>
        </Reveal>

        {/* Bottom-left rabbit + Bottom-right blurry portrait */}
        <div className="mt-16 min-[1200px]:mt-24 flex flex-col gap-10 min-[810px]:flex-row min-[810px]:items-end min-[810px]:justify-between">
          <Reveal className="w-[163px] h-[165px] shrink-0 overflow-hidden rounded-[12px] bg-[#f0f0f0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cwgWBOFwRUCANOJ8dgHWDyXdByk.png"
              alt="rabbit on red background"
              className="w-full h-full object-cover"
            />
          </Reveal>

          <Reveal
            delay={0.1}
            className="w-full min-[810px]:w-[520px] min-[1200px]:w-[634px] h-[300px] min-[1200px]:h-[393px] overflow-hidden rounded-[12px] bg-[#f0f0f0]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/QNzV3a9hULKlGcNhw2HnSBBS8S4.png"
              alt="blurry portrait"
              className="w-full h-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* 5. Awards Section */}
      <section className="site-container px-6 py-14 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-24 border-b border-black/10">
        <div className="flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
          <Reveal className="min-[810px]:w-[280px] shrink-0">
            <span className="type-body text-black/50">Awards</span>
          </Reveal>

          <div className="flex flex-col flex-1 max-w-[820px] divide-y divide-black/10">
            {AWARDS.map((award, idx) => (
              <Reveal key={award} delay={idx * 0.06} className="py-6 first:pt-0">
                <h3 className="type-h3">{award}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Animated Stats */}
      <section className="site-container px-6 py-16 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-24">
        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-12 min-[1200px]:gap-16">
          {STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.07}
              className="flex flex-col gap-4 border-t border-black/10 pt-8"
            >
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
              <p className="type-brand">{stat.label}</p>
              <p className="type-meta leading-[1.4em] max-w-[420px]">
                {stat.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer showHeadlineCta />
    </div>
  );
}
