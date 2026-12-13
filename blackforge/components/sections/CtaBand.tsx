"use client";

import { motion, useReducedMotion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function CtaBand() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-t border-line bg-inverse text-inverse-foreground">
      <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
        <motion.h2
          className="max-w-[12ch] font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.5, ease }}
        >
          Have something that needs to work?
        </motion.h2>

        <motion.div
          className="shrink-0"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.5, delay: 0.06, ease }}
        >
          <ButtonLink href="/contact" variant="inverse">
            Start a conversation
          </ButtonLink>
          <p className="label mt-4 text-inverse-foreground/50">
            Replies within {site.responseTime}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
