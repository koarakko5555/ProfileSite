"use client";

import { motion } from "framer-motion";
import { useState, useEffect, CSSProperties } from "react";

const VIEWBOX_W = 400;
const VIEWBOX_H = 400;

const TOP_Y = 90;
const MID_Y = 200;
const BOT_Y = 310;
const LEFT_X = 80;
const RIGHT_X = 320;

const FIGURES_FADE_START = 3.2;
const KANJI_APPEAR = 3.0;

type Direction = "right" | "left" | "down";
const DIR_ROTATION: Record<Direction, number> = { right: 0, down: 90, left: 180 };

type Figure = {
  finalX: number;
  finalY: number;
  startX: number;
  startY: number;
  delay: number;
  direction: Direction;
  phase: number; // 0–1, for animation-delay variety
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
      phase: (i * 0.37) % 1, // staggered run-cycle phase per figure
    };
  });
}

const FIGURES: Figure[] = [
  ...makeLine(LEFT_X, TOP_Y, RIGHT_X, TOP_Y, 10, -80, TOP_Y, 0, "right"),
  ...makeLine(RIGHT_X, TOP_Y, RIGHT_X, BOT_Y, 8, RIGHT_X, -80, 0.7, "down"),
  ...makeLine(RIGHT_X, BOT_Y, LEFT_X, BOT_Y, 10, 480, BOT_Y, 1.4, "left"),
  ...makeLine(LEFT_X + 10, MID_Y, RIGHT_X - 10, MID_Y, 9, 480, MID_Y, 2.0, "left"),
];

// Side-view running stick figure (default: facing right).
// Hip is at local origin (0,0). Head is up (-y). Arms/legs swing in x-direction.
// Parent applies rotate(DIR_ROTATION) and translate(finalX, finalY).
function StickFigure({ direction, phase }: { direction: Direction; phase: number }) {
  const rot = DIR_ROTATION[direction];
  const DUR = "0.48s";
  // Negative delay offsets each figure to a different point in the run cycle
  const delayS = `${-(phase * 0.48).toFixed(3)}s`;

  const limbStyle = (name: string): CSSProperties => ({
    transformOrigin: "0 0",
    animation: `${name} ${DUR} ${delayS} ease-in-out infinite`,
  });

  // Proportions
  const HEAD_Y = -28;    // head center above hip
  const HEAD_R = 6;
  const SHOULDER_Y = -16;
  const ARM_LEN = 11;
  const LEG_LEN = 13;
  const STROKE = "#1a5c3a";

  return (
    <g transform={`rotate(${rot})`}>
      {/* Head */}
      <circle cx={0} cy={HEAD_Y} r={HEAD_R}
        fill="#b8e6ca" stroke={STROKE} strokeWidth={1.5} />

      {/* Spine: from below head to hip */}
      <line x1={0} y1={HEAD_Y + HEAD_R} x2={0} y2={0}
        stroke={STROKE} strokeWidth={2.2} strokeLinecap="round" />

      {/* Shoulder pivot — translate here, then rotate arms around this point */}
      <g transform={`translate(0,${SHOULDER_Y})`}>
        {/* Front arm (arm-a starts forward → -38°) */}
        <g style={limbStyle("run-arm-a")}>
          <line x1={0} y1={0} x2={0} y2={ARM_LEN}
            stroke={STROKE} strokeWidth={1.8} strokeLinecap="round" />
        </g>
        {/* Back arm (arm-b starts backward → +38°) */}
        <g style={limbStyle("run-arm-b")}>
          <line x1={0} y1={0} x2={0} y2={ARM_LEN}
            stroke={STROKE} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      </g>

      {/* Hip pivot (at y=0, the local origin) */}
      <g transform="translate(0,0)">
        {/* Front leg (leg-a, opposite phase to arm-a for natural running) */}
        <g style={limbStyle("run-leg-a")}>
          <line x1={0} y1={0} x2={0} y2={LEG_LEN}
            stroke={STROKE} strokeWidth={2.2} strokeLinecap="round" />
        </g>
        {/* Back leg */}
        <g style={limbStyle("run-leg-b")}>
          <line x1={0} y1={0} x2={0} y2={LEG_LEN}
            stroke={STROKE} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      </g>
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
        overflow="visible"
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
                <StickFigure direction={fig.direction} phase={fig.phase} />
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
