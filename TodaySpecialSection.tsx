import type { HomeDishItem } from './homeTypes';
import type { AppLang } from './homeTypes';

interface TodaySpecialSectionProps {
  dishes: HomeDishItem[];
  onSelectDish?: (dish: HomeDishItem) => void;
  }
function safeText(val: unknown, lang: AppLang, fallback = ''): string {
  if (typeof val === 'string' || typeof val === 'number') return String(val);
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    const pick = obj[lang] ?? obj.en ?? obj.ta ?? obj.si;
    if (typeof pick === 'string' || typeof pick === 'number') return String(pick);
  }
  return fallback;
}

export function TodaySpecialSection({ dishes, onSelectDish }: TodaySpecialSectionProps) {
  const specials = dishes.filter((d) => d.isSpecial || d.isNew).slice(0, 6);
  const list = specials.length > 0 ? specials : dishes.slice(0, 4);

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold text-[#d4af37]">Today&apos;s Special</h2>
      <div className="grid grid-cols-2 gap-3">
        {list.map((dish) => (
          <div
            key={dish.id}
            className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#121212]"
          >
            <div className="relative h-28 w-full bg-[#1b1b1b]">
              {dish.imageUrl ? (
                <img
                  src={dish.imageUrl}
                  alt={safeText(dish.name, 'en', 'Dish')}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-neutral-500">
                  AREA 21
                </div>
              )}
              {dish.soldOut && (
                <span className="absolute top-2 right-2 rounded bg-red-600/90 px-2 py-0.5 text-[10px] font-bold text-white">
                  SOLD OUT
                </span>
              )}
            </div>
            <div className="p-2.5">
               <p className="truncate text-xs font-medium text-white">{safeText(dish.name, 'en', 'Dish')}</p> 
              {typeof dish.price === 'number' && (
                <p className="mt-1 text-xs text-[#d4af37]">Rs. {dish.price}</p>
              )}
              {onSelectDish && !dish.soldOut && (
                <button
                  type="button"
                  onClick={() => onSelectDish(dish)}
                  className="mt-2 w-full rounded-lg border border-[#d4af37]/40 py-1 text-[11px] text-[#d4af37]"
                >
                  Order
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
