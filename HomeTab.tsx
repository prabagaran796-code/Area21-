import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChefHat,
  Clock,
  Cookie,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { Dish, Language, Order, TabId, TasteComment } from '../types';
import { formatLKR, formatTimeAgo, getLocalizedValue, Translations } from '../i18n';
import { AddToHomeScreen } from './AddToHomeScreen';

interface HomeTabProps {
  lang: Language;
  t: Translations;
  dishes: Dish[];
  orders: Order[];
  myOrders: Order[];
  comments: TasteComment[];
  isAdmin: boolean;
  catalogPending: boolean;
  onUnlockAdmin: () => void;
  onNavigate: (tab: TabId) => void;
  onResetSummary: () => void;
}

export function HomeTab({
  lang,
  t,
  dishes,
  orders,
  myOrders,
  comments,
  isAdmin,
  catalogPending,
  onUnlockAdmin,
  onNavigate,
  onResetSummary,
}: HomeTabProps) {
  const safeDishes = Array.isArray(dishes) ? dishes : [];
  const safeOrders = Array.isArray(orders) ? orders : [];
  const safeMyOrders = Array.isArray(myOrders) ? myOrders : [];
  const safeComments = Array.isArray(comments) ? comments : [];

  const openOrdersCount = safeOrders.filter((o) => o.status !== 'completed').length;
  const soldOutDishes = safeDishes.filter((d) => d.soldOut);
  const tableOrdersCount = safeOrders.filter((o) => o.orderType === 'table').length;
  const takeawayOrdersCount = safeOrders.filter((o) => o.orderType === 'takeaway').length;
  const estimatedSales = safeOrders.reduce(
    (sum, o) => sum + (Number(o.totalPrice) || 0),
    0
  );

  const recentComments = [...safeComments]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 4);

  const sortedMyOrders = [...safeMyOrders].sort((a, b) => b.createdAt - a.createdAt);

  const getDishNameById = (dishId: string) => {
    const found = safeDishes.find((d) => d.id === dishId);
    return found ? getLocalizedValue(found.name, lang) : '';
  };

  return (
    <div className="space-y-3">
      {/* Compact Luxury Hero Banner */}
      <section className="bg-gradient-to-br from-[#161103] via-[#060607] to-black border border-[#FFD700]/45 rounded-xl px-3.5 py-3 sm:px-5 sm:py-3.5">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide gold-gradient-text leading-tight text-balance">
          Taste the AREA
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-neutral-300 leading-snug">
          {t.home.heroSubtitle}
        </p>
      </section>

      {!isAdmin && catalogPending && (
        <section className="bg-[#120F04] border border-[#FFD700]/40 rounded-xl p-3 flex items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#FFEA00]">{t.admin.catalogPendingTitle}</p>
            <p className="text-[11px] text-neutral-300 leading-snug">{t.admin.catalogPendingSub}</p>
          </div>
          <button
            type="button"
            onClick={onUnlockAdmin}
            className="px-3 py-2 rounded-lg gold-gradient-bg text-black text-xs font-bold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
          >
            {t.admin.unlock}
          </button>
        </section>
      )}

      {isAdmin ? (
        <>
          {/* Admin-only Top 3 Compact Live KPI Cards */}
          <section className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="text-left bg-[#0C0C0E] border border-[#FFD700]/25 hover:border-[#FFD700]/60 rounded-xl p-2.5 sm:p-3 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
            >
              <p className="text-[11px] sm:text-xs font-medium text-neutral-400 truncate">
                {t.home.openOrders}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold text-[#FFEA00] tabular-nums leading-none">
                {openOrdersCount}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-left bg-[#0C0C0E] border border-[#FFD700]/25 hover:border-[#FFD700]/60 rounded-xl p-2.5 sm:p-3 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
            >
              <p className="text-[11px] sm:text-xs font-medium text-neutral-400 truncate">
                {t.home.soldOutItems}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold text-[#FFD700] tabular-nums leading-none">
                {soldOutDishes.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('comments')}
              className="text-left bg-[#0C0C0E] border border-[#FFD700]/25 hover:border-[#FFD700]/60 rounded-xl p-2.5 sm:p-3 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
            >
              <p className="text-[11px] sm:text-xs font-medium text-neutral-400 truncate">
                {t.home.newComments}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold text-white tabular-nums leading-none">
                {safeComments.length}
              </p>
            </button>
          </section>

          {/* Admin-only Daily Summary */}
          <section className="bg-[#0C0C0E] border border-[#FFD700]/30 rounded-xl p-3 sm:p-4">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h2 className="text-sm sm:text-base font-bold text-[#FFD700] tracking-wide">
                {t.home.dailySummary}
              </h2>
              <div className="flex items-center gap-2">
                {safeOrders.length > 0 && (
                  <button
                    type="button"
                    onClick={onResetSummary}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161616] border border-[#FFD700]/30 text-[11px] font-semibold text-[#FFEA00] hover:border-[#FFEA00] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{t.admin.resetSummary}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg gold-gradient-bg text-black text-xs font-bold whitespace-nowrap active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
                >
                  <span>{t.home.browseMenu}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#FFD700]/15">
              <div>
                <p className="text-[11px] text-neutral-400 truncate">{t.home.forTableCount}</p>
                <p className="text-base sm:text-lg font-bold text-white tabular-nums">
                  {tableOrdersCount}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-neutral-400 truncate">{t.home.takeAwayCount}</p>
                <p className="text-base sm:text-lg font-bold text-white tabular-nums">
                  {takeawayOrdersCount}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-neutral-400 truncate">{t.home.estimatedSales}</p>
                <p className="text-sm sm:text-base font-bold text-[#FFEA00] font-mono-num">
                  {formatLKR(estimatedSales)}
                </p>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* Customer View: Quick Explore + Personal Order Status ONLY */
        <section className="bg-[#0C0C0E] border border-[#FFD700]/30 rounded-xl p-3 sm:p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-bold text-[#FFD700]">
              {sortedMyOrders.length > 0
                ? t.home.myOrderStatusTitle
                : t.home.noCustomerOrdersTitle}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex max-w-full items-center gap-1 px-2.5 py-1.5 rounded-lg gold-gradient-bg text-black text-xs font-bold leading-tight whitespace-normal break-words active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
              >
                <span>{t.home.browseMenu}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('snacks')}
                className="inline-flex max-w-full items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#161616] border border-[#FFD700]/35 text-[#FFEA00] text-xs font-bold leading-tight whitespace-normal break-words active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
              >
                <Cookie className="w-3.5 h-3.5 shrink-0" />
                <span>{t.home.browseSnacks}</span>
              </button>
            </div>
          </div>

          {sortedMyOrders.length === 0 ? (
            <p className="text-xs text-neutral-300 leading-relaxed">
              {t.home.noCustomerOrdersSub}
            </p>
          ) : (
            <div className="space-y-2 pt-1 border-t border-[#FFD700]/15">
              {sortedMyOrders.map((order) => {
                const isReady = order.status === 'ready';
                const statusLabel = t.orders.statuses[order.status] ?? order.status;
                return (
                  <div
                    key={order.id}
                    className={`rounded-xl p-2.5 border space-y-2 ${
                      isReady
                        ? 'bg-[#171406] border-[#FFEA00] ring-1 ring-[#FFEA00]/50'
                        : 'bg-[#121216] border-[#FFD700]/20'
                    }`}
                  >
                    {isReady && (
                      <div className="gold-gradient-bg text-black rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs font-extrabold tracking-wide">
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {order.orderType === 'takeaway'
                              ? t.orders.readyForPickup
                              : t.home.orderReadyNow}
                          </span>
                        </span>
                        <span className="font-mono-num text-[11px]">
                          #{order.id.slice(-4).toUpperCase()}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                          {getLocalizedValue(order.dishName, lang)}{' '}
                          <span className="text-[#FFEA00] font-mono-num">×{order.quantity}</span>
                        </p>
                        <p className="text-[11px] text-neutral-400 flex items-center gap-1.5">
                          <span className="font-mono-num text-[#FFD700]">
                            #{order.id.slice(-4).toUpperCase()}
                          </span>
                          <span aria-hidden="true">·</span>
                          {order.orderType === 'table' ? (
                            <span className="inline-flex items-center gap-1">
                              <Utensils className="w-3 h-3" />
                              {t.orderModal.tablePrefix} {order.tableNumber}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <ShoppingBag className="w-3 h-3" />
                              {t.orderModal.takeAway}
                            </span>
                          )}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 ${
                          isReady
                            ? 'bg-[#FFEA00] text-black'
                            : order.status === 'preparing'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                            : order.status === 'new'
                            ? 'bg-[#FFD700]/20 text-[#FFEA00] border border-[#FFD700]/40'
                            : 'bg-neutral-800 text-neutral-300'
                        }`}
                      >
                        {order.status === 'new' && <BellRing className="w-3 h-3" />}
                        {order.status === 'preparing' && <ChefHat className="w-3 h-3" />}
                        {order.status === 'ready' && <Clock className="w-3 h-3" />}
                        {order.status === 'completed' && <CheckCircle2 className="w-3 h-3" />}
                        {statusLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* One-tap Install AREA 21 App helper (automatically hides when already installed) */}
      <AddToHomeScreen t={t} />

      {/* Two-column on tablet/desktop, tight stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Currently Sold Out List */}
        <section className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-3 sm:p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-sm font-bold text-[#FFD700]">{t.home.currentlySoldOut}</h2>
            <span className="text-xs font-semibold text-neutral-400 tabular-nums">
              {soldOutDishes.length}
            </span>
          </div>

          {soldOutDishes.length === 0 ? (
            <p className="text-xs text-neutral-400 py-1">{t.home.allAvailable}</p>
          ) : (
            <ul className="divide-y divide-[#FFD700]/10">
              {soldOutDishes.map((dish) => (
                <li
                  key={dish.id}
                  className="py-2 first:pt-1 last:pb-0 flex items-center justify-between gap-2"
                >
                  <span className="text-xs sm:text-sm font-medium text-neutral-200 truncate">
                    {getLocalizedValue(dish.name, lang)}
                  </span>
                  <span className="text-xs font-mono-num text-[#FFD700] shrink-0">
                    {formatLKR(dish.price)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Customer Taste Comments */}
        <section className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-3 sm:p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-sm font-bold text-[#FFD700]">{t.home.recentComments}</h2>
            <button
              type="button"
              onClick={() => onNavigate('comments')}
              className="rounded text-xs font-semibold text-[#FFEA00] hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
            >
              {t.home.viewAllComments}
            </button>
          </div>

          {recentComments.length === 0 ? (
            <p className="text-xs text-neutral-400 py-1">{t.home.noCommentsYet}</p>
          ) : (
            <ul className="divide-y divide-[#FFD700]/10">
              {recentComments.map((cmt) => (
                <li key={cmt.id} className="py-2 first:pt-1 last:pb-0 space-y-0.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-400">
                    <span className="font-semibold text-[#FFD700] truncate">
                      {getDishNameById(cmt.dishId)}
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {cmt.author || t.home.guestLabel} · {formatTimeAgo(cmt.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-200 leading-snug">{cmt.text}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
