"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { ProjectPlate } from "@/components/projects/ProjectPlate";
import { ButtonLink } from "@/components/ui/Button";
import { featuredProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const homeProjects = featuredProjects;

export function SelectedWork() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const wordX = useTransform(
    scrollYProgress,
    [0, 1],
    [reduceMotion ? 0 : -80, reduceMotion ? 0 : 90],
  );
  const headingY = useTransform(
    scrollYProgress,
    [0, 1],
    [reduceMotion ? 0 : 34, reduceMotion ? 0 : -24],
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative overflow-hidden border-b border-line py-20 md:py-28"
    >
      <motion.p
        aria-hidden
        className="text-outline pointer-events-none absolute -left-6 top-6 select-none font-display text-[clamp(6rem,18vw,17rem)] font-bold leading-none tracking-[-0.07em] opacity-40"
        style={{ x: wordX }}
      >
        WORK
      </motion.p>

      <div className="shell relative">
        <motion.div
          className="flex flex-wrap items-end justify-between gap-6"
          style={{ y: headingY }}
        >
          <div>
            <p className="label text-accent">Selected work</p>
            <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.06em] text-ink">
              Live products,{" "}
              <span className="classic-serif font-medium italic tracking-[-0.04em] text-accent">
                beautifully
              </span>{" "}
              shipped.
            </h2>
          </div>
          <div className="w-full max-w-sm shrink-0">
            <p className="leading-relaxed text-muted">
              Real systems for logistics, hospitality, publishing, education,
              and commerce — built to be used every day.
            </p>
            <ButtonLink
              href="/projects"
              variant="outline"
              className="mt-5 rounded-full bg-bg/60 backdrop-blur"
            >
              All projects
            </ButtonLink>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {homeProjects.map((project, index) => {
            const lead = index === 0;
            return (
              <motion.div
                key={project.slug}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 54,
                        scale: 0.965,
                        clipPath: "inset(8% 4% 8% 4% round 1.5rem)",
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
                }}
                viewport={{ once: true, margin: "-7% 0px" }}
                transition={{ duration: 0.78, delay: index * 0.055, ease }}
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
                      "home-card h-full w-full !aspect-auto rounded-[1.5rem]",
                      lead ? "min-h-[25rem] md:min-h-[34rem]" : "min-h-[18rem]",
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
