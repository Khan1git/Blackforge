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
    <section className="relative border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_48%)]"
      />

      <div className="shell relative">
        <div className="flex items-center justify-between gap-4 border-b border-line py-5">
          <span className="label text-muted">Independent IT & digital practice</span>
          <span className="label hidden text-muted md:block">Working worldwide</span>
          <span className="label text-muted">Est. {site.founded}</span>
        </div>

        <div className="grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="lg:col-span-8">
            <motion.p
              className="label text-accent"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease }}
            >
              Selected engagements only
            </motion.p>

            <motion.h1
              className="mt-6 font-display text-[clamp(2.8rem,6.5vw,5.6rem)] font-bold leading-[0.92] tracking-[-0.055em] text-ink"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.04, ease }}
            >
              BlackForge builds systems that hold under pressure.
            </motion.h1>

            <motion.p
              className="body-lg mt-8 max-w-[40ch] text-muted"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease }}
            >
              Web, security, automation, and support from one senior team.
              No account managers. No delivery theatre. Work that lasts past
              launch.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease }}
            >
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/projects" variant="outline">
                View selected work
              </ButtonLink>
            </motion.div>
          </div>

          <motion.aside
            className="flex flex-col justify-between border border-line bg-surface p-6 md:p-8 lg:col-span-4"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease }}
          >
            <div>
              <p className="label text-muted">Practice</p>
              <p className="mt-4 font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-ink">
                Two seniors.
                <span className="mt-2 block text-accent">Nine disciplines.</span>
              </p>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Direct access to the people doing the work. Scoped clearly.
                Delivered carefully.
              </p>
            </div>
            <div className="mt-10 border-t border-line pt-5">
              <p className="label text-muted">Response</p>
              <p className="mt-2 text-sm text-ink">
                Within {site.responseTime}
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-block text-sm text-muted transition hover:text-accent"
              >
                {site.email}
              </a>
            </div>
          </motion.aside>
        </div>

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
                className="group flex min-h-[11rem] flex-col justify-between bg-bg p-6 transition-colors hover:bg-surface md:p-7"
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
