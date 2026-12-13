"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ProjectPlate } from "@/components/projects/ProjectPlate";
import { ButtonLink } from "@/components/ui/Button";
import { featuredProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const homeProjects = featuredProjects;

export function SelectedWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="work" className="border-b border-line py-16 md:py-20">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label text-accent">Work</p>
            <h2 className="mt-3 max-w-[14ch] font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
              Live products we shipped.
            </h2>
          </div>
          <ButtonLink href="/projects" variant="outline" size="sm">
            All projects
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {homeProjects.map((project, index) => {
            const lead = index === 0;
            return (
              <motion.div
                key={project.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.45, delay: index * 0.04, ease }}
                className={cn(
                  lead
                    ? "sm:col-span-2 lg:col-span-4 lg:row-span-2"
                    : "lg:col-span-2",
                )}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block h-full"
                >
                  <ProjectPlate
                    project={project}
                    large={lead}
                    className={cn(
                      "h-full w-full !aspect-auto",
                      lead ? "min-h-[24rem] md:min-h-[32rem]" : "min-h-[17rem]",
                    )}
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
