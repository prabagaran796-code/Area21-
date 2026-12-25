import {
  ChevronRight,
  ClipboardList,
  Heart,
  Phone,
  ShoppingCart,
  UtensilsCrossed,
} from "lucide-react";
import type { AppLang } from "./homeTypes";

interface QuickActionsProps {
  lang?: AppLang;
  onViewMenu: () => void;
  onOrderFood: () => void;
  onMyOrders: () => void;
  onFavorites: () => void;
  onContact: () => void;
}

const QUICK_ACTION_TEXT = {
  en: {
    viewMenu: "View Menu",
    orderFood: "Order Food",
    myOrders: "My Orders",
    myFavorites: "My Favorites",
    contact: "Contact AREA 21",
  },
  ta: {
    viewMenu: "மெனுவைப் பார்க்க",
    orderFood: "உணவு ஆர்டர் செய்ய",
    myOrders: "எனது ஆர்டர்கள்",
    myFavorites: "எனது விருப்பங்கள்",
    contact: "AREA 21 உடன் தொடர்பு கொள்ள",
  },
  si: {
    viewMenu: "මෙනුව බලන්න",
    orderFood: "කෑම ඇණවුම් කරන්න",
    myOrders: "මගේ ඇණවුම්",
    myFavorites: "මගේ ප්‍රියතම",
    contact: "AREA 21 සම්බන්ධ කරගන්න",
  },
} as const;

export function QuickActions({
  lang = "en",
  onViewMenu,
  onOrderFood,
  onMyOrders,
  onFavorites,
  onContact,
}: QuickActionsProps) {
  const t =
    QUICK_ACTION_TEXT[lang as keyof typeof QUICK_ACTION_TEXT] ??
    QUICK_ACTION_TEXT.en;

  return (
    <section className="grid grid-cols-2 gap-2.5">
      <button
        type="button"
        onClick={onViewMenu}
        className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-[#d4af37]/30 bg-[#141414] px-3.5 py-3 text-left text-sm font-medium text-white transition hover:border-[#d4af37]/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4af37] active:scale-[0.98]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <UtensilsCrossed className="h-4 w-4 shrink-0 text-[#d4af37]" />
          <span className="truncate">{t.viewMenu}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#d4af37]/80" />
      </button>

      <button
        type="button"
        onClick={onOrderFood}
        className="flex min-w-0 items-center justify-between gap-2 rounded-2xl bg-gradient-to-r from-[#e5c158] to-[#d4af37] px-3.5 py-3 text-left text-sm font-semibold text-[#090909] shadow-[0_0_12px_rgba(212,175,55,0.2)] transition focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4af37] active:scale-[0.98]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <ShoppingCart className="h-4 w-4 shrink-0 text-[#090909]" />
          <span className="truncate">{t.orderFood}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#090909]" />
      </button>

      <button
        type="button"
        onClick={onMyOrders}
        className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-[#d4af37]/30 bg-[#141414] px-3.5 py-3 text-left text-sm text-white transition hover:border-[#d4af37]/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4af37] active:scale-[0.98]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <ClipboardList className="h-4 w-4 shrink-0 text-[#d4af37]" />
          <span className="truncate">{t.myOrders}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#d4af37]/80" />
      </button>

      <button
        type="button"
        onClick={onFavorites}
        className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-[#d4af37]/30 bg-[#141414] px-3.5 py-3 text-left text-sm text-white transition hover:border-[#d4af37]/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4af37] active:scale-[0.98]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Heart className="h-4 w-4 shrink-0 text-[#d4af37]" />
          <span className="truncate">{t.myFavorites}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#d4af37]/80" />
      </button>

      <button
        type="button"
        onClick={onContact}
        className="col-span-2 flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-[#d4af37]/35 bg-[#12110c] px-4 py-3 text-left text-sm font-medium text-[#d4af37] transition hover:border-[#d4af37]/65 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4af37] active:scale-[0.98]"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Phone className="h-4 w-4 shrink-0 text-[#d4af37]" />
          <span className="truncate">{t.contact}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#d4af37]" />
      </button>
    </section>
  );
}
