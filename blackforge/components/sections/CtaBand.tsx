"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function CtaBand() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const wordX = useTransform(
    scrollYProgress,
    [0, 1],
    [reduceMotion ? 0 : 90, reduceMotion ? 0 : -130],
  );
  const ringRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [reduceMotion ? 0 : -18, reduceMotion ? 0 : 52],
  );

  return (
    <section
      ref={sectionRef}
      className="grain relative overflow-hidden bg-inverse text-inverse-foreground"
    >
      <motion.p
        aria-hidden
        className="pointer-events-none absolute -right-4 top-2 select-none whitespace-nowrap font-display text-[clamp(6rem,18vw,17rem)] font-bold leading-none tracking-[-0.07em] text-inverse-foreground/[0.07]"
        style={{ x: wordX }}
      >
        BLACKFORGE
      </motion.p>
      <motion.div
        aria-hidden
        className="absolute -right-24 top-1/2 hidden h-96 w-96 -translate-y-1/2 rounded-full border border-inverse-foreground/15 lg:block"
        style={{ rotate: ringRotate }}
      >
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-accent" />
        <span className="absolute inset-10 rounded-full border border-dashed border-inverse-foreground/20" />
        <span className="absolute inset-24 rounded-full border border-inverse-foreground/12" />
      </motion.div>

      <div className="shell relative z-10 flex flex-col gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div>
          <motion.p
            className="label text-accent"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 0.5, ease }}
          >
            Start the conversation
          </motion.p>
          <motion.h2
            className="mt-5 max-w-[12ch] font-display text-[clamp(2.7rem,6.5vw,6rem)] font-bold leading-[0.92] tracking-[-0.06em]"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 0.72, delay: 0.06, ease }}
          >
            Have something that needs to{" "}
            <span className="classic-serif font-medium italic tracking-[-0.04em] text-accent">
              work?
            </span>
          </motion.h2>
        </div>

        <motion.div
          className="shrink-0"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.65, delay: 0.14, ease }}
        >
          <ButtonLink
            href="/contact"
            variant="inverse"
            size="lg"
            className="rounded-full"
          >
            Start a conversation
          </ButtonLink>
          <p className="label mt-5 text-inverse-foreground/55">
            Replies within {site.responseTime}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
