import { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { Translations } from '../i18n';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface AddToHomeScreenProps {
  t: Translations;
}

export function AddToHomeScreen({ t }: AddToHomeScreenProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleAction = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        setShowGuide(false);
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <section className="bg-[#0B0B0D] border border-[#FFD700]/30 rounded-xl px-3 py-2.5 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-black border border-[#FFD700]/45 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src="/pwa-192x192.png"
              alt="AREA 21"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <Smartphone className="w-4 h-4 text-[#FFEA00] hidden" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-[#FFD700] truncate">
              {t.pwa.cardTitle}
            </p>
            <p className="text-[11px] text-neutral-400 leading-snug line-clamp-1">
              {t.pwa.cardSub}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAction}
          className="min-h-[40px] px-3.5 rounded-lg gold-gradient-bg text-black text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-[0.98] transition-transform shadow-sm"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{isInstallable ? t.pwa.installNow : t.pwa.buttonLabel}</span>
        </button>
      </section>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full sm:max-w-sm bg-[#0B0B0D] border-t sm:border border-[#FFD700]/35 rounded-t-2xl sm:rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Share className="w-4 h-4 text-[#FFEA00]" />
                <h3 className="text-sm font-bold text-[#FFD700]">{t.pwa.modalTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t.pwa.gotIt}
                className="w-8 h-8 rounded-lg bg-[#161619] text-neutral-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#131317] border border-[#FFD700]/20 rounded-xl p-3 space-y-2 text-xs text-neutral-200 leading-relaxed">
              {isIOS ? (
                <>
                  <p>{t.pwa.iosStep1}</p>
                  <p>{t.pwa.iosStep2}</p>
                </>
              ) : (
                <>
                  <p>{t.pwa.androidStep1}</p>
                  <p>{t.pwa.androidStep2}</p>
                  <div className="pt-2 border-t border-[#FFD700]/15 text-neutral-400 space-y-1">
                    <p>{t.pwa.iosStep1}</p>
                    <p>{t.pwa.iosStep2}</p>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full h-[42px] rounded-xl gold-gradient-bg text-black font-extrabold text-xs sm:text-sm"
            >
              {t.pwa.gotIt}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
