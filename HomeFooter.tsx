import type { AppLang } from "./homeTypes";

const FOOTER_TEXT: Record<
  AppLang,
  { thanks: string; rights: string; contact: string }
> = {
  en: {
    thanks: "Thank you for spending your moment with AREA 21.",
    rights: "All rights reserved.",
    contact: "Contact Us",
  },
  ta: {
    thanks: "AREA 21-உடன் உங்கள் தருணத்தை செலவிட்டதற்கு நன்றி.",
    rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    contact: "தொடர்பு கொள்ள",
  },
  si: {
    thanks: "AREA 21 සමඟ ඔබේ මොහොත ගත කළාට ස්තූතියි.",
    rights: "සියලුම හිමිකම් ඇවිරිණි.",
    contact: "අප හා සම්බන්ධ වන්න",
  },
};

interface HomeFooterProps {
  lang?: AppLang;
  onContact?: () => void;
}

export function HomeFooter({ lang = "en", onContact }: HomeFooterProps) {
  const t =
    FOOTER_TEXT[lang as keyof typeof FOOTER_TEXT] ?? FOOTER_TEXT.en;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-4 space-y-2 border-t border-[#d4af37]/20 pt-4 pb-6 text-center text-xs text-neutral-400">
      <p className="text-neutral-300">{t.thanks}</p>
      {onContact && (
        <button
          type="button"
          onClick={onContact}
          className="rounded text-[11px] font-medium text-[#d4af37] underline underline-offset-4 transition hover:text-[#ffe680] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4af37]"
        >
          {t.contact}
        </button>
      )}
      <p className="text-[10px] text-neutral-500">
        © {year} AREA 21. {t.rights}
      </p>
    </footer>
  );
}
