import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AiStoryReel } from "@/components/projects/AiStoryReel";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectPlate } from "@/components/projects/ProjectPlate";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { getProject, projects } from "@/data/projects";
import type { Project } from "@/lib/types";
import { pageMetadata } from "@/lib/metadata";

// Known projects are prerendered; unknown slugs wait for the render and return
// a real 404 instead of a streamed App Shell with a 200 status.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

function ProjectFallback() {
  return (
    <div className="border-b border-line">
      <div className="shell grid grid-cols-5 gap-5 py-14">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[9/19] border border-line bg-surface-strong"
          />
        ))}
      </div>
    </div>
  );
}

async function ProjectArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length] ?? project;
  const gallery = project.gallery ?? [];
  const storyReels = project.storyReels ?? [];
  const hasGallery = gallery.length > 0;
  const hasStoryReels = storyReels.length > 0;

  return (
    <article>
      <div className="shell">
        <div className="flex items-center justify-between gap-6 border-b border-line py-5">
          <Link href="/projects" className="label link-underline text-muted">
            ← All projects
          </Link>
          <span className="label text-muted">
            {project.categoryLabel} / {project.year}
          </span>
        </div>
      </div>

      {hasGallery ? (
        <ProjectGallery images={gallery} client={project.client} />
      ) : (
        <div className="shell border-b border-line py-8 md:py-12">
          <ProjectPlate project={project} large />
        </div>
      )}

      {hasStoryReels ? (
        <AiStoryReel reels={storyReels} client={project.client} />
      ) : null}

      <header className="border-b border-line">
        <div className="shell py-12 md:py-16">
          <p className="label text-accent">
            {project.index} / {project.client}
          </p>
          <h1 className="display display-lg mt-5 max-w-[18ch]">
            {project.title}
          </h1>
          <p className="body-lg mt-6 max-w-prose text-muted">
            {project.summary}
          </p>
          {project.url ? (
            <ButtonLink
              href={project.url}
              external
              variant="outline"
              size="sm"
              className="mt-6"
            >
              Visit live site
            </ButtonLink>
          ) : null}

          <dl className="mt-12 grid grid-cols-2 gap-px border-t border-line pt-6 md:grid-cols-4">
            <MetaItem label="Client" value={project.client} />
            <MetaItem label="Sector" value={project.sector} />
            <MetaItem label="Location" value={project.location} />
            <MetaItem label="Year" value={project.year} />
          </dl>
        </div>
      </header>

      <CaseStudyBody project={project} next={next} />
    </article>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="label text-muted">{label}</dt>
      <dd className="mt-2 text-sm">{value}</dd>
    </div>
  );
}

function CaseStudyBody({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  return (
    <>
      <div className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="label text-muted">Case study</p>
              <p className="label mt-2 text-accent">{project.index}</p>
            </div>
          </div>

          <div className="space-y-14 lg:col-span-9">
            <section>
              <h2 className="label text-accent">01 / Challenge</h2>
              <p className="body-lg mt-4 max-w-3xl">{project.challenge}</p>
            </section>

            <section>
              <h2 className="label text-accent">02 / Approach</h2>
              <p className="body-lg mt-4 max-w-3xl">{project.approach}</p>
            </section>

            <section>
              <h2 className="label text-accent">03 / Result</h2>
              <p className="body-lg mt-4 max-w-3xl">{project.result}</p>
            </section>

            <section
              aria-label="Project results"
              className="grid border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-line"
            >
              {project.metrics.map((metric) => (
                <div key={metric.label} className="py-6 sm:px-6 sm:first:pl-0">
                  <p className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] md:text-5xl">
                    {metric.value}
                  </p>
                  <p className="label mt-2 text-muted">{metric.label}</p>
                </div>
              ))}
            </section>

            <section className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="label text-ink">Tools</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <li key={tool}>
                      <Tag>{tool}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="label text-ink">Services</h2>
                <ul className="mt-3 space-y-2">
                  {project.services.map((service) => (
                    <li key={service} className="body-sm text-muted">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <p className="label text-muted">Next project</p>
            <Link
              href={`/projects/${next.slug}`}
              className="title-lg link-underline mt-2 inline-block"
            >
              {next.title}
            </Link>
          </div>
          <ButtonLink href="/projects" variant="outline" size="sm">
            All projects
          </ButtonLink>
        </div>
      </div>
    </>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={<ProjectFallback />}>
        <ProjectArticle params={params} />
      </Suspense>
      <CtaBand />
    </>
  );
}
