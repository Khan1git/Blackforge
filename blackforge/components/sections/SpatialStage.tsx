"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const beats = [
  {
    index: "01",
    title: "Structure",
    text: "Architecture first. Clear systems, clear ownership, no hidden layers.",
  },
  {
    index: "02",
    title: "Motion",
    text: "Scroll drives the model. The interface reacts to progress, not decoration.",
  },
  {
    index: "03",
    title: "Precision",
    text: "Hard edges, measured type, materials that read in light and dark.",
  },
];

export function SpatialStage() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [6, -8]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      ref={ref}
      className="relative border-b border-line"
      aria-label="Spatial system"
    >
      <div className="shell relative py-24 perspective-[1200px] md:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="rounded-none bg-bg/90 p-0 lg:col-span-5 lg:bg-transparent">
            <p className="label text-accent">00 — Spatial system</p>
            <h2 className="display display-md mt-4 max-w-[12ch]">
              A model that moves with you.
            </h2>
            <p className="body-lg mt-5 max-w-md text-muted">
              The homepage is built as a spatial sequence. Keep scrolling — the
              forge core rotates, compresses, and re-frames with the page.
            </p>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              style={reduceMotion ? undefined : { rotateX: rotate, y }}
              className="origin-center [transform-style:preserve-3d]"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                {beats.map((beat, index) => (
                  <motion.div
                    key={beat.index}
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="min-h-[12rem] border border-line bg-bg/85 p-5 backdrop-blur-sm md:p-6"
                  >
                    <p className="label text-accent">{beat.index}</p>
                    <h3 className="title-md mt-4">{beat.title}</h3>
                    <p className="body-sm mt-3 text-muted">{beat.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
