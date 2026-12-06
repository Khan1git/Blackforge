"use client";

import { motion, useReducedMotion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function CtaBand() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative border-t border-line bg-inverse text-inverse-foreground">
      <div className="shell relative">
        <div className="grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label text-inverse-foreground/55">Next</p>
            <motion.h2
              className="display display-lg mt-5 max-w-[15ch]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.55, ease }}
            >
              Have something that needs to work?
            </motion.h2>
          </div>
          <div className="lg:col-span-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.55, delay: 0.08, ease }}
            >
              <p className="body-lg max-w-sm text-inverse-foreground/70">
                Tell us what you are trying to build. We will tell you how we
                would approach it, what it would take, and whether we are the
                right team.
              </p>
              <ButtonLink href="/contact" variant="inverse" className="mt-8">
                Start a conversation
              </ButtonLink>
              <p className="label mt-5 text-inverse-foreground/50">
                Replies within {site.responseTime}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
