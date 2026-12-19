"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { featuredReviews } from "@/data/reviews";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const referenceLanes = [
  { label: "Citizenship study", detail: "Spain citizenship 2027" },
  { label: "Logistics desks", detail: "Belti-Ai / BiltyDesk" },
  { label: "Café POS & KDS", detail: "ZamaCafe" },
  { label: "Local newsrooms", detail: "US metro editions" },
];

export function ReviewsSection() {
  const reduceMotion = useReducedMotion();
  const [lead, ...rest] = featuredReviews;

  return (
    <section id="reviews" className="relative overflow-hidden border-b border-line py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label text-accent">Reviews</p>
            <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(2.5rem,6vw,5.2rem)] font-bold leading-[0.92] tracking-[-0.06em] text-ink">
              Proof you can <span className="classic-serif font-medium italic tracking-[-0.04em] text-accent">call.</span>
            </h2>
          </div>
          <ButtonLink href="/reviews" variant="outline" className="rounded-full bg-bg/60 backdrop-blur">
            Reviews page
          </ButtonLink>
        </div>

        {lead ? (
          <>
            <motion.div
              className="home-card mt-12 rounded-[2rem] bg-inverse p-7 text-inverse-foreground md:p-12"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, ease }}
            >
              <blockquote>
                <p className="max-w-[30ch] classic-serif text-[clamp(1.8rem,4vw,3.4rem)] font-medium italic leading-[1.08] tracking-[-0.035em]">
                  “{lead.quote}”
                </p>
                <footer className="mt-8 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-inverse-foreground/60">
                  <span className="text-inverse-foreground">{lead.name}</span>
                  <span>
                    {lead.role}, {lead.company}
                  </span>
                  <span>{lead.country}</span>
                </footer>
              </blockquote>
            </motion.div>

            {rest.length > 0 ? (
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {rest.slice(0, 2).map((review, index) => (
                  <motion.blockquote
                    key={review.id}
                    className="home-card rounded-[1.5rem] border border-line bg-surface p-6 md:p-8"
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.05,
                      ease,
                    }}
                  >
                    <p className="text-[1.05rem] leading-relaxed text-ink">
                      “{review.quote}”
                    </p>
                    <footer className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      <span className="text-ink">{review.name}</span>
                      <span>
                        {review.role}, {review.company}
                      </span>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            ) : null}
          </>
        ) : (
          <div className="mt-12 grid gap-3 lg:grid-cols-12">
            <motion.div
              className="home-card flex flex-col justify-between rounded-[2rem] bg-inverse p-7 text-inverse-foreground md:p-11 lg:col-span-7"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, ease }}
            >
              <div>
                <p className="label text-inverse-foreground/55">References</p>
                <p className="mt-4 max-w-[18ch] font-display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                  Named clients. Real projects. On request.
                </p>
                <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-inverse-foreground/70">
                  We publish written reviews when we have them. Until then, ask
                  for a direct introduction to someone who runs the work.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="inverse">
                  Ask for references
                </ButtonLink>
                <ButtonLink
                  href="/projects"
                  variant="outline"
                  className="border-inverse-foreground/25 text-inverse-foreground hover:bg-inverse-foreground/10"
                >
                  See the work
                </ButtonLink>
              </div>
              <p className="label mt-6 text-inverse-foreground/45">
                Replies within {site.responseTime}
              </p>
            </motion.div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {referenceLanes.map((lane, index) => (
                <motion.div
                  key={lane.label}
                  className="home-card rounded-[1.5rem] border border-line bg-surface px-6 py-6"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{
                    duration: 0.4,
                    delay: 0.06 + index * 0.04,
                    ease,
                  }}
                >
                  <p className="font-display text-lg font-semibold tracking-[-0.03em] text-ink">
                    {lane.label}
                  </p>
                  <p className="mt-1 text-sm text-muted">{lane.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-8 text-sm text-muted">
          Prefer email?{" "}
          <Link
            href={`mailto:${site.email}`}
            className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent"
          >
            {site.email}
          </Link>
        </p>
      </div>
    </section>
  );
}
