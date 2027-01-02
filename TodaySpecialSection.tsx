import { useEffect, useState } from "react";
import type { HomeDishItem } from "./homeTypes";
import type { AppLang } from "./homeTypes";

const SECTION_TEXT: Record<
  AppLang,
  {
    heading: string;
    viewAll: string;
    specialBadge: string;
    soldOut: string;
    orderNow: string;
    fallbackDish: string;
  }
> = {
  en: {
    heading: "Today's Special",
    viewAll: "View All →",
    specialBadge: "Special",
    soldOut: "SOLD OUT",
    orderNow: "Order Now",
    fallbackDish: "Dish",
  },
  ta: {
    heading: "இன்றைய சிறப்பு",
    viewAll: "அனைத்தும் →",
    specialBadge: "சிறப்பு",
    soldOut: "தீர்ந்துவிட்டது",
    orderNow: "ஆர்டர் செய்க",
    fallbackDish: "உணவு",
  },
  si: {
    heading: "අද විශේෂ",
    viewAll: "සියල්ල →",
    specialBadge: "විශේෂ",
    soldOut: "අවසන්",
    orderNow: "ඇණවුම් කරන්න",
    fallbackDish: "කෑම",
  },
};

interface TodaySpecialSectionProps {
  dishes: HomeDishItem[];
  lang?: AppLang;
  onSelectDish?: (dish: HomeDishItem) => void;
  onViewAll?: () => void;
}

function safeText(val: unknown, lang: AppLang, fallback = ""): string {
  if (typeof val === "string" || typeof val === "number") return String(val);
  if (val && typeof val === "object") {
    const obj = val as Record<string, unknown>;
    const pick = obj[lang] ?? obj.en ?? obj.ta ?? obj.si;
    if (typeof pick === "string" || typeof pick === "number") return String(pick);
  }
  return fallback;
}

function formatPrice(price: unknown): string {
  if (typeof price !== "number" || Number.isNaN(price)) return "";
  return `Rs. ${price.toLocaleString("en-US")}`;
}

interface SpecialDishCardProps {
  dish: HomeDishItem;
  lang: AppLang;
  t: (typeof SECTION_TEXT)["en"];
  onSelectDish?: (dish: HomeDishItem) => void;
}
function SpecialDishCard({ dish, lang, t, onSelectDish }: SpecialDishCardProps) {
  const title = safeText(dish.name, lang, t.fallbackDish);
  const priceText = formatPrice(dish.price);
  const canOrder = Boolean(onSelectDish && !dish.soldOut);
  const d = dish as HomeDishItem & { image?: string; photoUrl?: string };
  const imageSrc = d.imageUrl || d.image || d.photoUrl || "";

  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [imageSrc]);

  const showImage = Boolean(imageSrc) && !failed;

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#121212]">
      <div>
        <div className="relative h-32 w-full bg-[#1b1b1b]">
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-[#222222]" />
          )}

          {showImage ? (
            <img
              src={imageSrc}
              alt={title}
              loading="eager"
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => {
                setFailed(true);
                setLoaded(true);
              }}
              className={`h-full w-full object-cover transition-opacity duration-200 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center text-xs text-neutral-500">
              AREA 21
            </div>
          )}

          {dish.soldOut ? (
            <span className="absolute top-2 right-2 rounded bg-red-600/90 px-2 py-0.5 text-[10px] font-bold text-white">
              {t.soldOut}
            </span>
          ) : (
            <span className="absolute top-2 left-2 rounded bg-[#b8860b]/90 px-2 py-0.5 text-[10px] font-semibold text-white">
              {t.specialBadge}
            </span>
          )}
        </div>

        <div className="px-2.5 pt-2">
          <p className="truncate text-xs font-semibold text-white">{title}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1.5 px-2.5 pt-1.5 pb-2.5">
        <span className="truncate text-xs font-semibold text-[#d4af37]">
          {priceText}
        </span>

        {onSelectDish && (
          <button
            type="button"
            disabled={!canOrder}
            onClick={() => canOrder && onSelectDish(dish)}
            className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-bold transition-transform active:scale-95 ${
              dish.soldOut
                ? "cursor-not-allowed bg-neutral-800 text-neutral-500"
                : "bg-gradient-to-r from-[#d4af37] to-[#f0d36a] text-black"
            }`}
          >
            {dish.soldOut ? t.soldOut : t.orderNow}
          </button>
        )}
      </div>
    </div>
  );
}

export function TodaySpecialSection({
  dishes,
  lang = "en",
  onSelectDish,
  onViewAll,
}: TodaySpecialSectionProps) {
  const t = SECTION_TEXT[lang] ?? SECTION_TEXT.en;
  const safeDishes = Array.isArray(dishes) ? dishes : [];
  const specials = safeDishes.filter((d) => d.isSpecial || d.isNew).slice(0, 6);
  const list = specials.length > 0 ? specials : safeDishes.slice(0, 4);

  if (list.length === 0) return null;

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#d4af37]">
          <span>★</span>
          <span>{t.heading}</span>
        </h2>

        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-medium text-[#d4af37]/90 hover:text-[#ffe680]"
          >
            {t.viewAll}
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {list.map((dish) => (
          <SpecialDishCard
            key={dish.id}
            dish={dish}
            lang={lang}
            t={t}
            onSelectDish={onSelectDish}
          />
        ))}
      </div>
    </section>
  );
}
