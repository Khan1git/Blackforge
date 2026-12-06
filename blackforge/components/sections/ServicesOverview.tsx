"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { services } from "@/data/services";
import { homeServicesIntro } from "@/data/site";
import { cn } from "@/lib/utils";

const featuredSlugs = [
  "cybersecurity",
  "web-development",
  "mobile-apps",
  "ai-automation",
  "seo-aeo",
  "hardware-it",
];

const featuredServices = featuredSlugs
  .map((slug) => services.find((service) => service.slug === slug))
  .filter((service): service is (typeof services)[number] => Boolean(service));

const ease = [0.22, 1, 0.36, 1] as const;

export function ServicesOverview() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="capabilities" className="relative border-b border-line bg-bg/95 py-16 backdrop-blur-sm md:py-24">
      <div className="shell relative">
        <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-2">
            <p className="label text-accent">01 — Capabilities</p>
          </div>
          <div className="lg:col-span-7">
            <motion.h2
              className="display display-md max-w-[16ch]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.55, ease }}
            >
              What we do, end to end.
            </motion.h2>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 lg:col-span-3 lg:justify-end">
            <p className="body-sm max-w-[22ch] text-muted lg:text-right">
              {homeServicesIntro}
            </p>
            <ButtonLink href="/services" variant="outline" size="sm">
              All services
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {featuredServices.map((service, index) => {
            const wide = index === 0 || index === 3;

            return (
              <motion.div
                key={service.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.5, delay: index * 0.04, ease }}
                className={cn(wide && "md:col-span-2 xl:col-span-2")}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex min-h-[14.5rem] flex-col justify-between border border-line bg-surface p-6 transition-colors duration-300 hover:border-ink hover:bg-surface-strong md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-accent">
                      {service.index}
                    </span>
                    <ArrowIcon className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                  </div>
                  <div className="mt-8">
                    <h3 className="title-lg max-w-[15ch]">{service.title}</h3>
                    <p className="body-sm mt-3 max-w-[34ch] text-muted">
                      {service.summary}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.5, delay: 0.28, ease }}
          >
            <Link
              href="/services"
              className="group flex min-h-[14.5rem] flex-col justify-between border border-dashed border-line bg-bg p-6 transition-colors duration-300 hover:border-accent hover:bg-surface md:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-accent">
                  09
                </span>
                <ArrowIcon className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
              </div>
              <div className="mt-8">
                <h3 className="title-lg max-w-[12ch]">The full service list.</h3>
                <p className="body-sm mt-3 max-w-[30ch] text-muted">
                  Content, design, video, and the practical work in between.
                </p>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
