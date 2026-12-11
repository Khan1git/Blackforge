"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { visuals } from "@/data/visuals";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const pillars = [
  {
    index: "01",
    title: "Build",
    summary: "Web products, mobile apps, and the systems behind them.",
    href: "/services#web-development",
  },
  {
    index: "02",
    title: "Secure",
    summary: "Penetration testing, hardening, and practical IT support.",
    href: "/services#cybersecurity",
  },
  {
    index: "03",
    title: "Automate",
    summary: "n8n workflows, agentic systems, and AI calling agents.",
    href: "/services#ai-automation",
  },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative border-b border-line">
      {/* Full-bleed visual plane */}
      <div className="relative isolate min-h-[min(92svh,920px)] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease }}
        >
          <Image
            src={visuals.hero}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Atmosphere — keep brand readable without a card overlay */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(105deg,color-mix(in_srgb,var(--inverse)_88%,transparent)_0%,color-mix(in_srgb,var(--inverse)_72%,transparent)_42%,color-mix(in_srgb,var(--inverse)_35%,transparent)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,color-mix(in_srgb,var(--accent)_28%,transparent),transparent_55%)]"
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-1/4 top-1/3 h-[42vmin] w-[42vmin] rounded-full bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] blur-3xl"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 40, 0], y: [0, -24, 0], opacity: [0.45, 0.7, 0.45] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="shell relative z-10 flex min-h-[min(92svh,920px)] flex-col justify-end pb-14 pt-28 md:pb-20 md:pt-36">
          <motion.p
            className="font-display text-[clamp(1.15rem,2.4vw,1.65rem)] font-semibold tracking-[-0.04em] text-[color-mix(in_srgb,var(--inverse-foreground)_92%,transparent)]"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            {site.name}
          </motion.p>

          <motion.h1
            className="mt-5 max-w-[13ch] font-display text-[clamp(2.75rem,8vw,6.25rem)] font-bold leading-[0.9] tracking-[-0.055em] text-[var(--inverse-foreground)]"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease }}
          >
            Systems that ship and stay up.
          </motion.h1>

          <motion.p
            className="mt-7 max-w-[36ch] text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-[color-mix(in_srgb,var(--inverse-foreground)_78%,transparent)]"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease }}
          >
            Web, security, automation, and support — built for real traffic,
            real operators, and long-lived products.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease }}
          >
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink
              href="/projects"
              variant="outline"
              className="border-[color-mix(in_srgb,var(--inverse-foreground)_35%,transparent)] bg-transparent text-[var(--inverse-foreground)] hover:border-[var(--inverse-foreground)] hover:bg-[color-mix(in_srgb,var(--inverse-foreground)_10%,transparent)]"
            >
              View selected work
            </ButtonLink>
          </motion.div>

          <motion.div
            aria-hidden
            className="mt-12 h-px w-full max-w-md origin-left bg-[color-mix(in_srgb,var(--accent)_85%,transparent)]"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.28, ease }}
          />
        </div>
      </div>

      {/* Capabilities strip — below first viewport */}
      <div className="shell">
        <div className="grid gap-px border-x border-line bg-line md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.45, delay: index * 0.05, ease }}
            >
              <Link
                href={pillar.href}
                className="group flex min-h-[10.5rem] flex-col justify-between bg-bg p-6 transition-colors hover:bg-surface md:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="label text-accent">{pillar.index}</span>
                  <ArrowIcon className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink md:text-3xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-muted">
                    {pillar.summary}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
