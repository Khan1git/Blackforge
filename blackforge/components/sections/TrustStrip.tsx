"use client";

import { motion, useReducedMotion } from "motion/react";
import { CountUp } from "@/components/home/CountUp";
import { stats } from "@/data/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function TrustStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="BlackForge in numbers"
      className="relative border-b border-line bg-bg/95 backdrop-blur-sm"
    >
      <div className="shell relative">
        <div className="flex items-center justify-between gap-6 py-5">
          <span className="label text-muted">BlackForge in numbers</span>
          <span className="label text-accent">Since 2019</span>
        </div>
        <div className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: index * 0.06, ease }}
              className={cn(
                "px-5 py-8 md:px-6 md:py-10",
                index % 2 === 1 && "border-l border-line",
                index >= 2 && "border-t border-line",
                index > 0 && "md:border-l md:border-line",
                "md:border-t-0",
              )}
            >
              <p
                className={cn(
                  "font-display text-5xl font-semibold leading-none tracking-[-0.055em] md:text-6xl",
                  index === 0 && "text-accent",
                )}
              >
                <CountUp value={stat.value} />
              </p>
              <p className="label mt-4 text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
