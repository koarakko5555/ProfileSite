"use client";

import { useEffect } from "react";
import { works } from "@/data/works";

function IconClose({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

function IconExternal({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M10 14L20 4" />
      <path d="M20 14v6H4V4h6" />
    </svg>
  );
}

export default function WorksModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="制作物一覧">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-shell">
        <header className="modal-head">
          <div className="modal-head-left">
            <div className="modal-eyebrow">Portfolio</div>
            <h2 className="modal-title">制作物</h2>
            <div className="modal-count">{works.length} projects</div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="閉じる">
            <IconClose size={18} />
          </button>
        </header>

        <div className="modal-body">
          <ul className="works-grid">
            {works.map((w, i) => (
              <li key={i} className="work" style={{ animationDelay: `${i * 60 + 80}ms` }}>
                <div className="work-art">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.image} alt={w.title} />
                  <span className="work-index">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="work-meta">
                  {w.tag && <div className="work-tag">{w.tag}</div>}
                  <div className="work-title-row">
                    <h3 className="work-title">{w.title}</h3>
                    {w.url && (
                      <a className="work-link" href={w.url} target="_blank" rel="noreferrer noopener" aria-label={`${w.title} を開く`}>
                        <IconExternal size={14} />
                      </a>
                    )}
                  </div>
                  {w.desc && <p className="work-desc">{w.desc}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <footer className="modal-foot">
          <div>Press <kbd>Esc</kbd> to close</div>
          <div>© {new Date().getFullYear()}</div>
        </footer>
      </div>
    </div>
  );
}
