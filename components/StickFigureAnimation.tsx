"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const VIEWBOX_W = 400;
const VIEWBOX_H = 400;

// 己 approximate layout coordinates
const TOP_Y = 90;
const MID_Y = 200;
const BOT_Y = 310;
const LEFT_X = 80;
const RIGHT_X = 320;

// timing (seconds)
const FIGURES_FADE_START = 2.8;
const KANJI_APPEAR = 2.6;

type Figure = {
  finalX: number;
  finalY: number;
  startX: number;
  startY: number;
  delay: number;
};

function makeLine(
  x1: number, y1: number,
  x2: number, y2: number,
  count: number,
  entryX: number, entryY: number,
  baseDelay: number
): Figure[] {
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    return {
      finalX: x1 + (x2 - x1) * t,
      finalY: y1 + (y2 - y1) * t,
      startX: entryX,
      startY: entryY,
      delay: baseDelay + i * 0.09,
    };
  });
}

const FIGURES: Figure[] = [
  // Stroke 1: top horizontal — enters from left
  ...makeLine(LEFT_X, TOP_Y, RIGHT_X, TOP_Y, 12, -60, TOP_Y, 0),
  // Stroke 2a: right vertical — enters from top
  ...makeLine(RIGHT_X, TOP_Y, RIGHT_X, BOT_Y, 12, RIGHT_X, -60, 0.7),
  // Stroke 2b: bottom horizontal — enters from right
  ...makeLine(RIGHT_X, BOT_Y, LEFT_X, BOT_Y, 12, 460, BOT_Y, 1.4),
  // Stroke 3: middle horizontal — enters from right
  ...makeLine(LEFT_X + 10, MID_Y, RIGHT_X - 10, MID_Y, 11, 460, MID_Y, 2.0),
];

function StickFigure({ x, y }: { x: number; y: number }) {
  const r = 7;
  const limb = 10;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#a8d5ba" stroke="#2d6a4f" strokeWidth={1.5} />
      <line x1={x} y1={y - r} x2={x} y2={y - r - limb} stroke="#2d6a4f" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={x} y1={y + r} x2={x} y2={y + r + limb} stroke="#2d6a4f" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={x - r} y1={y} x2={x - r - limb} y2={y} stroke="#2d6a4f" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={x + r} y1={y} x2={x + r + limb} y2={y} stroke="#2d6a4f" strokeWidth={1.5} strokeLinecap="round" />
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
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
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
                  ? { delay: fig.delay, duration: 0.5, ease: "easeOut" }
                  : { duration: 0.7 }
              }
            >
              <StickFigure x={fig.finalX} y={fig.finalY} />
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
