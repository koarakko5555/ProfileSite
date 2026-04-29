"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StickFigureAnimation from "@/components/StickFigureAnimation";

export default function Home() {
  const [animationDone, setAnimationDone] = useState(false);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="w-full flex-1 flex flex-col items-center justify-center">
        <StickFigureAnimation onComplete={() => setAnimationDone(true)} />
      </div>

      <AnimatePresence>
        {animationDone && (
          <motion.div
            className="pb-12 flex flex-col items-center gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-widest opacity-60">スクロールして続きへ</p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
              className="opacity-60"
            >
              ↓
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
