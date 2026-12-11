"use client";

import { useReducedMotion } from "motion/react";

/** Human-in-the-loop AI integration diagram for the home hero. */
export function HitlFlow() {
  const reduceMotion = useReducedMotion();
  const dur = "10s";

  return (
    <svg
      viewBox="0 0 520 420"
      className="h-auto w-full"
      role="img"
      aria-label="Human in the loop AI flow: ask, propose, approve, execute"
    >
      <defs>
        <linearGradient id="hitl-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.15" />
        </linearGradient>
        <marker
          id="hitl-arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0 0 L6 3 L0 6 Z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect width="520" height="420" fill="var(--surface)" />

      {/* Title */}
      <text
        x="28"
        y="36"
        fill="var(--muted)"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="11"
        letterSpacing="0.14em"
      >
        AI INTEGRATION
      </text>
      <text
        x="28"
        y="62"
        fill="var(--foreground)"
        fontFamily="var(--font-unbounded), sans-serif"
        fontSize="22"
        fontWeight="700"
      >
        Human in the loop
      </text>

      {/* Connector path */}
      <path
        d="M110 150 C110 190, 110 190, 110 220
           L410 220 C410 190, 410 190, 410 150
           M260 220 L260 290"
        fill="none"
        stroke="var(--line)"
        strokeWidth="2"
      />
      <path
        d="M110 150 C110 190, 110 190, 110 220
           L410 220 C410 190, 410 190, 410 150
           M260 220 L260 290"
        fill="none"
        stroke="url(#hitl-line)"
        strokeWidth="2.5"
        strokeDasharray="10 12"
        markerEnd="url(#hitl-arrow)"
      >
        {!reduceMotion ? (
          <animate
            attributeName="stroke-dashoffset"
            values="0;-44"
            dur={dur}
            repeatCount="indefinite"
          />
        ) : null}
      </path>

      {/* Pulse traveler */}
      {!reduceMotion ? (
        <circle r="5" fill="var(--accent)">
          <animateMotion
            dur={dur}
            repeatCount="indefinite"
            path="M110 118 L110 220 L410 220 L410 118 M260 220 L260 290"
            keyPoints="0;0.28;0.55;0.78;1"
            keyTimes="0;0.28;0.55;0.78;1"
            calcMode="linear"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;1;0"
            keyTimes="0;0.08;0.7;0.9;1"
            dur={dur}
            repeatCount="indefinite"
          />
        </circle>
      ) : null}

      {/* 01 Human asks */}
      <g>
        <rect
          x="40"
          y="90"
          width="140"
          height="70"
          rx="10"
          fill="var(--background)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        {!reduceMotion ? (
          <rect
            x="40"
            y="90"
            width="140"
            height="70"
            rx="10"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            opacity="0"
          >
            <animate
              attributeName="opacity"
              values="0;1;1;0;0"
              keyTimes="0;0.05;0.22;0.28;1"
              dur={dur}
              repeatCount="indefinite"
            />
          </rect>
        ) : null}
        <text
          x="56"
          y="118"
          fill="var(--accent)"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize="10"
          letterSpacing="0.12em"
        >
          01 · HUMAN
        </text>
        <text
          x="56"
          y="142"
          fill="var(--foreground)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="15"
          fontWeight="600"
        >
          Asks in plain
        </text>
        <text
          x="56"
          y="160"
          fill="var(--foreground)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="15"
          fontWeight="600"
        >
          language
        </text>
      </g>

      {/* 02 AI proposes */}
      <g>
        <rect
          x="340"
          y="90"
          width="140"
          height="70"
          rx="10"
          fill="var(--background)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        {!reduceMotion ? (
          <rect
            x="340"
            y="90"
            width="140"
            height="70"
            rx="10"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            opacity="0"
          >
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.28;0.32;0.48;0.54;1"
              dur={dur}
              repeatCount="indefinite"
            />
          </rect>
        ) : null}
        <text
          x="356"
          y="118"
          fill="var(--accent)"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize="10"
          letterSpacing="0.12em"
        >
          02 · AI
        </text>
        <text
          x="356"
          y="142"
          fill="var(--foreground)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="15"
          fontWeight="600"
        >
          Proposes tool
        </text>
        <text
          x="356"
          y="160"
          fill="var(--foreground)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="15"
          fontWeight="600"
        >
          call + JSON
        </text>
      </g>

      {/* 03 Approve gate */}
      <g>
        <rect
          x="160"
          y="200"
          width="200"
          height="78"
          rx="10"
          fill="var(--background)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        {!reduceMotion ? (
          <rect
            x="160"
            y="200"
            width="200"
            height="78"
            rx="10"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            opacity="0"
          >
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.54;0.58;0.74;0.80;1"
              dur={dur}
              repeatCount="indefinite"
            />
          </rect>
        ) : null}
        <text
          x="176"
          y="228"
          fill="var(--accent)"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize="10"
          letterSpacing="0.12em"
        >
          03 · GATE
        </text>
        <text
          x="176"
          y="252"
          fill="var(--foreground)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="15"
          fontWeight="600"
        >
          Human Approves
        </text>
        <text
          x="176"
          y="270"
          fill="var(--muted)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="12"
        >
          or Rejects — no silent writes
        </text>
      </g>

      {/* 04 Execute */}
      <g>
        <rect
          x="160"
          y="310"
          width="200"
          height="78"
          rx="10"
          fill="color-mix(in srgb, var(--accent) 12%, var(--background))"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        {!reduceMotion ? (
          <rect
            x="160"
            y="310"
            width="200"
            height="78"
            rx="10"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            opacity="0"
          >
            <animate
              attributeName="opacity"
              values="0;0;1;1;0"
              keyTimes="0;0.78;0.82;0.96;1"
              dur={dur}
              repeatCount="indefinite"
            />
          </rect>
        ) : null}
        <text
          x="176"
          y="338"
          fill="var(--accent)"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize="10"
          letterSpacing="0.12em"
        >
          04 · SYSTEM
        </text>
        <text
          x="176"
          y="362"
          fill="var(--foreground)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="15"
          fontWeight="600"
        >
          Executes &amp; saves
        </text>
        <text
          x="176"
          y="380"
          fill="var(--muted)"
          fontFamily="var(--font-ibm-plex-sans), sans-serif"
          fontSize="12"
        >
          Record lands in the product
        </text>
      </g>
    </svg>
  );
}
