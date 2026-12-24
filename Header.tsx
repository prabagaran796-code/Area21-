import { useRef, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { Language } from './types';
import { Translations } from './i18n';
import logoImg from './logo.png';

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
  const [revealAdmin, setRevealAdmin] = useState(false);
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  const handleSecretTap = () => {
    tapCountRef.current += 1;

    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current);
    }

    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      setRevealAdmin((prev) => !prev);
      return;
    }

    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 900);
  };

  const showAdminButton = isAdmin || revealAdmin;

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-[54px] bg-black/95 backdrop-blur-md border-b border-[#FFD700]/25 px-3 sm:px-5 flex items-center justify-between gap-2">
        <div className="flex items-center shrink-0">
                  <img
                        src={logoImg}
                     alt={t.brand || 'AREA 21'}
            className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-contain bg-black p-0.5 ring-1 ring-[#FFD700]/70 shadow-sm"
          />
         </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center bg-[#121216] border border-[#FFD700]/25 rounded-lg p-0.5"
          >
            {LANG_OPTIONS.map((option) => {
              const active = lang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onChangeLang(option.code)}
                  className={`px-2 sm:px-2.5 py-1 sm:py-1.5 min-h-[34px] rounded-md text-[11px] sm:text-xs font-semibold leading-none whitespace-nowrap shrink-0 ${
                    active
                      ? 'gold-gradient-bg text-black shadow-sm'
                      : 'text-neutral-300 hover:text-[#FFE680]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {showAdminButton && (
            <button
              type="button"
              onClick={onAdminToggle}
              title={isAdmin ? t.admin.lock : t.admin.unlock}
              aria-label={isAdmin ? t.admin.lock : t.admin.unlock}
              className={`min-h-[38px] min-w-[38px] px-2 rounded-lg border flex items-center justify-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                isAdmin
                  ? 'bg-[#FFE680]/15 border-[#FFE680] text-[#FFE680]'
                  : 'bg-[#121216] border-[#FFD700]/25 text-[#FFD700] hover:border-[#FFD700]/60'
              }`}
            >
              {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span className="hidden md:inline">{isAdmin ? t.admin.unlocked : t.admin.unlock}</span>
            </button>
          )}
        </div>
      </header>

      <div
        onClick={handleSecretTap}
        className="w-full bg-[#060608] border-b border-[#FFD700]/15 px-3 py-1.5 text-center select-none cursor-pointer"
      >
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.08em] text-[#FFD700]/90">
          {t.tagline}
        </p>
      </div>
    </>
  );
}
