"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { works } from "@/data/works";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const card: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0, 0, 0.4, 1] },
  },
};

export default function WorksPage() {
  return (
    <main className="min-h-screen bg-[#f0f9f3] dot-pattern px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* ヘッダー */}
        <div className="flex items-center gap-4 mb-10">
          <Link href="/">
            <motion.div
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 text-sm text-[#52796f] hover:text-[#2d6a4f] transition-colors cursor-pointer"
            >
              ← TOPへ戻る
            </motion.div>
          </Link>
          <h1 className="text-2xl font-bold text-[#1b4332]">🎨 制作物</h1>
        </div>

        {/* カードグリッド */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-5"
        >
          {works.map((work) => (
            <motion.div
              key={work.id}
              variants={card}
              whileHover={{ scale: 1.02, y: -2 }}
              className="bg-white rounded-3xl shadow-sm border border-[#b7e4c7] overflow-hidden"
            >
              {/* カラーバナー */}
              <div
                className="h-20 flex items-center justify-center text-5xl"
                style={{ backgroundColor: work.color }}
              >
                {work.emoji}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-bold text-lg text-[#1b4332]">{work.title}</h2>
                  <span className="text-xs text-[#52796f] whitespace-nowrap mt-1">{work.date}</span>
                </div>

                {/* タグ */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full bg-[#edf7f0] text-[#2d6a4f] border border-[#b7e4c7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-3 text-sm text-[#52796f] leading-relaxed">
                  {work.description}
                </p>

                {work.url && (
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-xs text-[#52b788] hover:underline"
                  >
                    見てみる →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
