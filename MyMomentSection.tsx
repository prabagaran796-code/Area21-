import type { AppLang, MomentId, MomentOption } from "./homeTypes";

const MOMENTS: MomentOption[] = [
  {
    id: "happy",
    emoji: "☀️",
    label: { ta: "மகிழ்ச்சி", si: "Happy", en: "Happy" },
    note: {
      ta: "உங்க புன்னகையோட இன்னைக்கு இன்னும் சிறப்பா இருக்கும்.",
      si: "ඔබේ සිනහවත් සමඟ අද තවත් විශේෂයි.",
      en: "Glad your day feels bright.",
    },
  },
  {
    id: "relax",
    emoji: "☕",
    label: { ta: "நிதானம்", si: "Relax", en: "Relax" },
    note: {
      ta: "அவசரம் வேண்டாம் — நிதானமா சாப்பிடலாம்.",
      si: "හදිසි නැහැ — සැහැල්ලුවෙන් ඉන්න.",
      en: "No rush at all — settle in.",
    },
  },
  {
    id: "quiet",
    emoji: "🕯️",
    label: { ta: "அமைதி", si: "Quiet Time", en: "Quiet Time" },
    note: {
      ta: "அமைதியான ஒரு சின்ன இடைவேளை உங்களுக்காக.",
      si: "ඔබ වෙනුවෙන් නිහඬ විවේකයක්.",
      en: "A calm corner just for you.",
    },
  },
  {
    id: "family",
    emoji: "👨‍👩‍👧‍👦",
    label: { ta: "குடும்ப நேரம்", si: "Family Time", en: "Family Time" },
    note: {
      ta: "குடும்பத்தோட பகிர்ந்துக்க நல்ல உணவுகள்.",
      si: "පවුලේ අය සමඟ බෙදාගන්න රසවත් කෑම.",
      en: "Great dishes made for sharing.",
    },
  },
  {
    id: "friends",
    emoji: "🥂",
    label: { ta: "நண்பர்கள்", si: "Friends Time", en: "Friends Time" },
    note: {
      ta: "கதைகளும் சுவையும் சேரட்டும்.",
      si: "කතාබහයි රසයි එකට.",
      en: "Good company and easy ordering.",
    },
  },
];

const MOMENT_UI = {
  en: {
    title: "My Moment",
    clear: "Clear",
    reassurance: "No rush at all — settle in and enjoy your space.",
  },
  ta: {
    title: "சொகுசான இடம்",
    clear: "அழி",
    reassurance: "அவசரம் எதுவும் இல்லை — நிதானமாக அமர்ந்து உங்கள் நேரத்தை ரசியுங்கள்.",
  },
  si: {
    title: "මගේ මොහොත",
    clear: "මකන්න",
    reassurance: "කිසිම හදිස්සියක් නැහැ — සැහැල්ලුවෙන් ඉඳගෙන ඔබේ වේලාව විඳින්න.",
  },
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
    <section className="space-y-3 rounded-3xl border border-[#d4af37]/30 bg-gradient-to-b from-[#17140d] to-[#0b0b0b] p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide text-[#d4af37]">
          {t.title}
        </h2>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="text-xs text-[#d4af37]/80 underline underline-offset-2 hover:text-[#d4af37]"
          >
            {t.clear}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {MOMENTS.map((m) => {
          const selected = value === m.id;
          const label = m.label[lang as keyof typeof m.label] ?? m.label.en;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? null : m.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4af37] ${
                selected
                  ? "bg-gradient-to-r from-[#e5c158] to-[#d4af37] font-semibold text-[#090909] shadow-[0_0_12px_rgba(212,175,55,0.25)]"
                  : "border border-[#d4af37]/25 bg-[#14120d] text-neutral-200 hover:border-[#d4af37]/60"
              }`}
            >
              <span className="mr-1">{m.emoji}</span>
              {label}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#d4af37]/15 bg-[#14110b]/90 px-3 py-2 text-xs text-neutral-300">
        {active
          ? active.note[lang as keyof typeof active.note] ?? active.note.en
          : t.reassurance}
      </div>
    </section>
  );
}
