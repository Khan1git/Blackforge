"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const numeric = Number(value.replace(/\D/g, ""));
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion || Number.isNaN(numeric)) {
      setDisplay(value);
      return;
    }

    const pad = Math.max(2, value.replace(/\D/g, "").length);
    const controls = animate(0, numeric, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(String(Math.round(latest)).padStart(pad, "0"));
      },
      onComplete: () => setDisplay(value),
    });

    return () => controls.stop();
  }, [inView, numeric, reduceMotion, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
