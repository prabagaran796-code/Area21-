import type { AppLang } from './homeTypes';

interface WelcomeSectionProps {
  lang: AppLang;
  userName?: string | null;
  onChangeLang: (lang: AppLang) => void;
}

export function WelcomeSection({ lang, userName, onChangeLang }: WelcomeSectionProps) {
  const greeting = userName ? `Hi ${userName}, ` : '';

  return (
    <section className="rounded-3xl border border-[#d4af37]/30 bg-gradient-to-b from-[#17140d] to-[#0b0b0b] p-6 text-center">
      <div className="mb-3 flex justify-end gap-1.5">
        {(['ta', 'si', 'en'] as AppLang[]).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => onChangeLang(code)}
            className={`rounded-full px-2.5 py-1 text-xs font-medium uppercase ${
              lang === code
                ? 'bg-[#d4af37] text-[#090909]'
                : 'border border-neutral-700 text-neutral-300'
            }`}
          >
            {code}
          </button>
        ))}
      </div>

      <p className="text-xs tracking-[0.25em] text-[#d4af37] uppercase">AREA 21</p>
      <h1 className="mt-2 text-2xl font-semibold text-white">
        {greeting}Welcome to AREA 21
      </h1>
      <p className="mt-2 text-sm text-neutral-300">
        Take a breath. Relax. Enjoy your moment.
      </p>
      <p className="mt-3 text-xs italic text-[#d4af37]/90">
        “Not Just a Place to Eat. A Place to Feel Good.”
      </p>
    </section>
  );
}
