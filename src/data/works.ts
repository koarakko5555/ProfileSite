export type Work = {
  title: string;
  tag?: string;
  desc?: string;
  image: string;
  url?: string;
};

export const works: Work[] = [
  {
    title: "らんらんるんるん",
    desc: "ランニング習慣化をサポートするアプリ！",
    image: "/images/works/らんらんるんるん.png",
    url: "https://zenn.dev/hosazaemoooon/articles/6f55eb1e53bd74",
  },
  {
    title: "Beyond Anxiety Cards",
    desc: "マイナス思考からポジティブ思考にするアプリ！",
    image: "/images/works/かーど.png",
    url: "https://zenn.dev/hosazaemoooon/articles/5815fd374e0676",
  },
  {
    title: "けんこう100ねん生活",
    desc: "筋トレの記録を残すアプリ！",
    image: "/images/works/けんこう100ねん.png",
    url: "https://kenkou100nen.com/",
  },
];
