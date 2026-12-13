import { useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  ChefHat,
  Clock,
  ShoppingBag,
  Sparkles,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, Order, OrderStatus, TableItem } from '../types';
import { formatLKR, formatTimeAgo, getLocalizedValue, Translations } from '../i18n';

interface OrdersTabProps {
  lang: Language;
  t: Translations;
  orders: Order[];
  myOrderIds: string[];
  tables: TableItem[];
  soundEnabled: boolean;
  isAdmin: boolean;
  onToggleSound: () => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
  onFreeTable: (tableId: string) => void;
}

const STATUS_KEYS: OrderStatus[] = ['new', 'preparing', 'ready', 'completed'];

function CustomerStatusStepper({ status, t }: { status: OrderStatus; t: Translations }) {
  const currentIdx = STATUS_KEYS.indexOf(status);

  return (
    <div className="grid grid-cols-4 gap-1 pt-1">
      {STATUS_KEYS.map((step, idx) => {
        const reached = idx <= currentIdx;
        const isCurrent = idx === currentIdx;

        return (
          <div
            key={step}
            className={`rounded-md px-1.5 py-1 text-center border text-[10px] font-bold truncate transition-colors ${
              isCurrent
                ? 'bg-[#FFEA00] text-black border-[#FFEA00]'
                : reached
                ? 'bg-[#FFD700]/20 text-[#FFD700] border-[#FFD700]/35'
                : 'bg-[#121215] text-neutral-500 border-[#FFD700]/10'
            }`}
          >
            {t.orders.statuses[step]}
          </div>
        );
      })}
    </div>
  );
}

export function OrdersTab({
  lang,
  t,
  orders,
  myOrderIds,
  tables,
  soundEnabled,
  isAdmin,
  onToggleSound,
  onUpdateStatus,
  onFreeTable,
}: OrdersTabProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | OrderStatus>('all'); 
  const safeOrders = Array.isArray(orders) ? orders : [];
const safeMyOrderIds = Array.isArray(myOrderIds) ? myOrderIds : [];
const safeTables = Array.isArray(tables) ? tables : [];
  

  // Customer View: Only show orders placed by this customer, NO global totals, other orders, or admin controls
  if (!isAdmin) {
    const myOrders = [...safeOrders]
      .filter((o) => safeMyOrderIds.includes(o.id))
      .sort((a, b) => b.createdAt - a.createdAt);

    return (
      <div className="space-y-3">
        <div className="bg-[#0C0C0E] border border-[#FFD700]/25 rounded-xl px-3.5 py-2.5">
          <h2 className="text-sm sm:text-base font-bold text-[#FFD700]">
            {t.orders.myOrdersHeading}
          </h2>
        </div>

        {myOrders.length === 0 ? (
          <div className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-6 text-center space-y-1">
            <p className="text-sm font-semibold text-[#FFD700]">{t.orders.noMyOrders}</p>
            <p className="text-xs text-neutral-400">{t.orders.noMyOrdersSub}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
            {myOrders.map((order) => {
              const isReady = order.status === 'ready';
              return (
                <article
                  key={order.id}
                  className={`rounded-xl p-3 space-y-2.5 border ${
                    isReady
                      ? 'bg-[#171406] border-[#FFEA00] ring-1 ring-[#FFEA00]/50'
                      : 'bg-[#0B0B0D] border-[#FFD700]/25'
                  }`}
                >
                  {isReady && (
                    <div className="gold-gradient-bg text-black rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-xs sm:text-sm font-extrabold tracking-wide">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>
                          {order.orderType === 'takeaway'
                            ? t.orders.readyForPickup
                            : t.orders.readyToServe}
                        </span>
                      </span>
                      <span className="font-mono-num text-xs">
                        #{(order.id || '').slice(-4).toUpperCase()} 
                      </span>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                        <span className="font-mono-num text-[#FFD700]">
                          #{(order.id || '').slice(-4).toUpperCase()}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatTimeAgo(order.createdAt)}</span>
                      </div>

                      <h3 className="mt-0.5 text-sm sm:text-base font-bold text-white leading-snug">
                        {getLocalizedValue(order.dishName, lang)}{' '}
                        <span className="text-[#FFEA00] font-mono-num">×{order.quantity}</span>
                      </h3>
                    </div>

                    <div className="text-right shrink-0 space-y-1">
                      <span className="block text-sm font-bold text-[#FFEA00] font-mono-num">
                        {formatLKR(order.totalPrice)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold ${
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
                        {t.orders.statuses[order.status]}
                      </span>
                    </div>
                  </div>

                  <CustomerStatusStepper status={order.status} t={t} />

                  <div className="bg-[#131317] border border-[#FFD700]/15 rounded-lg px-2.5 py-2 text-xs text-neutral-200 space-y-1">
                    {order.orderType === 'table' ? (
                      <div className="flex items-center gap-1.5 font-semibold text-[#FFD700]">
                        <Utensils className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {t.orders.tableInfo}: {t.orderModal.tablePrefix} {order.tableNumber} (
                          {order.tableSeats} {t.orderModal.seatsLabel})
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 font-semibold text-[#FFD700]">
                          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {t.orders.pickupInfo}
                            {order.customerName ? `: ${order.customerName}` : ''}
                            {order.customerPhone ? ` · ${order.customerPhone}` : ''}
                          </span>
                        </div>
                        {order.pickupNote && (
                          <p className="text-[11px] text-neutral-400 pl-5">{order.pickupNote}</p>
                        )}
                      </div>
                    )}

                    {(Array.isArray(order.addOns) && order.addOns.length > 0) && (
                      <p className="text-[11px] text-neutral-300 pt-1 border-t border-[#FFD700]/10">
                        <span className="text-[#FFD700] font-semibold">
                          {t.orders.addOnsLabel}:{' '}
                        </span>
                        {(Array.isArray(order.addOns) ? order.addOns : [])
                          .map((a) => `${getLocalizedValue(a.name, lang)} (+${a.price})`)
                          .join(' · ')}
                      </p>
                    )}

                    {((Array.isArray(order.tasteTags) && order.tasteTags.length > 0) || order.tasteNote) && (
                      <p className="text-[11px] text-neutral-300 pt-1 border-t border-[#FFD700]/10">
                        <span className="text-[#FFD700] font-semibold">{t.orders.tasteLabel}: </span>
                        {[
                          ...(Array.isArray(order.tasteTags) ? order.tasteTags : []).map((tag) => t.tasteTags[tag]),
                          order.tasteNote,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Admin View: Full order queue, status counters, sound alert, and kitchen progression
  const counts: Record<OrderStatus, number> = {
    new: safeOrders.filter((o) => o.status === 'new').length,
    preparing: safeOrders.filter((o) => o.status === 'preparing').length,
    ready: safeOrders.filter((o) => o.status === 'ready').length,
    completed: safeOrders.filter((o) => o.status === 'completed').length,
  };

  const sortedOrders = [...safeOrders]
    .sort((a, b) => b.createdAt - a.createdAt)
    .filter((o) => (filterStatus === 'all' ? true : o.status === filterStatus));

  return (
    <div className="space-y-3">
      {/* Top Sound Toggle & Filter Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setFilterStatus('all')}
          className={`min-h-[38px] px-3 rounded-lg border text-xs font-bold whitespace-nowrap transition-colors ${
            filterStatus === 'all'
              ? 'gold-gradient-bg text-black border-[#FFEA00]'
              : 'bg-[#0C0C0E] text-neutral-300 border-[#FFD700]/25'
          }`}
        >
          {t.orders.all} ({safeOrders.length})
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className={`min-h-[38px] px-3 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
            soundEnabled
              ? 'bg-[#FFD700]/15 border-[#FFEA00] text-[#FFEA00]'
              : 'bg-[#0C0C0E] border-[#FFD700]/20 text-neutral-400'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>{t.orders.soundAlert}</span>
        </button>
      </div>

      {/* 4 Status Counters */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
        {STATUS_KEYS.map((statusKey) => {
          const active = filterStatus === statusKey;
          return (
            <button
              key={statusKey}
              type="button"
              onClick={() => setFilterStatus(active ? 'all' : statusKey)}
              className={`rounded-xl p-2 sm:p-2.5 border text-left transition-colors ${
                active
                  ? 'bg-[#FFD700]/15 border-[#FFEA00]'
                  : 'bg-[#0C0C0E] border-[#FFD700]/20 hover:border-[#FFD700]/45'
              }`}
            >
              <p className="text-[10px] sm:text-xs font-medium text-neutral-400 truncate">
                {t.orders.statuses[statusKey]}
              </p>
              <p
                className={`mt-0.5 text-lg sm:text-xl font-bold tabular-nums leading-tight ${
                  statusKey === 'new'
                    ? 'text-[#FFEA00]'
                    : statusKey === 'ready'
                    ? 'text-[#FFD700]'
                    : 'text-white'
                }`}
              >
                {counts[statusKey]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Orders List */}
      {sortedOrders.length === 0 ? (
        <div className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-6 text-center space-y-1">
          <p className="text-sm font-semibold text-[#FFD700]">{t.orders.noOrders}</p>
          <p className="text-xs text-neutral-400">{t.orders.noOrdersSub}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
          {sortedOrders.map((order) => {
            const bookedTable = order.tableId
              ? safeTables.find((tbl) => tbl.id === order.tableId)
              : undefined;
            const canFreeTable =
              order.orderType === 'table' &&
              order.status === 'completed' &&
              bookedTable &&
              bookedTable.status === 'occupied';

            return (
              <article
                key={order.id}
                className="bg-[#0B0B0D] border border-[#FFD700]/25 rounded-xl p-3 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  {/* Top row: Dish Name + Total LKR */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                        <span className="font-mono-num text-[#FFD700]">
                          #{(order.id || '').slice(-4).toUpperCase()}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatTimeAgo(order.createdAt)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-neutral-200">
                          {order.status === 'new' && <BellRing className="w-3 h-3 text-[#FFEA00]" />}
                          {order.status === 'preparing' && <ChefHat className="w-3 h-3 text-amber-400" />}
                          {order.status === 'ready' && <Clock className="w-3 h-3 text-[#FFEA00]" />}
                          {order.status === 'completed' && (
                            <CheckCircle2 className="w-3 h-3 text-neutral-400" />
                          )}
                          {t.orders.statuses[order.status]}
                        </span>
                      </div>

                      <h3 className="mt-0.5 text-sm sm:text-base font-bold text-white leading-snug">
                        {getLocalizedValue(order.dishName, lang)}{' '}
                        <span className="text-[#FFEA00] font-mono-num">×{order.quantity}</span>
                      </h3>
                    </div>

                    <span className="text-sm font-bold text-[#FFEA00] font-mono-num shrink-0">
                      {formatLKR(order.totalPrice)}
                    </span>
                  </div>

                  {/* Take Away Ready for Pickup Banner */}
                  {order.orderType === 'takeaway' && order.status === 'ready' && (
                    <div className="gold-gradient-bg text-black rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-xs font-extrabold">
                      <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.orders.readyForPickup}</span>
                    </div>
                  )}

                  {/* Table OR Take Away Info */}
                  <div className="bg-[#131317] border border-[#FFD700]/15 rounded-lg px-2.5 py-2 text-xs text-neutral-200 space-y-1">
                    {order.orderType === 'table' ? (
                      <div className="flex items-center gap-1.5 font-semibold text-[#FFD700]">
                        <Utensils className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {t.orders.tableInfo}: {t.orderModal.tablePrefix} {order.tableNumber} (
                          {order.tableSeats} {t.orderModal.seatsLabel})
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 font-semibold text-[#FFD700]">
                          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {t.orders.pickupInfo}: {order.customerName} · {order.customerPhone}
                          </span>
                        </div>
                        {order.pickupNote && (
                          <p className="text-[11px] text-neutral-400 pl-5">{order.pickupNote}</p>
                        )}
                      </div>
                    )}

                  {(Array.isArray(order.addOns) && order.addOns.length > 0) && (
                      <p className="text-[11px] text-neutral-300 pt-1 border-t border-[#FFD700]/10">
                        <span className="text-[#FFD700] font-semibold">
                          {t.orders.addOnsLabel}:{' '}
                        </span>
                        {(Array.isArray(order.addOns) ? order.addOns : [])
                          .map((a) => `${getLocalizedValue(a.name, lang)} (+${a.price})`)
                          .join(' · ')}
                      </p>
                    )}

                {((Array.isArray(order.tasteTags) && order.tasteTags.length > 0) || order.tasteNote) && ( 
                      <p className="text-[11px] text-neutral-300 pt-1 border-t border-[#FFD700]/10">
                        <span className="text-[#FFD700] font-semibold">{t.orders.tasteLabel}: </span>
                        {[
                          ...(Array.isArray(order.tasteTags) ? order.tasteTags : []).map((tag) => t.tasteTags[tag]),
                          order.tasteNote,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {order.status === 'new' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(order.id, 'preparing')}
                      className="flex-1 min-h-[40px] px-3 rounded-lg bg-[#FFD700]/20 border border-[#FFD700] text-[#FFEA00] text-xs font-bold whitespace-nowrap"
                    >
                      {t.orders.markPreparing}
                    </button>
                  )}

                  {order.status === 'preparing' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(order.id, 'ready')}
                      className="flex-1 min-h-[40px] px-3 rounded-lg gold-gradient-bg text-black text-xs font-bold whitespace-nowrap"
                    >
                      {t.orders.markReady}
                    </button>
                  )}

                  {order.status === 'ready' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(order.id, 'completed')}
                      className="flex-1 min-h-[40px] px-3 rounded-lg bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-bold whitespace-nowrap"
                    >
                      {t.orders.markCompleted}
                    </button>
                  )}

                  {canFreeTable && bookedTable && (
                    <button
                      type="button"
                      onClick={() => onFreeTable(bookedTable.id)}
                      className="flex-1 min-h-[40px] px-3 rounded-lg bg-[#FFEA00] text-black text-xs font-bold whitespace-nowrap"
                    >
                      {t.orders.freeTableBtn} {bookedTable.number}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
