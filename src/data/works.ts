export type Work = {
  title: string;
  tag: string;
  desc: string;
  image: string;
  url?: string;
};

export const works: Work[] = [
  {
    title: "ものづくりノート",
    tag: "Web · 2025",
    desc: "日々の制作物と学びをゆるく残していくブログ。Next.js + MDX で構築し、書くことに集中できるエディタ体験を意識して設計しました。",
    image: "/images/monodukuri.png",
  },
  {
    title: "Tori",
    tag: "Mobile · 2025",
    desc: "鳥の鳴き声を AI で識別する散歩のおとも。録音 → 解析 → 図鑑保存までを 1 タップで。週末プロジェクトとして開発中。",
    image: "/images/doodle-bird.png",
  },
  {
    title: "Inu Walk",
    tag: "Mobile · 2024",
    desc: "犬の散歩を記録するシンプルな iOS アプリ。歩いたルートと、その日の天気・気分を一緒に残せる小さな日記ツール。",
    image: "/images/doodle-dog.png",
  },
  {
    title: "Neko CLI",
    tag: "OSS · 2024",
    desc: "ターミナルでの作業をちょっと楽しくする CLI ツール集。コマンド完了時に猫が現れて作業を労ってくれます。",
    image: "/images/doodle-cat.png",
  },
];
