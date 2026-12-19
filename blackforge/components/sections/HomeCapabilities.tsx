"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { services } from "@/data/services";
import { stats } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;
const homeServices = services.slice(0, 6);

export function HomeCapabilities() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const wordX = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 70, reduceMotion ? 0 : -110]);
  const progressScale = useTransform(scrollYProgress, [0.08, 0.92], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative overflow-hidden border-b border-line py-20 md:py-28"
    >
      <motion.p
        aria-hidden
        className="text-outline pointer-events-none absolute -right-8 top-8 select-none font-display text-[clamp(6rem,18vw,17rem)] font-bold leading-none tracking-[-0.07em] opacity-45"
        style={{ x: wordX }}
      >
        CRAFT
      </motion.p>

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <motion.p
                className="label text-accent"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.5, ease }}
              >
                One practice
              </motion.p>
              <motion.h2
                className="mt-5 max-w-[10ch] font-display text-[clamp(2.6rem,6vw,5.4rem)] font-bold leading-[0.92] tracking-[-0.06em] text-ink"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.7, delay: 0.06, ease }}
              >
                Classic discipline.{" "}
                <span className="classic-serif font-medium italic tracking-[-0.04em] text-accent">
                  Modern fire.
                </span>
              </motion.h2>
              <motion.p
                className="mt-7 max-w-md text-lg leading-relaxed text-muted"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.6, delay: 0.14, ease }}
              >
                Strategy, design, engineering, security, and support under one
                roof — so the work stays coherent from first sketch to daily
                operation.
              </motion.p>

              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-7">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="flex flex-col"
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.06,
                      ease,
                    }}
                  >
                    <dt className="label order-2 mt-2 text-muted">{stat.label}</dt>
                    <dd className="order-1 font-display text-4xl font-semibold tracking-[-0.05em] text-ink">
                      {stat.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>

              <ButtonLink
                href="/services"
                variant="outline"
                className="mt-10 rounded-full bg-bg/60 backdrop-blur"
              >
                All nine disciplines
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div
              aria-hidden
              className="absolute bottom-0 left-0 top-0 hidden w-px bg-line md:block"
            >
              <motion.div
                className="h-full w-px origin-top bg-accent"
                style={{ scaleY: reduceMotion ? 1 : progressScale }}
              />
            </div>

            <ul className="md:pl-10">
              {homeServices.map((service, index) => (
                <motion.li
                  key={service.slug}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: 42, clipPath: "inset(0 0 100% 0)" }
                  }
                  whileInView={{ opacity: 1, x: 0, clipPath: "inset(0 0 0% 0)" }}
                  viewport={{ once: true, margin: "-9% 0px" }}
                  transition={{
                    duration: 0.68,
                    delay: index * 0.045,
                    ease,
                  }}
                  className="border-b border-line first:border-t"
                >
                  <Link
                    href={`/services#${service.slug}`}
                    className="group grid gap-4 py-7 transition-colors hover:bg-surface/55 focus-visible:bg-surface/55 sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:px-4 md:py-8"
                  >
                    <span className="label text-accent">{service.index}</span>
                    <span>
                      <span className="block font-display text-[clamp(1.45rem,3vw,2.35rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink transition-transform duration-500 ease-out group-hover:translate-x-2">
                        {service.title}
                      </span>
                      <span className="mt-2 block max-w-xl leading-relaxed text-muted">
                        {service.summary}
                      </span>
                    </span>
                    <span className="hidden h-12 w-12 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-[-35deg] group-hover:border-accent group-hover:bg-accent group-hover:text-accent-contrast sm:grid">
                      <ArrowIcon />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
