// 掲載サイトの一覧。1件追加するときは、この配列に1つ足して img/ に画像を置く。
// job: 絞り込みに使う職種。credit: サイトの持ち主の表記（各サイトの公開情報に合わせる）。
window.SITES = [
  { slug: "tashi", name: "tashi Illustration & Design Portfolio", url: "https://tashi.design/", credit: "tashi", job: "イラストレーター", tags: ["イラスト", "やさしい"], added: "2026/11/30" },
  { slug: "cyan", name: "CYAN｜グラフィックデザイナー岡田友香梨 作品集", url: "https://cyandesign.jp/", credit: "岡田友香梨", job: "グラフィックデザイナー", tags: ["写真", "余白多め"], added: "2026/11/30" },
  { slug: "typo", name: "typo キャッチコピーだけじゃないコピーライター", url: "https://typo.tokyo/", credit: "田中ヤスヒロ", job: "コピーライター", tags: ["文字が主役", "白黒"], added: "2026/11/30" },
  { slug: "taro-yoshimura", name: "Taro Yoshimura", url: "https://taroyoshimura.dev/", credit: "Taro Yoshimura", job: "エンジニア", tags: ["文字が主役", "白黒"], added: "2026/11/30" },
  { slug: "cotonoha-design", name: "コトノハデザイン", url: "https://cotonoha-design.com/", credit: "kana*", job: "Webデザイナー", tags: ["写真", "余白多め", "やさしい"], added: "2026/11/30" },
  { slug: "underline", name: "UNDERLINE", url: "https://u-d-l.jp/", credit: "徳田優一", job: "Webデザイナー", tags: ["写真", "シンプル"], added: "2026/11/30" },
  { slug: "swift-design", name: "スウィフトデザイン", url: "https://www.swift-design.jp/", credit: "スウィフトデザイン", job: "Webデザイナー", tags: ["写真", "縦書き"], added: "2026/11/30" },
  { slug: "sho", name: "SHO PORTFOLIO", url: "https://sho-portfolio.com/", credit: "ショウ", job: "Webデザイナー", tags: ["写真", "シンプル"], added: "2026/11/30" },
  { slug: "mana", name: "Mana's Portfolio Website", url: "https://ja.webcreatormana.com/", credit: "Mana", job: "Webデザイナー", tags: ["イラスト", "ダーク"], added: "2026/11/30" },
  { slug: "fukuda-reiko", name: "Reiko Fukuda Illustration", url: "https://www.fukudareiko.com/", credit: "福田玲子", job: "イラストレーター", tags: ["イラスト", "シンプル"], added: "2026/11/30" },
  { slug: "takoyaki", name: "Front-end Engineer たこやき ポートフォリオサイト", url: "https://koyumi-takaishi.com/", credit: "たこやき", job: "エンジニア", tags: ["イラスト", "文字が主役"], tool: "Astro", added: "2026/11/30" },
  { slug: "naoya-iwamoto", name: "Naoya Iwamoto - Portfolio", url: "https://roru.dev/", credit: "Naoya Iwamoto", job: "エンジニア", tags: ["文字が主役", "ダーク"], tool: "Astro", added: "2026/11/30" },
  { slug: "kanakanho", name: "kanakanho's Portfolio", url: "https://www.kanakanho.dev/", credit: "kanakanho", job: "エンジニア", tags: ["写真", "ダーク"], tool: "Astro", added: "2026/11/30" },
  { slug: "putcho01", name: "putcho01", url: "https://www.putcho01.com/", credit: "Nagattyo", job: "エンジニア", tags: ["シンプル", "ダーク"], tool: "Astro", added: "2026/11/30" },
  { slug: "ikura-hamu", name: "いくら・はむ", url: "https://ikura-hamu.work/", credit: "いくら・はむ", job: "エンジニア", tags: ["イラスト", "ダーク"], tool: "Astro", added: "2026/11/30" }
];
