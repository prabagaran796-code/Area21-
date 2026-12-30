import { useState } from "react";
import {
  Flame,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import type { Dish, DishCategory, Language } from "../types";
import { formatLKR, getLocalizedValue, type Translations } from "../i18n";

interface MenuTabProps {
  category: DishCategory;
  lang: Language;
  t: Translations;
  dishes: Dish[];
  isAdmin: boolean;
  onOrderDish: (dish: Dish) => void;
  onToggleSoldOut: (dishId: string) => void;
  onAddDish: () => void;
  onEditDish: (dish: Dish) => void;
  onDeleteDish: (dishId: string) => void;
}

function DishImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-lg border border-[#FFD700]/20 bg-gradient-to-br from-[#1A1608] via-[#0F0F12] to-black">
        <UtensilsCrossed className="h-6 w-6 text-[#FFD700]/60" />
      </div>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full rounded-lg object-cover"
    />
  );
}

export function MenuTab({
  category,
  lang,
  t,
  dishes,
  isAdmin,
  onOrderDish,
  onToggleSoldOut,
  onAddDish,
  onEditDish,
  onDeleteDish,
}: MenuTabProps) {
  const [query, setQuery] = useState("");

  const safeDishes = Array.isArray(dishes) ? dishes : [];
  const normalizedCategory = String(category || "main").trim().toLowerCase();

  const categoryDishes = safeDishes.filter(
    (d) => String(d.category || "main").trim().toLowerCase() === normalizedCategory
  );

  const filtered = categoryDishes.filter((dish) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const allNames = `${dish.name?.en ?? ""} ${dish.name?.ta ?? ""} ${dish.name?.si ?? ""}`.toLowerCase();
    const allDesc = `${dish.description?.en ?? ""} ${dish.description?.ta ?? ""} ${dish.description?.si ?? ""}`.toLowerCase();
    return allNames.includes(q) || allDesc.includes(q);
  });

  const menuT = t.menu;
  const searchPlaceholder =
    category === "snacks"
      ? menuT.searchSnacksPlaceholder || menuT.searchPlaceholder
      : menuT.searchPlaceholder;

  const emptyText =
    category === "snacks"
      ? menuT.noSnacksFound || menuT.noDishesFound
      : menuT.noDishesFound;

  const addLabel =
    category === "snacks"
      ? (menuT.addSnack || menuT.addDish || "Add Snack").replace(/^\+\s*/, "")
      : (menuT.addDish || "Add Dish").replace(/^\+\s*/, "");

  return (
    <div className="space-y-3">
      {/* Compact Search + Admin Add Item Bar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#FFD700]/70" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-[42px] w-full rounded-xl border border-[#FFD700]/25 bg-[#0D0D0E] pr-3 pl-9 text-sm text-white placeholder:text-neutral-500 focus:border-[#FFE680] focus:outline-none"
          />
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={onAddDish}
            className="gold-gradient-bg flex h-[42px] shrink-0 items-center gap-1 rounded-xl px-3 text-xs font-bold whitespace-nowrap text-black transition-transform active:scale-[0.98] sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>{addLabel}</span>
          </button>
        )}
      </div>

      {/* Compact Full-Width Mobile Food Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#FFD700]/20 bg-[#0C0C0E] p-5 text-center text-neutral-400">
          {emptyText}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dish) => {
            const dishName = getLocalizedValue(dish.name, lang);
            const dishDesc = getLocalizedValue(dish.description, lang);
            const badgeLabel = dish.badge
              ? menuT.badges?.[dish.badge] ?? dish.badge
              : null;

            return (
              <article
                key={dish.id}
                className={`flex flex-col justify-between rounded-xl border bg-[#0B0B0D] p-2.5 transition-colors ${
                  dish.soldOut
                    ? "border-red-500/35 opacity-85"
                    : "border-[#FFD700]/25 hover:border-[#FFD700]/55"
                }`}
              >
                <div className="flex items-stretch gap-2.5">
                  <div className="aspect-[4/3] w-[100px] shrink-0 overflow-hidden rounded-lg bg-[#141417] sm:w-[114px]">
                    <DishImage src={dish.image} alt={dishName} />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
                    <div className="space-y-0.5">
                      {badgeLabel && (
                        <div className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wide text-[#FFE680]">
                          {dish.badge === "chefs_pick" ? (
                            <Sparkles className="h-3 w-3 shrink-0" />
                          ) : (
                            <Flame className="h-3 w-3 shrink-0" />
                          )}
                          <span className="truncate">{badgeLabel}</span>
                        </div>
                      )}

                      <h3 className="text-sm leading-snug font-bold break-words text-white">
                        {dishName}
                      </h3>

                      <p className="line-clamp-2 text-[11px] leading-snug text-neutral-400 sm:text-xs">
                        {dishDesc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="min-w-0">
                        <span className="block font-mono text-sm font-bold whitespace-nowrap text-[#FFE680] tabular-nums">
                          {formatLKR(dish.price)}
                        </span>
                        <span
                          className={`inline-block text-[10px] font-bold whitespace-nowrap ${
                            dish.soldOut ? "text-red-400" : "text-emerald-400"
                          }`}
                        >
                          {dish.soldOut ? menuT.soldOut : menuT.available}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={dish.soldOut}
                        onClick={() => onOrderDish(dish)}
                        className={`min-h-[36px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform active:scale-[0.97] ${
                          dish.soldOut
                            ? "cursor-not-allowed bg-neutral-800 text-neutral-500"
                            : "gold-gradient-bg text-black shadow-sm"
                        }`}
                      >
                        {dish.soldOut ? menuT.soldOut : menuT.orderBtn}
                      </button>
                    </div>
                  </div>
                </div>

                {isAdmin && (
                  <div className="mt-2 grid grid-cols-3 gap-1.5 border-t border-[#FFD700]/15 pt-2">
                    <button
                      type="button"
                      onClick={() => onToggleSoldOut(dish.id)}
                      className={`min-h-[34px] truncate rounded-lg border px-2 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        dish.soldOut
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                          : "border-red-500/35 bg-red-500/15 text-red-300"
                      }`}
                    >
                      {dish.soldOut ? menuT.markAvailable : menuT.markSoldOut}
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditDish(dish)}
                      className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg border border-[#FFD700]/25 bg-[#151518] px-2 text-[11px] font-semibold whitespace-nowrap text-[#FFD700]"
                    >
                      <Pencil className="h-3 w-3" />
                      <span className="truncate">{menuT.editDish}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteDish(dish.id)}
                      className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg border border-red-500/30 bg-[#151518] px-2 text-[11px] font-semibold whitespace-nowrap text-red-300"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span className="truncate">{menuT.deleteDish}</span>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
