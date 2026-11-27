import { Lock, Unlock } from 'lucide-react';
import { Language } from '../types';
import { Translations } from '../i18n';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  isAdmin: boolean;
  onAdminToggle: () => void;
  t: Translations;
}

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'ta', label: 'தமிழ்' },
  { code: 'si', label: 'සිංහල' },
  { code: 'en', label: 'English' },
];

export function Header({ lang, onChangeLang, isAdmin, onAdminToggle, t }: HeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-40 w-full h-[54px] bg-black/95 backdrop-blur-md border-b border-[#FFD700]/25 px-3 sm:px-5 flex items-center justify-between gap-2">
        <div className="flex items-center shrink-0">
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-[0.12em] gold-gradient-text whitespace-nowrap">
            {t.brand}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center bg-[#121214] border border-[#FFD700]/25 rounded-lg p-0.5"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`px-2 sm:px-2.5 py-1.5 min-h-[34px] rounded-md text-[11px] sm:text-xs font-semibold leading-none whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'gold-gradient-bg text-black shadow-sm'
                      : 'text-neutral-300 hover:text-[#FFEA00]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onAdminToggle}
            title={isAdmin ? t.admin.lock : t.admin.unlock}
            aria-label={isAdmin ? t.admin.lock : t.admin.unlock}
            className={`min-h-[38px] min-w-[38px] px-2 rounded-lg border flex items-center justify-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isAdmin
                ? 'bg-[#FFEA00]/15 border-[#FFEA00] text-[#FFEA00]'
                : 'bg-[#121214] border-[#FFD700]/25 text-[#FFD700] hover:border-[#FFD700]/60'
            }`}
          >
            {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span className="hidden md:inline">
              {isAdmin ? t.admin.unlocked : t.admin.unlock}
            </span>
          </button>
        </div>
      </header>

      <div className="w-full bg-[#060608] border-b border-[#FFD700]/15 px-3 py-1.5 text-center">
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.08em] text-[#FFD700]/90">
          {t.tagline}
        </p>
      </div>
    </>
  );
}
