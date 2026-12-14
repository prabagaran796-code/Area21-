import { useState } from 'react';
import { Flame, Pencil, Plus, Search, Sparkles, Trash2, UtensilsCrossed } from 'lucide-react';
import { Dish, DishCategory, Language } from '../types';
import { formatLKR, getLocalizedValue, Translations } from '../i18n';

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

function DishImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1A1608] via-[#0F0F12] to-black flex items-center justify-center border border-[#FFD700]/20 rounded-lg">
        <UtensilsCrossed className="w-6 h-6 text-[#FFD700]/60" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover rounded-lg"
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
  const [query, setQuery] = useState('');

  const safeDishes = Array.isArray(dishes) ? dishes : [];
const normalizedCategory = String(category || 'main').trim().toLowerCase();
const categoryDishes = safeDishes.filter(
  (d) => String(d.category || 'main').trim().toLowerCase() === normalizedCategory
);
  const filtered = categoryDishes.filter((dish) => {
    const q = query.trim().toLowerCase();
  if (!q) return true;
  const allNames = `${dish.name?.en ?? ''} ${dish.name?.ta ?? ''} ${dish.name?.si ?? ''}`.toLowerCase();
  const allDesc = `${dish.description?.en ?? ''} ${dish.description?.ta ?? ''} ${dish.description?.si ?? ''}`.toLowerCase();
  return allNames.includes(q) || allDesc.includes(q);
});
 const searchPlaceholder =
    category === 'snacks' ? t.menu.searchSnacksPlaceholder : t.menu.searchPlaceholder;
  const emptyText = category === 'snacks' ? t.menu.noSnacksFound : t.menu.noDishesFound;
  const addLabel =
    category === 'snacks'
      ? t.menu.addSnack.replace(/^\+\s*/, '')
      : t.menu.addDish.replace(/^\+\s*/, '');

  return (
    <div className="space-y-3">
      {/* Compact Search + Admin Add Item Bar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#FFD700]/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full h-[42px] pl-9 pr-3 rounded-xl bg-[#0D0D10] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-sm text-white placeholder:text-neutral-500"
          />
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={onAddDish}
            className="h-[42px] px-3 sm:px-4 rounded-xl gold-gradient-bg text-black text-xs sm:text-sm font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 active:scale-[0.98] transition-transform"
          >
            <Plus className="w-4 h-4" />
            <span>{addLabel}</span>
          </button>
        )}
      </div>

      {/* Compact Full-Width Mobile Food Cards (zero awkward title truncation) */}
      {filtered.length === 0 ? (
        <div className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-5 text-center text-sm text-neutral-400">
          {emptyText}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
          {filtered.map((dish) => {
            const dishName = getLocalizedValue(dish.name, lang);
            const dishDesc = getLocalizedValue(dish.description, lang);

            return (
              <article
                key={dish.id}
                className={`bg-[#0B0B0D] border rounded-xl p-2.5 flex flex-col justify-between transition-colors ${
                  dish.soldOut
                    ? 'border-red-500/35 opacity-85'
                    : 'border-[#FFD700]/25 hover:border-[#FFD700]/55'
                }`}
              >
                <div className="flex items-stretch gap-2.5">
                  <div className="w-[100px] sm:w-[114px] aspect-[4/3] shrink-0 overflow-hidden rounded-lg bg-[#141417]">
                    <DishImage src={dish.image} alt={dishName} />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                    <div className="space-y-0.5">
                      {dish.badge && (
                        <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#FFEA00] tracking-wide">
                          {dish.badge === 'chefs_pick' ? (
                            <Sparkles className="w-3 h-3 shrink-0" />
                          ) : (
                            <Flame className="w-3 h-3 shrink-0" />
                          )}
                          <span>{t.menu.badges[dish.badge]}</span>
                        </div>
                      )}

                      <h3 className="text-sm font-bold text-white leading-snug break-words">
                        {dishName}
                      </h3>

                      <p className="text-[11px] sm:text-xs text-neutral-400 leading-snug line-clamp-2">
                        {dishDesc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="min-w-0">
                        <span className="block text-sm font-bold text-[#FFEA00] font-mono-num whitespace-nowrap">
                          {formatLKR(dish.price)}
                        </span>
                        <span
                          className={`inline-block text-[10px] font-bold whitespace-nowrap ${
                            dish.soldOut ? 'text-red-400' : 'text-emerald-400'
                          }`}
                        >
                          {dish.soldOut ? t.menu.soldOut : t.menu.available}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={dish.soldOut}
                        onClick={() => onOrderDish(dish)}
                        className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-transform active:scale-[0.97] ${
                          dish.soldOut
                            ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                            : 'gold-gradient-bg text-black shadow-sm'
                        }`}
                      >
                        {dish.soldOut ? t.menu.soldOut : t.menu.orderBtn}
                      </button>
                    </div>
                  </div>
                </div>

                {isAdmin && (
                  <div className="mt-2 pt-2 border-t border-[#FFD700]/15 grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleSoldOut(dish.id)}
                      className={`min-h-[34px] px-2 rounded-lg text-[11px] font-semibold border whitespace-nowrap truncate transition-colors ${
                        dish.soldOut
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : 'bg-red-500/15 border-red-500/35 text-red-300'
                      }`}
                    >
                      {dish.soldOut ? t.menu.markAvailable : t.menu.markSoldOut}
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditDish(dish)}
                      className="min-h-[34px] px-2 rounded-lg text-[11px] font-semibold bg-[#151518] border border-[#FFD700]/25 text-[#FFD700] inline-flex items-center justify-center gap-1 whitespace-nowrap"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>{t.menu.editDish}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteDish(dish.id)}
                      className="min-h-[34px] px-2 rounded-lg text-[11px] font-semibold bg-[#151518] border border-red-500/30 text-red-300 inline-flex items-center justify-center gap-1 whitespace-nowrap"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{t.menu.deleteDish}</span>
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
