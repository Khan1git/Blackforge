"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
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
    <section className="relative overflow-hidden border-b border-line">
      {/* Soft field — no stock art */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_50%),radial-gradient(90%_70%_at_100%_20%,color-mix(in_srgb,var(--surface-strong)_80%,transparent),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--line)_70%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--line)_70%,transparent)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />

      <div className="shell relative">
        <div className="grid min-h-[min(88svh,860px)] items-end gap-12 pb-12 pt-28 md:pb-16 md:pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-20">
          <div className="lg:col-span-8">
            <motion.p
              className="font-display text-[clamp(1.35rem,2.8vw,2rem)] font-semibold tracking-[-0.045em] text-ink"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              {site.name}
            </motion.p>

            <motion.h1
              className="mt-6 max-w-[11ch] font-display text-[clamp(3.2rem,9.5vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.06em] text-ink"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease }}
            >
              Build what
              <span className="text-accent"> lasts.</span>
            </motion.h1>

            <motion.p
              className="mt-8 max-w-[34ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-muted"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease }}
            >
              Web, security, and automation for products that have to work in
              production — not just look finished in a deck.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease }}
            >
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/projects" variant="outline">
                View selected work
              </ButtonLink>
            </motion.div>
          </div>

          {/* Right column — modern index stack, not a card photo */}
          <motion.aside
            className="flex flex-col justify-end lg:col-span-4 lg:pb-2"
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease }}
          >
            <div className="relative border-l border-accent pl-6 md:pl-8">
              <p className="label text-muted">Focus</p>
              <ul className="mt-5 space-y-5">
                {[
                  ["01", "Product systems"],
                  ["02", "Security that ships"],
                  ["03", "AI that operators trust"],
                ].map(([n, label], i) => (
                  <motion.li
                    key={n}
                    className="flex items-baseline gap-4"
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.22 + i * 0.06, ease }}
                  >
                    <span className="font-mono text-xs text-accent">{n}</span>
                    <span className="font-display text-xl font-semibold tracking-[-0.04em] text-ink md:text-2xl">
                      {label}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                aria-hidden
                className="mt-10 h-1 w-16 origin-left bg-accent"
                initial={reduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.4, ease }}
              />
            </div>
          </motion.aside>
        </div>

        {/* Giant watermark brand — eye candy without stock */}
        <motion.p
          aria-hidden
          className="pointer-events-none absolute bottom-[-0.12em] left-0 select-none font-display text-[clamp(5rem,18vw,14rem)] font-bold leading-none tracking-[-0.07em] text-ink/[0.045] md:text-ink/[0.055]"
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
        >
          FORGE
        </motion.p>
      </div>

      <div className="shell relative z-10">
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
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
                className="group flex min-h-[10rem] flex-col justify-between bg-bg p-6 transition-colors hover:bg-surface md:p-7"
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
