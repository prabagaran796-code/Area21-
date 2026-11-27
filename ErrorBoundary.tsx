import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { FIREBASE_PROJECT_ID, FIRESTORE_DATABASE_ID } from '../firebase';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
  isQuotaError: boolean;
  isSpecificDailyReadQuota: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
    isQuotaError: false,
    isSpecificDailyReadQuota: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    const raw = error?.message || 'Unexpected error';
    const isQuotaError = raw.includes('Quota exceeded');
    const isSpecificDailyReadQuota = raw.includes(
      "Quota exceeded for quota metric 'Free daily read units per project (free tier database)'"
    );
    return {
      hasError: true,
      message: raw,
      isQuotaError,
      isSpecificDailyReadQuota,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('AREA 21 ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const upgradeUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/firestore/databases/${FIRESTORE_DATABASE_ID}/data?openUpgradeDialog=true`;

    return (
      <div className="min-h-[100dvh] w-full bg-black text-neutral-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0B0B0D] border border-[#FFD700]/40 rounded-2xl p-5 space-y-3 text-center">
          <div className="w-11 h-11 rounded-xl bg-[#FFD700]/15 border border-[#FFD700]/35 flex items-center justify-center mx-auto text-[#FFEA00]">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h1 className="text-base font-bold text-[#FFD700]">AREA 21 Cloud Sync Notice</h1>
          {this.state.isQuotaError ? (
            <div className="space-y-2 text-xs text-neutral-300 leading-relaxed">
              <p>
                Daily cloud database quota exceeded. The free tier quota resets tomorrow. You can
                review Enterprise Spark limits in Firebase pricing.
              </p>
              {this.state.isSpecificDailyReadQuota && (
                <a
                  href={upgradeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-[#FFEA00] underline font-semibold"
                >
                  Open Firestore Database Upgrade Dialog
                </a>
              )}
            </div>
          ) : (
            <p className="text-xs text-neutral-300 break-words leading-relaxed">
              {this.state.message}
            </p>
          )}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="w-full h-11 rounded-xl gold-gradient-bg text-black font-bold text-xs inline-flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reload AREA 21</span>
          </button>
        </div>
      </div>
    );
  }
}
