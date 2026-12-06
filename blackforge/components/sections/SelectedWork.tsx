"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ProjectPlate } from "@/components/projects/ProjectPlate";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { featuredProjects } from "@/data/projects";

const ease = [0.22, 1, 0.36, 1] as const;

export function SelectedWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="work" className="relative border-b border-line bg-bg/95 py-16 backdrop-blur-sm md:py-24">
      <div className="shell relative">
        <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-2">
            <p className="label text-accent">02 — Selected work</p>
          </div>
          <div className="lg:col-span-7">
            <motion.h2
              className="display display-md max-w-[14ch]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.55, ease }}
            >
              Live work, not mockups.
            </motion.h2>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 lg:col-span-3 lg:justify-end">
            <p className="body-sm max-w-[24ch] text-muted lg:text-right">
              Apps and live platforms. Shipped, live, still running.
            </p>
            <ButtonLink href="/projects" variant="outline" size="sm">
              All projects
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 space-y-16">
          {featuredProjects.map((project) => (
            <motion.div
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.55, ease }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8"
              >
                <div className="lg:col-span-7">
                  <ProjectPlate project={project} large />
                </div>
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="label text-accent">{project.index}</span>
                    <span className="label text-muted">{project.categoryLabel}</span>
                    {project.url ? (
                      <span className="label flex items-center gap-2 text-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-highlight" />
                        Live
                      </span>
                    ) : null}
                  </div>
                  <h3 className="title-lg mt-4 max-w-[18ch] transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <div className="mt-5 flex items-baseline gap-3 border-t border-line pt-4">
                    <span className="font-display text-3xl font-semibold leading-none text-accent">
                      {project.metrics[0]?.value}
                    </span>
                    <span className="label max-w-[20ch] text-muted">
                      {project.metrics[0]?.label}
                    </span>
                  </div>
                  <p className="body-sm mt-4 max-w-prose text-muted">{project.summary}</p>
                  <span className="label mt-6 inline-flex items-center gap-2 text-ink">
                    Read the case study <ArrowIcon />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
