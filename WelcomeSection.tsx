import type { AppLang } from "./homeTypes";

interface WelcomeSectionProps {
  lang: AppLang;
  userName?: string | null;
  onChangeLang?: (lang: AppLang) => void;
}
 const WELCOME_TEXT = {
  en: {
    tagline: "TASTE THE AREA",
    hi: (name: string) => `Hi ${name}, `,
    title: "Welcome to AREA 21",
    subtitle: "Take a breath. Relax. Enjoy your moment.",
    quote: "“Not Just a Place to Eat. A Place to Feel Good.”",
  },
  ta: {
    tagline: "சுவையின் இருப்பிடம்",
    hi: (name: string) => `வணக்கம் ${name}, `,
    title: "AREA 21-க்கு வரவேற்கிறோம்",
    subtitle: "மூச்சை இழுத்து விடுங்கள். இளைப்பாறுங்கள். உங்கள் நேரத்தை மகிழுங்கள்.",
    quote: "“சாப்பிடும் இடம் மட்டுமல்ல. நல்ல உணர்வைத் தரும் இடம்.”",
  },
  si: {
    tagline: "රසයේ තැන",
    hi: (name: string) => `ආයුබෝවන් ${name}, `,
    title: "AREA 21 වෙත සාදරයෙන් පිළිගනිමු",
    subtitle: "හුස්මක් ගන්න. සැහැල්ලුවෙන් ඉන්න. ඔබේ මොහොත විඳගන්න.",
    quote: "“කෑමට පමණක් නොව, හොඳ හැඟීමක් ලබාදෙන තැනක්.”",
  },
} as const;

export function WelcomeSection({ lang, userName, onChangeLang }: WelcomeSectionProps) {
  const t = WELCOME_TEXT[lang as keyof typeof WELCOME_TEXT] ?? WELCOME_TEXT.en;
  const cleanName = userName?.trim();
const greeting = cleanName ? t.hi(cleanName) : "";

  return (
    <section className="rounded-3xl border border-[#d4af37]/30 bg-gradient-to-b from-[#17140d] to-[#0b0b0b] p-6 text-center">
      <p className="text-xs tracking-[0.25em] text-[#d4af37] uppercase">
        {t.tagline}
      </p>
      <div className="mx-auto my-2.5 h-px w-20 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
      <h1 className="text-2xl font-semibold text-white">
        {greeting}
        {t.title}
      </h1>
      <p className="mt-2 text-sm text-neutral-300">
        {t.subtitle}
      </p>
      <p className="mt-3 text-xs italic text-[#d4af37]/90">
        {t.quote}
      </p>
    </section>
  );
}
