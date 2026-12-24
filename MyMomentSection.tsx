import type { AppLang, MomentId, MomentOption } from "./homeTypes";

const MOMENTS: MomentOption[] = [
  {
    id: "happy",
    emoji: "☀️",
    label: { ta: "Happy", si: "Happy", en: "Happy" },
    note: {
      ta: "உங்க புன்னகையோட இன்னைக்கு இன்னும் சிறப்பா இருக்கும்.",
      si: "ඔබේ සිනහවත් සමඟ අද තවත් විශේෂයි.",
      en: "Glad your day feels bright.",
    },
  },
  {
    id: "relax",
    emoji: "☕",
    label: { ta: "Relax", si: "Relax", en: "Relax" },
    note: {
      ta: "அவசரம் வேண்டாம் — நிதானமா சாப்பிடலாம்.",
      si: "හදිසි නැහැ — සැහැල්ලුවෙන් ඉන්න.",
      en: "No rush at all — settle in.",
    },
  },
  {
    id: "quiet",
    emoji: "🕯️",
    label: { ta: "Quiet Time", si: "Quiet Time", en: "Quiet Time" },
    note: {
      ta: "அமைதியான ஒரு சின்ன இடைவேளை உங்களுக்காக.",
      si: "ඔබ වෙනුවෙන් නිහඬ විවේකයක්.",
      en: "A calm corner just for you.",
    },
  },
  {
    id: "family",
    emoji: "👨‍👩‍👧‍👦",
    label: { ta: "Family Time", si: "Family Time", en: "Family Time" },
    note: {
      ta: "குடும்பத்தோட பகிர்ந்துக்க நல்ல உணவுகள்.",
      si: "පවුලේ අය සමඟ බෙදාගන්න රසවත් කෑම.",
      en: "Great dishes made for sharing.",
    },
  },
  {
    id: "friends",
    emoji: "🥂",
    label: { ta: "Friends Time", si: "Friends Time", en: "Friends Time" },
    note: {
      ta: "கதைகளும் சுவையும் சேரட்டும்.",
      si: "කතාබහයි රසයි එකට.",
      en: "Good company and easy ordering.",
    },
  },
];

const MOMENT_UI = {
  en: { title: "My Moment", clear: "Clear" },
  ta: { title: "சொகுசான இடம்", clear: "அழி" },
  si: { title: "මගේ මොහොත", clear: "මකන්න" },
} as const;

interface MyMomentSectionProps {
  lang: AppLang;
  value: MomentId | null;
  onChange: (value: MomentId | null) => void;
}

export function MyMomentSection({
  lang,
  value,
  onChange,
}: MyMomentSectionProps) {
  const active = MOMENTS.find((m) => m.id === value) ?? null;
  const t = MOMENT_UI[lang as keyof typeof MOMENT_UI] ?? MOMENT_UI.en;

  return (
    <section className="space-y-3 rounded-2xl border border-neutral-800 bg-[#111111] p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#d4af37]">{t.title}</h2>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="text-xs text-neutral-400 underline"
          >
            {t.clear}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {MOMENTS.map((m) => {
          const selected = value === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onChange(selected ? null : m.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition ${
                selected
                  ? "bg-[#d4af37] font-semibold text-[#090909]"
                  : "border border-neutral-700 bg-[#181818] text-neutral-200"
              }`}
            >
              {m.emoji} {m.label[lang]}
            </button>
          );
        })}
      </div>

      {active && (
        <p className="rounded-xl bg-[#18150e] px-3 py-2 text-xs text-neutral-200">
          {active.note[lang]}
        </p>
      )}
    </section>
  );
}
