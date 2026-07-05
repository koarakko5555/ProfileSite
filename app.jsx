const { useState, useEffect } = React;

const TWEAKS = /*EDITMODE-BEGIN*/{
  "name": "Your Name",
  "handle": "@your_handle",
  "intro": "ものづくりが好きなエンジニア。日々の学びと制作物を、ゆるく綴っていきます。",
  "xUrl": "https://x.com/",
  "zennUrl": "https://zenn.dev/",
  "githubUrl": "https://github.com/",
  "atcoderUrl": "https://atcoder.jp/",
  "dim": 0.55,
  "showDoodles": true,
  "works": [
    {
      "title": "ものづくりノート",
      "tag": "Web · 2025",
      "desc": "日々の制作物と学びをゆるく残していくブログ。Next.js + MDX で構築し、書くことに集中できるエディタ体験を意識して設計しました。",
      "image": "assets/monodukuri.png",
      "url": ""
    },
    {
      "title": "Tori",
      "tag": "Mobile · 2025",
      "desc": "鳥の鳴き声を AI で識別する散歩のおとも。録音 → 解析 → 図鑑保存までを 1 タップで。週末プロジェクトとして開発中。",
      "image": "assets/doodle-bird.png",
      "url": ""
    },
    {
      "title": "Inu Walk",
      "tag": "Mobile · 2024",
      "desc": "犬の散歩を記録するシンプルな iOS アプリ。歩いたルートと、その日の天気・気分を一緒に残せる小さな日記ツール。",
      "image": "assets/doodle-dog.png",
      "url": ""
    },
    {
      "title": "Neko CLI",
      "tag": "OSS · 2024",
      "desc": "ターミナルでの作業をちょっと楽しくする CLI ツール集。コマンド完了時に猫が現れて作業を労ってくれます。",
      "image": "assets/doodle-cat.png",
      "url": ""
    }
  ]
}/*EDITMODE-END*/;

function IconX({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817-5.97 6.817H1.67l7.73-8.835L1.254 2.25h6.83l4.713 6.231 5.447-6.231Zm-1.16 17.52h1.833L7.084 4.126H5.117l11.967 15.644Z" />
    </svg>
  );
}

function IconZenn({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 19.4 13.05 4.5a.5.5 0 0 1 .9.3v14.9a.5.5 0 0 1-.5.5h-2.6a.5.5 0 0 1-.4-.8L2 19.4Zm14.55.8L22 12.35a.4.4 0 0 0-.07-.55l-2-1.65a.4.4 0 0 0-.62.13l-3.55 9.6a.3.3 0 0 0 .54.32Z" />
    </svg>
  );
}

function IconGithub({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-1.96c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.97.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18.92-.26 1.92-.39 2.9-.39.98 0 1.98.13 2.9.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function IconAtCoder({ size = 18 }) {
  // Stylized concentric 'A' mark — original glyph, evokes AtCoder's ranking circles
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M7.5 16.5L12 6.5l4.5 10" />
      <path d="M9.4 12.6h5.2" />
    </svg>
  );
}

function ArrowRight({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}

function IconClose({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

function IconExternal({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M10 14L20 4" />
      <path d="M20 14v6H4V4h6" />
    </svg>
  );
}

function WorksModal({ works, onClose }) {
  // close on ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    // lock body scroll
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="制作物一覧" data-screen-label="02 Works Modal">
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
                  <img src={w.image} alt={w.title} />
                  <span className="work-index">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="work-meta">
                  <div className="work-tag">{w.tag}</div>
                  <div className="work-title-row">
                    <h3 className="work-title">{w.title}</h3>
                    {w.url && (
                      <a className="work-link" href={w.url} target="_blank" rel="noreferrer noopener" aria-label={`${w.title} を開く`}>
                        <IconExternal size={14} />
                      </a>
                    )}
                  </div>
                  <p className="work-desc">{w.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <footer className="modal-foot">
          <div>Press <kbd>Esc</kbd> to close</div>
          <div className="modal-foot-meta">© {new Date().getFullYear()}</div>
        </footer>
      </div>
    </div>
  );
}

function TopPage() {
  const [t, setTweak] = window.useTweaks(TWEAKS);
  const [worksOpen, setWorksOpen] = useState(false);

  const openWorks = (e) => { e.preventDefault(); setWorksOpen(true); };
  const closeWorks = () => setWorksOpen(false);

  return (
    <div className="page" data-screen-label="01 Top">
      <div className="bg" aria-hidden="true">
        <div className="bg-img" />
        <div className="bg-veil" style={{ background: `linear-gradient(180deg, rgba(8,10,28,${t.dim * 0.8}) 0%, rgba(8,10,28,${t.dim}) 45%, rgba(8,10,28,${Math.min(0.95, t.dim + 0.15)}) 100%)` }} />
        <div className="bg-grain" />
      </div>

      {t.showDoodles && (
        <>
          <img src="assets/doodle-bird.png" className="doodle doodle--bird" alt="" aria-hidden="true" />
          <img src="assets/doodle-cat.png" className="doodle doodle--cat" alt="" aria-hidden="true" />
          <img src="assets/doodle-dog.png" className="doodle doodle--dog" alt="" aria-hidden="true" />
        </>
      )}

      <header className="topbar">
        <div className="brand">
          <span className="brand-dot" />
          <span className="brand-text">PROFILE</span>
        </div>
        <nav className="topnav">
          <a className="topnav-link is-active" href="#">Top</a>
          <a className="topnav-link" href="#works" onClick={openWorks}>Works</a>
        </nav>
      </header>

      <main className="hero">
        <div className="hero-inner">
          <div className="avatar">
            <div className="avatar-ring" />
            <img src="assets/icon.png" alt="Avatar" className="avatar-img" />
          </div>

          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>Profile / 自己紹介</span>
            <span className="eyebrow-line" />
          </div>

          <h1 className="name">{t.name}</h1>
          <div className="handle">{t.handle}</div>

          <p className="intro">{t.intro}</p>

          <a className="works-card" href="#works" onClick={openWorks}>
            <div className="works-card-art">
              <img src="assets/monodukuri.png" alt="ものづくり" />
            </div>
            <div className="works-card-body">
              <div className="works-card-kicker">Portfolio · {t.works.length} projects</div>
              <div className="works-card-title">制作物を見る</div>
              <div className="works-card-sub">これまでつくってきたもの一覧</div>
            </div>
            <div className="works-card-cta" aria-hidden="true">
              <ArrowRight size={20} />
            </div>
          </a>

          <ul className="socials" aria-label="ソーシャルリンク">
            <li>
              <a className="social" href={t.xUrl} target="_blank" rel="noreferrer noopener">
                <IconX />
                <span>X</span>
              </a>
            </li>
            <li>
              <a className="social" href={t.zennUrl} target="_blank" rel="noreferrer noopener">
                <IconZenn />
                <span>Zenn</span>
              </a>
            </li>
            <li>
              <a className="social" href={t.githubUrl} target="_blank" rel="noreferrer noopener">
                <IconGithub />
                <span>GitHub</span>
              </a>
            </li>
            <li>
              <a className="social" href={t.atcoderUrl} target="_blank" rel="noreferrer noopener">
                <IconAtCoder />
                <span>AtCoder</span>
              </a>
            </li>
          </ul>
        </div>
      </main>

      <footer className="footbar">
        <div className="footbar-meta">© {new Date().getFullYear()} {t.name}</div>
        <div className="footbar-loc">Shinjuku, Tokyo · 23:47</div>
      </footer>

      {worksOpen && <WorksModal works={t.works} onClose={closeWorks} />}

      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection label="プロフィール">
            <window.TweakText label="名前" value={t.name} onChange={(v) => setTweak('name', v)} />
            <window.TweakText label="ハンドル" value={t.handle} onChange={(v) => setTweak('handle', v)} />
            <window.TweakText label="自己紹介" value={t.intro} onChange={(v) => setTweak('intro', v)} />
          </window.TweakSection>
          <window.TweakSection label="リンク">
            <window.TweakText label="X" value={t.xUrl} onChange={(v) => setTweak('xUrl', v)} />
            <window.TweakText label="Zenn" value={t.zennUrl} onChange={(v) => setTweak('zennUrl', v)} />
            <window.TweakText label="GitHub" value={t.githubUrl} onChange={(v) => setTweak('githubUrl', v)} />
            <window.TweakText label="AtCoder" value={t.atcoderUrl} onChange={(v) => setTweak('atcoderUrl', v)} />
          </window.TweakSection>
          <window.TweakSection label="表示">
            <window.TweakSlider label="背景の暗さ" min={0} max={0.85} step={0.05} value={t.dim} onChange={(v) => setTweak('dim', v)} />
            <window.TweakToggle label="落書きを表示" value={t.showDoodles} onChange={(v) => setTweak('showDoodles', v)} />
            <window.TweakButton label="制作物モーダルを開く" onClick={() => setWorksOpen(true)} />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<TopPage />);
