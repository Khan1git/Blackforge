"use client";

import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  AnimatePresence,
} from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const verbs = ["Build", "Secure", "Automate", "Ship"];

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

function SignalField({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.55]"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bf-signal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
          <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--foreground)" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Orbit rings */}
      <g fill="none" stroke="url(#bf-signal)" strokeWidth="1.2">
        <ellipse cx="920" cy="320" rx="220" ry="220" opacity="0.55">
          {!reduceMotion ? (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 920 320"
              to="360 920 320"
              dur="48s"
              repeatCount="indefinite"
            />
          ) : null}
        </ellipse>
        <ellipse cx="920" cy="320" rx="160" ry="160" opacity="0.4">
          {!reduceMotion ? (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="360 920 320"
              to="0 920 320"
              dur="32s"
              repeatCount="indefinite"
            />
          ) : null}
        </ellipse>
        <ellipse cx="920" cy="320" rx="100" ry="100" opacity="0.7" />
      </g>

      {/* Node constellation */}
      <g stroke="var(--accent)" strokeWidth="1" fill="var(--accent)">
        <path
          d="M180 140 L340 210 L290 360 L470 300 L620 180 L780 240"
          fill="none"
          opacity="0.35"
          strokeDasharray="6 10"
        >
          {!reduceMotion ? (
            <animate
              attributeName="stroke-dashoffset"
              values="0;64"
              dur="6s"
              repeatCount="indefinite"
            />
          ) : null}
        </path>
        {[
          [180, 140],
          [340, 210],
          [290, 360],
          [470, 300],
          [620, 180],
          [780, 240],
          [920, 320],
        ].map(([x, y], i) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={i === 6 ? 5 : 3.2} opacity="0.85">
            {!reduceMotion ? (
              <animate
                attributeName="r"
                values={i === 6 ? "5;7;5" : "2.6;4;2.6"}
                dur={`${2.4 + i * 0.25}s`}
                repeatCount="indefinite"
              />
            ) : null}
          </circle>
        ))}
      </g>

      {/* Scan sweep */}
      {!reduceMotion ? (
        <rect x="0" y="0" width="1200" height="2" fill="var(--accent)" opacity="0.35">
          <animate attributeName="y" values="40;640;40" dur="9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.4;0" dur="9s" repeatCount="indefinite" />
        </rect>
      ) : null}
    </svg>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [verbIndex, setVerbIndex] = useState(0);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const x = useSpring(rawX, { stiffness: 80, damping: 20 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${x}% ${y}%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 58%)`;

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setVerbIndex((current) => (current + 1) % verbs.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width) * 100);
    rawY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      className="relative overflow-hidden border-b border-line"
      onPointerMove={onPointerMove}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />
      <SignalField reduceMotion={reduceMotion} />

      <div className="shell relative z-10">
        <div className="grid items-center gap-10 pb-10 pt-7 md:gap-12 md:pb-14 md:pt-9 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.p
              className="font-display text-[clamp(1.2rem,2.2vw,1.7rem)] font-semibold tracking-[-0.04em] text-ink"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease }}
            >
              {site.name}
            </motion.p>

            <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-2">
              <span className="sr-only">
                Build, Secure, Automate, Ship — systems that stay online
              </span>
              <div
                aria-hidden
                className="relative h-[1.05em] min-w-[7.5ch] overflow-hidden font-display text-[clamp(3rem,8.5vw,6.6rem)] font-bold leading-none tracking-[-0.06em] text-accent"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={verbs[verbIndex]}
                    className="absolute inset-0"
                    initial={reduceMotion ? false : { y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-110%", opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                  >
                    {verbs[verbIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <motion.h1
                aria-hidden
                className="font-display text-[clamp(3rem,8.5vw,6.6rem)] font-bold leading-none tracking-[-0.06em] text-ink"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease }}
              >
                systems
              </motion.h1>
            </div>

            <motion.p
              className="mt-5 max-w-[36ch] text-[clamp(1.02rem,1.35vw,1.18rem)] leading-relaxed text-muted"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
            >
              that stay online. Web products, security, and AI operators can
              actually run — from one practice.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease }}
            >
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/projects" variant="outline">
                View selected work
              </ButtonLink>
            </motion.div>

            <motion.div
              className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Live stack
              </span>
              <span>Belti · FloCafe · Newsrooms</span>
              <span>Worldwide</span>
            </motion.div>
          </div>

          {/* Live product frame — real UI, not stock */}
          <motion.div
            className="relative lg:col-span-5"
            initial={reduceMotion ? false : { opacity: 0, x: 28, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
          >
            <div className="relative">
              <motion.div
                aria-hidden
                className="absolute -inset-3 rounded-[1.25rem] border border-accent/30"
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: [0.35, 0.7, 0.35], scale: [1, 1.01, 1] }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="overflow-hidden rounded-[1rem] border border-line bg-surface shadow-[0_24px_80px_-32px_color-mix(in_srgb,var(--ink)_45%,transparent)]">
                <div className="flex items-center gap-2 border-b border-line bg-bg px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-accent/80" />
                  <span className="h-2 w-2 rounded-full bg-line" />
                  <span className="h-2 w-2 rounded-full bg-line" />
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    biltydesk · live ui
                  </span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/belti-ai/cover.svg"
                  alt="BiltyDesk product interface"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <motion.div
                className="absolute -bottom-4 left-4 right-4 flex items-center justify-between gap-3 border border-line bg-bg/95 px-4 py-3 backdrop-blur-md md:-bottom-5"
                initial={reduceMotion ? false : { y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35, ease }}
              >
                <div>
                  <p className="label text-accent">Signal</p>
                  <p className="mt-1 text-sm text-ink">Ask → Approve → Arrivals</p>
                </div>
                <Link
                  href="/projects/belti-ai"
                  className="label inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
                >
                  Case
                  <ArrowIcon className="h-3 w-3" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="shell relative z-10 mt-6 md:mt-10">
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
                className="group flex min-h-[9.5rem] flex-col justify-between bg-bg p-5 transition-colors hover:bg-surface md:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="label text-accent">{pillar.index}</span>
                  <ArrowIcon className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink md:text-3xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-muted">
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
