"use client";

import { useState } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { works } from "@/data/works";
import WorksModal from "@/components/WorksModal";

function IconX({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817-5.97 6.817H1.67l7.73-8.835L1.254 2.25h6.83l4.713 6.231 5.447-6.231Zm-1.16 17.52h1.833L7.084 4.126H5.117l11.967 15.644Z" />
    </svg>
  );
}

function IconZenn({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 19.4 13.05 4.5a.5.5 0 0 1 .9.3v14.9a.5.5 0 0 1-.5.5h-2.6a.5.5 0 0 1-.4-.8L2 19.4Zm14.55.8L22 12.35a.4.4 0 0 0-.07-.55l-2-1.65a.4.4 0 0 0-.62.13l-3.55 9.6a.3.3 0 0 0 .54.32Z" />
    </svg>
  );
}

function IconGithub({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-1.96c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.97.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18.92-.26 1.92-.39 2.9-.39.98 0 1.98.13 2.9.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function IconAtCoder({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M7.5 16.5L12 6.5l4.5 10" />
      <path d="M9.4 12.6h5.2" />
    </svg>
  );
}

function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}

const SNS_ICONS = {
  X: IconX,
  Zenn: IconZenn,
  GitHub: IconGithub,
  AtCoder: IconAtCoder,
} as const;

const DIM = 0.55;

export default function TopPage() {
  const [worksOpen, setWorksOpen] = useState(false);

  const openWorks = (e: React.MouseEvent) => { e.preventDefault(); setWorksOpen(true); };

  return (
    <div className="page">
      <div className="bg" aria-hidden="true">
        <div className="bg-img" />
        <div className="bg-veil" style={{ background: `linear-gradient(180deg, rgba(8,10,28,${DIM * 0.8}) 0%, rgba(8,10,28,${DIM}) 45%, rgba(8,10,28,${Math.min(0.95, DIM + 0.15)}) 100%)` }} />
        <div className="bg-grain" />
      </div>

      {profile.showDoodles && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/doodle-bird.png" className="doodle doodle--bird" alt="" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/doodle-cat.png" className="doodle doodle--cat" alt="" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/doodle-dog.png" className="doodle doodle--dog" alt="" aria-hidden="true" />
        </>
      )}

      <header className="topbar">
        <div className="brand">
          <span className="brand-dot" />
          <span className="brand-text">PROFILE</span>
        </div>
        <nav className="topnav">
          <a className="topnav-link is-active" href="#">Top</a>
          <button className="topnav-link" onClick={openWorks} type="button">Works</button>
        </nav>
      </header>

      <main className="hero">
        <div className="hero-inner">
          <div className="avatar">
            <div className="avatar-ring" />
            <Image
              src="/images/avatar/icon.png"
              alt="Avatar"
              width={132}
              height={132}
              className="avatar-img"
              priority
            />
          </div>

          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>Profile / 自己紹介</span>
            <span className="eyebrow-line" />
          </div>

          <h1 className="name">{profile.name}</h1>
          <div className="handle">{profile.handle}</div>
          <p className="intro">{profile.intro}</p>

          <button className="works-card" onClick={openWorks} type="button">
            <div className="works-card-art">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/monodukuri.png" alt="ものづくり" />
            </div>
            <div className="works-card-body">
              <div className="works-card-kicker">Portfolio · {works.length} projects</div>
              <div className="works-card-title">制作物を見る</div>
              <div className="works-card-sub">これまでつくってきたもの一覧</div>
            </div>
            <div className="works-card-cta" aria-hidden="true">
              <ArrowRight size={20} />
            </div>
          </button>

          <ul className="socials" aria-label="ソーシャルリンク">
            {profile.sns.map(({ label, href }) => {
              const Icon = SNS_ICONS[label as keyof typeof SNS_ICONS];
              return (
                <li key={label}>
                  <a className="social" href={href} target="_blank" rel="noreferrer noopener">
                    <Icon />
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </main>

      <footer className="footbar">
        <div>© {new Date().getFullYear()} {profile.name}</div>
        <div>Shinjuku, Tokyo</div>
      </footer>

      {worksOpen && <WorksModal onClose={() => setWorksOpen(false)} />}
    </div>
  );
}
