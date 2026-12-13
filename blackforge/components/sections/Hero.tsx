"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { PointerEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const x = useSpring(rawX, { stiffness: 80, damping: 20 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${x}% ${y}%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 62%)`;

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

      <div className="shell relative z-10 flex min-h-[70svh] flex-col justify-center py-16 md:min-h-[78svh] md:py-24">
        <motion.p
          className="font-display text-[clamp(1.15rem,2vw,1.5rem)] font-semibold tracking-[-0.04em] text-ink"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {site.name}
        </motion.p>

        <motion.h1
          className="mt-6 max-w-[11ch] font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.06em] text-ink"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease }}
        >
          Build systems that stay online.
        </motion.h1>

        <motion.p
          className="mt-6 max-w-[32ch] text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-muted"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
        >
          Web, security, and automation — from one practice.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease }}
        >
          <ButtonLink href="/contact">Start a project</ButtonLink>
          <ButtonLink href="/projects" variant="outline">
            Selected work
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
