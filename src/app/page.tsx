"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: [0, 0, 0.4, 1] },
  }),
};

export default function TopPage() {
  return (
    <main className="min-h-screen bg-[#f0f9f3] dot-pattern flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* 背景の丸い装飾 */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#b7e4c7] opacity-30" />
        <div className="absolute top-1/3 -right-20 w-48 h-48 rounded-full bg-[#52b788] opacity-20" />
        <div className="absolute -bottom-10 left-1/4 w-40 h-40 rounded-full bg-[#b7e4c7] opacity-25" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-sm">
        {/* タイトル */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-sm font-medium text-[#52796f] tracking-widest uppercase"
        >
          ✦ 自己紹介サイト ✦
        </motion.p>

        {/* プロフィールカード */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="w-full bg-white rounded-3xl shadow-sm border border-[#b7e4c7] p-6 flex flex-col items-center gap-4"
        >
          {/* アバター */}
          <div className="w-24 h-24 rounded-full border-4 border-dashed border-[#52b788] bg-[#edf7f0] overflow-hidden flex items-center justify-center">
            <Image
              src="/images/avatar/icon.png"
              alt="アイコン"
              width={96}
              height={96}
              className="object-cover w-full h-full"
              priority
            />
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-bold text-[#1b4332]">{profile.name}</h1>
            <p className="mt-2 text-sm text-[#52796f] leading-relaxed whitespace-pre-line">
              {profile.bio}
            </p>
          </div>

          {/* SNSリンク */}
          <div className="flex gap-3 mt-1">
            {profile.sns.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                custom={2 + i}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                whileHover={{ scale: 1.15, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-2xl bg-[#edf7f0] border border-[#b7e4c7] flex items-center justify-center text-xl shadow-sm hover:shadow-md transition-shadow"
                aria-label={item.label}
              >
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* 制作物ボタン */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="w-full"
        >
          <Link href="/works">
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-[#52b788] text-white rounded-3xl px-8 py-5 flex items-center justify-between shadow-md cursor-pointer select-none"
            >
              <div className="flex items-center gap-3">
                <Image
                  src="/images/works/ものづくり.png"
                  alt="ものづくり"
                  width={48}
                  height={48}
                  className="object-contain"
                />
                <div>
                  <p className="font-bold text-lg leading-tight">制作物</p>
                  <p className="text-xs opacity-80">つくったものを見る</p>
                </div>
              </div>
              <span className="text-2xl opacity-70">→</span>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
