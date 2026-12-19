import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={cn(
        "group inline-flex shrink-0 items-center gap-3 text-current",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-bg/60 transition-transform duration-500 ease-out group-hover:rotate-45"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M16 3 27 16 16 29 5 16Z" />
          <path d="M16 9.5 21.5 16 16 22.5 10.5 16Z" className="stroke-accent" />
          <circle cx="16" cy="16" r="1.8" className="fill-accent stroke-accent" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.28rem] font-bold tracking-[-0.055em] sm:text-[1.45rem]">
          {site.name}
          <span className="text-accent">.</span>
        </span>
        <span className="label mt-1 hidden text-[0.55rem] text-muted sm:block">
          Innovate · Build · Secure
        </span>
      </span>
    </Link>
  );
}
