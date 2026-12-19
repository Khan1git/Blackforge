"use client";

import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { PointerEvent } from "react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { site, stats } from "@/data/site";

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
    description: "Penetration testing and practical hardening",
    href: "/services#cybersecurity",
  },
  {
    index: "03",
    title: "Automate",
    description: "AI agents and workflows with human control",
    href: "/services#ai-automation",
  },
  {
    index: "04",
    title: "Support",
    description: "Hardware, networks, and day-to-day IT",
    href: "/services#hardware-it",
  },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(50);
  const rawY = useMotionValue(50);
  const x = useSpring(rawX, { stiffness: 80, damping: 20 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${x}% ${y}%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 62%)`;

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width) * 100);
    rawY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden border-b border-line"
      onPointerMove={onPointerMove}
    >
      <div aria-hidden className="signal-grid pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      <div className="shell relative z-10 py-14 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(21rem,0.88fr)] lg:gap-16">
          <div>
            <motion.div
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease }}
            >
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="agent-pulse absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <p className="label text-ink">
                {site.name} <span className="text-muted">/ {site.tagline}</span>
              </p>
              <span aria-hidden className="hidden h-px w-10 bg-line sm:block" />
              <p className="label text-muted">Independent agency · Worldwide</p>
            </motion.div>

            <motion.h1
              id="home-hero-heading"
              className="mt-7 max-w-[11ch] font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.06em] text-ink"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease }}
            >
              Build systems that stay <span className="text-accent">online.</span>
            </motion.h1>

            <motion.p
              className="mt-7 max-w-[38rem] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-muted"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
            >
              We design, build, secure, and automate the websites, products,
              and internal systems businesses run on — then stay around to
              support them.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease }}
            >
              <ButtonLink href="/contact" size="lg">
                Start a project
              </ButtonLink>
              <ButtonLink href="/projects" variant="outline" size="lg">
                Selected work
              </ButtonLink>
            </motion.div>

            <motion.p
              className="label mt-6 text-muted"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24, ease }}
            >
              Reply within {site.responseTime} · Working worldwide since{" "}
              {site.founded}
            </motion.p>
          </div>

          <motion.div
            className="border border-line bg-surface/70 backdrop-blur-sm"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-6">
              <p className="label text-ink">What we handle</p>
              <p className="label flex items-center gap-2 text-muted">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                Accepting projects
              </p>
            </div>

            <ul>
              {capabilities.map((capability) => (
                <li key={capability.index} className="border-b border-line last:border-b-0">
                  <Link
                    href={capability.href}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 px-5 py-5 transition-colors hover:bg-surface-strong/70 focus-visible:bg-surface-strong/70 md:px-6"
                  >
                    <span className="label text-accent">{capability.index}</span>
                    <span>
                      <span className="block font-display text-lg font-semibold tracking-[-0.03em] text-ink">
                        {capability.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {capability.description}
                      </span>
                    </span>
                    <ArrowIcon className="text-muted transition-colors group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="mt-14 border-t border-line pt-6 md:mt-16"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26, ease }}
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="label order-2 mt-2 block text-muted">{stat.label}</dt>
                <dd className="order-1 font-display text-3xl font-semibold tracking-[-0.04em] text-ink md:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
