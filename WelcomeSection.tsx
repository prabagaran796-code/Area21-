import type { AppLang } from './homeTypes';

interface WelcomeSectionProps {
  lang: AppLang;
  userName?: string | null;
  onChangeLang: (lang: AppLang) => void;
}

export function WelcomeSection({ lang, userName, onChangeLang }: WelcomeSectionProps) {
  const greeting = userName ? `Hi ${userName}, ` : '';

  return (
    <section className="rounded-3xl border border-[#d4af37]/30 bg-gradient-to-b from-[#17140c] to-[#0b0b0b] p-6 text-center">
      <p className="text-xs tracking-[0.25em] text-[#d4af37] uppercase">TASTE THE AREA</p>
      <div className="mx-auto my-2.5 h-px w-20 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
      <h1 className="text-2xl font-semibold text-white">
        {greeting}Welcome to AREA 21
      </h1>
      <p className="mt-2 text-sm text-neutral-300">
        Take a breath. Relax. Enjoy your moment.
      </p>
      <p className="mt-3 text-sm italic text-[#d4af37]/90">
        "Not Just a Place to Eat. A Place to Feel Good."
      </p>
    </section>
  );
}
