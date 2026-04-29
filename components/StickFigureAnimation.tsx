"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const VIEWBOX_W = 400;
const VIEWBOX_H = 400;

const TOP_Y = 90;
const MID_Y = 200;
const BOT_Y = 310;
const LEFT_X = 80;
const RIGHT_X = 320;

// timing (seconds)
const FIGURES_FADE_START = 3.2;
const KANJI_APPEAR = 3.0;

type Direction = "right" | "left" | "down";

type Figure = {
  finalX: number;
  finalY: number;
  startX: number;
  startY: number;
  delay: number;
  direction: Direction;
};

function makeLine(
  x1: number, y1: number,
  x2: number, y2: number,
  count: number,
  entryX: number, entryY: number,
  baseDelay: number,
  direction: Direction
): Figure[] {
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    return {
      finalX: x1 + (x2 - x1) * t,
      finalY: y1 + (y2 - y1) * t,
      startX: entryX,
      startY: entryY,
      delay: baseDelay + i * 0.09,
      direction,
    };
  });
}

const FIGURES: Figure[] = [
  // Stroke 1: top horizontal — enters from left
  ...makeLine(LEFT_X, TOP_Y, RIGHT_X, TOP_Y, 12, -80, TOP_Y, 0, "right"),
  // Stroke 2a: right vertical — enters from top
  ...makeLine(RIGHT_X, TOP_Y, RIGHT_X, BOT_Y, 12, RIGHT_X, -80, 0.7, "down"),
  // Stroke 2b: bottom horizontal — enters from right
  ...makeLine(RIGHT_X, BOT_Y, LEFT_X, BOT_Y, 12, 480, BOT_Y, 1.4, "left"),
  // Stroke 3: middle horizontal — enters from right
  ...makeLine(LEFT_X + 10, MID_Y, RIGHT_X - 10, MID_Y, 11, 480, MID_Y, 2.0, "left"),
];

// Rotation to apply so the figure faces its direction of travel.
// The base figure is drawn facing right (+x direction).
const DIR_ROTATION: Record<Direction, number> = {
  right: 0,
  down: 90,
  left: 180,
};

// Top-down stick figure, facing right at rotation=0.
// All coordinates relative to local origin (0,0); parent applies translate+rotate.
function StickFigure({ direction }: { direction: Direction }) {
  const rot = DIR_ROTATION[direction];

  // Dimensions
  const HEAD_R = 9;
  const HEAD_CX = 18;      // head is in front (+x)
  const SHOULDER_X = 6;    // arm attachment point
  const HIP_X = -6;        // leg attachment point
  const ARM_LEN = 13;
  const LEG_SPREAD = 11;
  const LEG_BACK = 14;     // how far back legs reach

  const ARM_DUR = "0.38s";
  const LEG_DUR = "0.44s";

  return (
    <g transform={`rotate(${rot})`} fill="none" strokeLinecap="round" stroke="#1a5c3a">
      {/* Head (front) */}
      <circle
        cx={HEAD_CX} cy={0} r={HEAD_R}
        fill="#b8e6ca" stroke="#1a5c3a" strokeWidth={1.8}
      />
      {/* Neck/body line */}
      <line
        x1={HEAD_CX - HEAD_R} y1={0}
        x2={HIP_X} y2={0}
        strokeWidth={2.5}
      />

      {/* Arm 1: starts spread toward +y, swings to -y */}
      <line x1={SHOULDER_X} y1={0} x2={SHOULDER_X} y2={ARM_LEN} strokeWidth={2}>
        <animate
          attributeName="y2"
          values={`${ARM_LEN};${-ARM_LEN};${ARM_LEN}`}
          dur={ARM_DUR}
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
          keyTimes="0;0.5;1"
        />
      </line>
      {/* Arm 2: opposite phase */}
      <line x1={SHOULDER_X} y1={0} x2={SHOULDER_X} y2={-ARM_LEN} strokeWidth={2}>
        <animate
          attributeName="y2"
          values={`${-ARM_LEN};${ARM_LEN};${-ARM_LEN}`}
          dur={ARM_DUR}
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
          keyTimes="0;0.5;1"
        />
      </line>

      {/* Leg 1: starts at +y spread */}
      <line
        x1={HIP_X} y1={0}
        x2={HIP_X - LEG_BACK} y2={LEG_SPREAD}
        strokeWidth={2}
      >
        <animate
          attributeName="y2"
          values={`${LEG_SPREAD};${-LEG_SPREAD};${LEG_SPREAD}`}
          dur={LEG_DUR}
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
          keyTimes="0;0.5;1"
        />
      </line>
      {/* Leg 2: opposite phase */}
      <line
        x1={HIP_X} y1={0}
        x2={HIP_X - LEG_BACK} y2={-LEG_SPREAD}
        strokeWidth={2}
      >
        <animate
          attributeName="y2"
          values={`${-LEG_SPREAD};${LEG_SPREAD};${-LEG_SPREAD}`}
          dur={LEG_DUR}
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
          keyTimes="0;0.5;1"
        />
      </line>
    </g>
  );
}

export default function StickFigureAnimation({ onComplete }: { onComplete?: () => void }) {
  const [figuresVisible, setFiguresVisible] = useState(true);
  const [figuresDone, setFiguresDone] = useState(false);
  const [kanjiVisible, setKanjiVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setKanjiVisible(true), KANJI_APPEAR * 1000);
    const t2 = setTimeout(() => setFiguresVisible(false), FIGURES_FADE_START * 1000);
    const t3 = setTimeout(() => setFiguresDone(true), (FIGURES_FADE_START + 1) * 1000);
    const t4 = setTimeout(() => onComplete?.(), (FIGURES_FADE_START + 1.5) * 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        className="w-[min(80vw,80vh)] aspect-square"
      >
        {!figuresDone &&
          FIGURES.map((fig, i) => (
            <motion.g
              key={i}
              initial={{
                x: fig.startX - fig.finalX,
                y: fig.startY - fig.finalY,
                opacity: 0,
              }}
              animate={
                figuresVisible
                  ? { x: 0, y: 0, opacity: 1 }
                  : { opacity: 0 }
              }
              transition={
                figuresVisible
                  ? { delay: fig.delay, duration: 0.45, ease: "easeOut" }
                  : { duration: 0.7 }
              }
            >
              <g transform={`translate(${fig.finalX},${fig.finalY})`}>
                <StickFigure direction={fig.direction} />
              </g>
            </motion.g>
          ))}
      </svg>

      {kanjiVisible && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span
            className="font-bold select-none"
            style={{
              fontSize: "clamp(180px, 40vmin, 280px)",
              color: "var(--color-accent)",
              lineHeight: 1,
              textShadow: "0 0 40px rgba(106,191,138,0.4)",
            }}
          >
            己
          </span>
        </motion.div>
      )}
    </div>
  );
}
