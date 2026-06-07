export type GameInfo = {
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  duration: string;
  players: string;
  accent: string;
  href: string;
};

export const games: GameInfo[] = [
  {
    slug: "flappy-bird",
    title: "فلاپی برد",
    description: "پرواز کوتاه، واکنش سریع و عبور از لوله‌ها بدون برخورد.",
    category: "آرکید",
    difficulty: "متوسط",
    duration: "۲ دقیقه",
    players: "تک‌نفره",
    accent: "from-sky-400 to-lime-300",
    href: "/games/flappy-bird",
  },
  {
    slug: "memory-match",
    title: "کارت‌های حافظه",
    description: "کارت‌های مشابه را پیدا کن و با کمترین حرکت صفحه را پاک کن.",
    category: "فکری",
    difficulty: "آسان",
    duration: "۳ دقیقه",
    players: "تک‌نفره",
    accent: "from-fuchsia-400 to-rose-300",
    href: "/games/memory-match",
  },
  {
    slug: "reaction-rush",
    title: "شتاب واکنش",
    description: "وقتی صفحه سبز شد کلیک کن و رکورد سرعتت را بسنج.",
    category: "مهارتی",
    difficulty: "آسان",
    duration: "۱ دقیقه",
    players: "تک‌نفره",
    accent: "from-amber-300 to-emerald-300",
    href: "/games/reaction-rush",
  },
];
