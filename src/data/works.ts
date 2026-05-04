export type Work = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  date: string;
  color: string;
  emoji: string;
};

export const works: Work[] = [
  {
    id: "task-app",
    title: "タスク管理アプリ",
    description:
      "日々のタスクをシンプルに管理できるWebアプリです。React + TypeScriptで実装しました。",
    tags: ["Web", "React", "TypeScript"],
    url: "https://github.com/dummy",
    date: "2024-03",
    color: "#b7e4c7",
    emoji: "✅",
  },
  {
    id: "phone-stand",
    title: "木製スマホスタンド",
    description:
      "端材を使って作ったスマホスタンドです。角度を3段階に調整できます。",
    tags: ["工作", "木工"],
    date: "2024-01",
    color: "#f4d58d",
    emoji: "🪵",
  },
  {
    id: "mapo-tofu",
    title: "麻婆豆腐レシピ改良",
    description:
      "花椒の量を研究して、しびれる本格麻婆豆腐のレシピを確立しました。友人に好評です。",
    tags: ["料理", "レシピ"],
    date: "2023-12",
    color: "#ffb7b2",
    emoji: "🌶️",
  },
  {
    id: "discord-bot",
    title: "読書メモ Discord Bot",
    description:
      "読んだ本のメモをDiscordに記録するBotです。感想・引用をコマンド一発で残せます。",
    tags: ["Web", "Python", "Discord"],
    url: "https://github.com/dummy",
    date: "2023-09",
    color: "#d4b8e0",
    emoji: "📚",
  },
];
