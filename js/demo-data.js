/* =====================================================
   DEMO DATA — dipakai saat RYEDZ_DEMO_MODE aktif
===================================================== */

const DEMO_CATEGORIES = [
  { id: "chatgpt", name: "ChatGPT", count: 482 },
  { id: "deepseek", name: "DeepSeek", count: 156 },
  { id: "gemini", name: "Gemini", count: 201 },
  { id: "claude", name: "Claude", count: 298 },
  { id: "grok", name: "Grok", count: 87 },
  { id: "midjourney", name: "Midjourney", count: 341 },
  { id: "stable-diffusion", name: "Stable Diffusion", count: 229 },
  { id: "perplexity", name: "Perplexity", count: 64 },
  { id: "cursor", name: "Cursor AI", count: 118 },
  { id: "coding", name: "Coding", count: 512 },
  { id: "website", name: "Website", count: 176 },
  { id: "android", name: "Android", count: 93 },
  { id: "design", name: "Design", count: 244 },
  { id: "video-ai", name: "Video AI", count: 71 },
  { id: "image-ai", name: "Image AI", count: 305 }
];

const DEMO_USERS = [
  { id: "u1", name: "Rey Aditya", username: "reyadit", verified: true, badges: ["founder", "premium"], level: 8, reputation: 15420, avatarColor: "#6D5EF5" },
  { id: "u2", name: "Nadia Putri", username: "nadiaputri", verified: true, badges: ["mod", "premium"], level: 6, reputation: 8210, avatarColor: "#00D9C0" },
  { id: "u3", name: "Fajar Kurniawan", username: "fajarku", verified: false, badges: [], level: 3, reputation: 1120, avatarColor: "#FFC400" },
  { id: "u4", name: "Sinta Wulandari", username: "sintaw", verified: true, badges: ["premium"], level: 5, reputation: 4300, avatarColor: "#FF5C7A" },
  { id: "u5", name: "Bagus Prakoso", username: "baguspr", verified: false, badges: ["contributor"], level: 4, reputation: 2870, avatarColor: "#4ADE80" }
];

const DEMO_PROMPTS = [
  {
    id: "p1",
    title: "Generator Copywriting Iklan Persuasif",
    desc: "Prompt untuk membuat copy iklan produk yang menjual dengan teknik AIDA dan storytelling singkat.",
    ai: "ChatGPT",
    category: "chatgpt",
    author: DEMO_USERS[0],
    views: 12400,
    likes: 892,
    copies: 3410,
    comments: 64,
    rating: 4.8,
    date: "2026-07-28",
    content: "Kamu adalah copywriter senior. Buatkan 3 variasi iklan untuk produk [NAMA PRODUK] dengan target audiens [TARGET], gunakan struktur AIDA (Attention, Interest, Desire, Action), gaya bahasa santai tapi meyakinkan, maksimal 80 kata per variasi."
  },
  {
    id: "p2",
    title: "Prompt Coding: Refactor Clean Architecture",
    desc: "Bantu AI membaca kode legacy dan merestrukturisasi menjadi clean architecture dengan penjelasan tiap perubahan.",
    ai: "Claude",
    category: "coding",
    author: DEMO_USERS[1],
    views: 9800,
    likes: 754,
    copies: 2870,
    comments: 41,
    rating: 4.9,
    date: "2026-07-30",
    content: "Analisis kode berikut, identifikasi pelanggaran prinsip SOLID, lalu refactor menjadi clean architecture. Jelaskan setiap keputusan desain secara singkat dan berikan diagram struktur folder yang disarankan."
  },
  {
    id: "p3",
    title: "Poster Cyberpunk Neon Style",
    desc: "Prompt visual untuk menghasilkan poster bergaya cyberpunk dengan pencahayaan neon dan atmosfer kota futuristik.",
    ai: "Midjourney",
    category: "midjourney",
    author: DEMO_USERS[3],
    views: 21300,
    likes: 1920,
    copies: 5602,
    comments: 118,
    rating: 4.7,
    date: "2026-07-25",
    content: "cyberpunk city poster, neon lights reflecting on wet asphalt, towering holographic billboards, cinematic lighting, ultra detailed, 8k, night atmosphere --ar 2:3 --v 6"
  },
  {
    id: "p4",
    title: "Landing Page SaaS Modern",
    desc: "Prompt untuk menghasilkan struktur dan copy landing page produk SaaS lengkap dengan hero, fitur, dan CTA.",
    ai: "Gemini",
    category: "website",
    author: DEMO_USERS[2],
    views: 6700,
    likes: 402,
    copies: 1540,
    comments: 22,
    rating: 4.5,
    date: "2026-07-29",
    content: "Buatkan struktur landing page untuk produk SaaS [NAMA]. Sertakan hero section dengan headline yang jelas, 3 fitur utama, testimoni singkat, dan CTA yang kuat. Tulis dalam bahasa yang persuasif namun natural."
  },
  {
    id: "p5",
    title: "Deep Research Assistant",
    desc: "Prompt untuk riset mendalam dengan sumber terpercaya dan ringkasan terstruktur per topik.",
    ai: "Perplexity",
    category: "coding",
    author: DEMO_USERS[4],
    views: 5100,
    likes: 310,
    copies: 980,
    comments: 15,
    rating: 4.6,
    date: "2026-07-31",
    content: "Lakukan riset mendalam tentang [TOPIK]. Berikan ringkasan terstruktur dengan poin-poin utama, sertakan sumber, dan highlight kontroversi atau perdebatan yang ada jika relevan."
  },
  {
    id: "p6",
    title: "Icon Set Minimalist Line Art",
    desc: "Prompt untuk menghasilkan set ikon linear minimalis yang konsisten untuk aplikasi mobile.",
    ai: "Stable Diffusion",
    category: "image-ai",
    author: DEMO_USERS[1],
    views: 8900,
    likes: 660,
    copies: 2100,
    comments: 33,
    rating: 4.4,
    date: "2026-07-27",
    content: "minimalist line art icon set, consistent 2px stroke weight, rounded corners, single color, app icon style, white background, set of 8 icons for [KATEGORI]"
  }
];

// Ticker teks untuk hero terminal
const DEMO_TICKER = [
  "reyadit meng-upload prompt baru → 'Generator Copywriting Iklan'",
  "nadiaputri mendapat 500+ like minggu ini",
  "3.4K prompt disalin dalam 24 jam terakhir",
  "sintaw mencapai Level 5 — Prompt Engineer"
];
