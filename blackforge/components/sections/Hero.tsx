"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

const ForgeScene = dynamic(
  () =>
    import("@/components/home/ForgeScene").then((module) => module.ForgeScene),
  { ssr: false },
);

const ease = [0.22, 1, 0.36, 1] as const;

const capabilities = [
  {
    index: "01",
    title: "Build",
    description: "Websites, products, and mobile apps",
    href: "/services#web-development",
  },
  {
    index: "02",
    title: "Secure",
    description: "Penetration testing and hardening",
    href: "/services#cybersecurity",
  },
  {
    index: "03",
    title: "Automate",
    description: "AI agents with human control",
    href: "/services#ai-automation",
  },
  {
    index: "04",
    title: "Support",
    description: "Hardware, networks, and IT",
    href: "/services#hardware-it",
  },
];

const marqueeItems = [
  "Innovate",
  "Build",
  "Secure",
  "Automate",
  "Support",
  "Worldwide",
];

function HeadlineLine({
  children,
  delay,
  reduceMotion,
}: {
  children: React.ReactNode;
  delay: number;
  reduceMotion: boolean | null;
}) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className="block"
        initial={reduceMotion ? false : { y: "112%", rotate: 2 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.85, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.18]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.08]);
  const railY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 36]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-hero-heading"
      className="grain relative flex min-h-[calc(100svh-5.25rem)] flex-col overflow-hidden border-b border-line"
    >
      <div aria-hidden className="signal-grid pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-55 sm:opacity-75 lg:opacity-100"
        style={{ scale: sceneScale }}
      >
        <ForgeScene />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-bg/95 via-bg/80 to-bg/25 lg:from-bg lg:via-bg/42 lg:to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-bg via-bg/72 to-transparent"
      />

      <div
        aria-hidden
        className="label absolute right-7 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 text-muted xl:block"
      >
        Est. {site.founded} — Working worldwide
      </div>

      <motion.div
        className="shell relative z-10 flex flex-1 items-center py-14 md:py-16 lg:py-20"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-3xl">
          <motion.div
            className="flex flex-wrap items-center gap-x-3 gap-y-2"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="agent-pulse absolute inline-flex h-full w-full rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <p className="label text-ink">
              {site.name} <span className="text-muted">/ {site.tagline}</span>
            </p>
            <span aria-hidden className="hidden h-px w-12 bg-accent sm:block" />
            <p className="label text-muted">Independent agency · Worldwide</p>
          </motion.div>

          <h1
            id="home-hero-heading"
            className="mt-8 font-display text-[clamp(3rem,8vw,6.7rem)] font-bold leading-[0.88] tracking-[-0.065em] text-ink"
          >
            <HeadlineLine delay={0.08} reduceMotion={reduceMotion}>
              We{" "}
              <span className="classic-serif font-medium italic tracking-[-0.045em] text-accent">
                forge
              </span>
            </HeadlineLine>
            <HeadlineLine delay={0.18} reduceMotion={reduceMotion}>
              digital systems
            </HeadlineLine>
            <HeadlineLine delay={0.28} reduceMotion={reduceMotion}>
              that{" "}
              <span className="classic-serif font-medium italic tracking-[-0.045em]">
                endure.
              </span>
            </HeadlineLine>
          </h1>

          <motion.p
            className="mt-8 max-w-[36rem] text-[clamp(1.05rem,1.45vw,1.28rem)] leading-relaxed text-muted"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease }}
          >
            Websites, products, security, and automation — designed with
            classic discipline, built with modern engineering, and supported
            long after launch.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52, ease }}
          >
            <ButtonLink href="/contact" size="lg" className="rounded-full">
              Start a project
            </ButtonLink>
            <ButtonLink
              href="#work"
              variant="outline"
              size="lg"
              className="rounded-full bg-bg/55 backdrop-blur"
            >
              Explore the work
            </ButtonLink>
          </motion.div>

          <motion.p
            className="label mt-7 text-muted"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.66, ease }}
          >
            Reply within {site.responseTime} · Accepting projects worldwide
          </motion.p>
        </div>
      </motion.div>

      <motion.div className="relative z-10" style={{ y: railY }}>
        <div className="shell flex items-center justify-between gap-6 pb-5">
          <p className="label flex items-center gap-3 text-muted">
            <span className="relative block h-9 w-px overflow-hidden bg-line" aria-hidden>
              <motion.span
                className="absolute left-0 top-0 block h-4 w-px bg-accent"
                animate={reduceMotion ? undefined : { y: [-16, 36] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            Scroll to explore
          </p>
          <p className="label hidden text-muted sm:block">
            Build · Secure · Automate · Support
          </p>
        </div>

        <div className="border-y border-line bg-bg/68 backdrop-blur-xl">
          <div className="shell grid grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability.index}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.62 + index * 0.07, ease }}
                className="border-line odd:border-r lg:border-r lg:last:border-r-0"
              >
                <Link
                  href={capability.href}
                  className="group flex h-full min-h-32 flex-col justify-between gap-5 px-4 py-5 transition-colors hover:bg-surface/80 focus-visible:bg-surface/80 sm:px-5 md:min-h-36 md:py-6"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="label text-accent">{capability.index}</span>
                    <ArrowIcon className="text-muted transition-colors group-hover:text-accent" />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold tracking-[-0.04em] text-ink md:text-2xl">
                      {capability.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                      {capability.description}
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div aria-hidden className="marquee bg-inverse py-3 text-inverse-foreground">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div key={group} className="marquee-group">
                {marqueeItems.map((item) => (
                  <span
                    key={`${group}-${item}`}
                    className="flex items-center gap-6 px-6 font-display text-sm font-semibold uppercase tracking-[0.08em]"
                  >
                    {item}
                    <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
