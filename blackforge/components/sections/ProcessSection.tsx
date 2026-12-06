"use client";

import { motion, useReducedMotion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { homeProcess } from "@/data/process";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProcessSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="process" className="relative border-b border-line bg-bg/95 py-16 backdrop-blur-sm md:py-24">
      <div className="shell relative">
        <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-2">
            <p className="label text-accent">03 — How we work</p>
          </div>
          <div className="lg:col-span-7">
            <motion.h2
              className="display display-md max-w-[14ch]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.55, ease }}
            >
              Four steps. No black box.
            </motion.h2>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 lg:col-span-3 lg:justify-end">
            <p className="body-sm max-w-[20ch] text-muted lg:text-right">
              Visible decisions. Short cycles. Real handovers.
            </p>
            <ButtonLink href="/process" variant="outline" size="sm">
              The full process
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {homeProcess.map((step, index) => (
            <motion.div
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: index * 0.05, ease }}
              className="border border-line bg-surface p-6 transition-colors duration-300 hover:border-ink hover:bg-surface-strong md:p-7"
            >
              <span className="font-display text-4xl font-semibold leading-none text-accent md:text-5xl">
                {step.number}
              </span>
              <h3 className="title-md mt-5">{step.title}</h3>
              <p className="body-sm mt-3 text-muted">{step.summary}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
