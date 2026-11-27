import { useEffect, useState } from 'react';
import { Minus, Plus, Utensils, ShoppingBag, X, Check } from 'lucide-react';
import { Dish, Language, OrderType, QuickAddOn, TableItem, TasteTagId } from '../types';
import { formatLKR, getLocalizedValue, Translations } from '../i18n';
import { QUICK_ADDONS, TASTE_TAG_ORDER } from '../data/initialData';

interface OrderModalProps {
  dish: Dish;
  lang: Language;
  t: Translations;
  freeTables: TableItem[];
  isCloudReady: boolean;
  onClose: () => void;
  onConfirmOrder: (payload: {
    dish: Dish;
    quantity: number;
    addOns: QuickAddOn[];
    tasteTags: TasteTagId[];
    tasteNote: string;
    orderType: OrderType;
    table?: TableItem;
    customerName?: string;
    customerPhone?: string;
    pickupNote?: string;
  }) => Promise<void>;
}

export function OrderModal({
  dish,
  lang,
  t,
  freeTables,
  isCloudReady,
  onClose,
  onConfirmOrder,
}: OrderModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<TasteTagId[]>([]);
  const [tasteNote, setTasteNote] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('table');
  const [selectedTableId, setSelectedTableId] = useState<string>(freeTables[0]?.id || '');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupNote, setPickupNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (orderType === 'table') {
      const stillValid = freeTables.some((tbl) => tbl.id === selectedTableId);
      if (!stillValid) {
        setSelectedTableId(freeTables[0]?.id || '');
      }
    }
  }, [freeTables, orderType, selectedTableId]);

  const selectedAddOns = QUICK_ADDONS.filter((addon) => selectedAddOnIds.includes(addon.id));
  const addOnsTotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
  const total = dish.price * quantity + addOnsTotal;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleTag = (tag: TasteTagId) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');

    if (!isCloudReady) {
      setError(t.admin.catalogPendingSub);
      return;
    }

    if (orderType === 'table') {
      const chosenTable = freeTables.find((tbl) => tbl.id === selectedTableId);
      if (!chosenTable) {
        setError(t.orderModal.selectTableError);
        return;
      }
      setSubmitting(true);
      try {
        await onConfirmOrder({
          dish,
          quantity,
          addOns: selectedAddOns,
          tasteTags: selectedTags,
          tasteNote: tasteNote.trim(),
          orderType: 'table',
          table: chosenTable,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        setError(
          msg.includes('PERMISSION_DENIED') || msg.includes('Missing or insufficient permissions')
            ? t.admin.tableJustBooked
            : t.admin.tableJustBooked
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      setError(t.orderModal.fillTakeAwayError);
      return;
    }

    setSubmitting(true);
    try {
      await onConfirmOrder({
        dish,
        quantity,
        addOns: selectedAddOns,
        tasteTags: selectedTags,
        tasteNote: tasteNote.trim(),
        orderType: 'takeaway',
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        pickupNote: pickupNote.trim(),
      });
    } catch {
      setError(t.admin.catalogPendingSub);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full sm:max-w-lg bg-[#0B0B0D] border-t sm:border border-[#FFD700]/35 rounded-t-2xl sm:rounded-2xl max-h-[92dvh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 pt-2.5 pb-3 border-b border-[#FFD700]/20 flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#FFD700]">{t.orderModal.title}</p>
            <h2 className="text-base font-bold text-white leading-snug">
              {getLocalizedValue(dish.name, lang)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.admin.cancel}
            className="min-w-[40px] min-h-[40px] rounded-lg bg-[#161619] border border-[#FFD700]/20 text-neutral-300 hover:text-[#FFEA00] flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto px-4 py-3 space-y-3.5">
          {/* Quantity & Live Total */}
          <div className="bg-[#121215] border border-[#FFD700]/20 rounded-xl p-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-neutral-400">{t.orderModal.quantity}</p>
              <p className="text-xs font-mono-num text-[#FFD700]">{formatLKR(dish.price)}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 rounded-lg bg-black border border-[#FFD700]/30 text-[#FFD700] flex items-center justify-center active:scale-95"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-7 text-center text-base font-bold text-white tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-10 rounded-lg gold-gradient-bg text-black flex items-center justify-center active:scale-95"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="text-right">
              <p className="text-[11px] text-neutral-400">{t.orderModal.total}</p>
              <p className="text-sm sm:text-base font-bold text-[#FFEA00] font-mono-num">
                {formatLKR(total)}
              </p>
            </div>
          </div>

          {/* Optional Quick One-Tap Add-ons */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-bold text-[#FFD700]">
                {t.orderModal.quickAddOns}
              </label>
              {addOnsTotal > 0 && (
                <span className="text-[11px] font-mono-num text-[#FFEA00]">
                  + {formatLKR(addOnsTotal)}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {QUICK_ADDONS.map((addon) => {
                const active = selectedAddOnIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-lg border text-left flex items-center justify-between gap-1.5 transition-colors ${
                      active
                        ? 'bg-[#FFD700]/20 border-[#FFEA00] text-[#FFEA00]'
                        : 'bg-[#121215] border-[#FFD700]/20 text-neutral-300 hover:border-[#FFD700]/45'
                    }`}
                  >
                    <span className="text-[11px] font-semibold truncate">
                      {getLocalizedValue(addon.name, lang)}
                    </span>
                    <span className="text-[10px] font-mono-num shrink-0 text-[#FFD700]">
                      +{addon.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick-tap Taste Tags */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#FFD700]">
              {t.orderModal.tastePreferences}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TASTE_TAG_ORDER.map((tagId) => {
                const active = selectedTags.includes(tagId);
                return (
                  <button
                    key={tagId}
                    type="button"
                    onClick={() => toggleTag(tagId)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#FFEA00] text-black border-[#FFEA00]'
                        : 'bg-[#121215] text-neutral-300 border-[#FFD700]/20 hover:border-[#FFD700]/50'
                    }`}
                  >
                    {t.tasteTags[tagId]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mention your taste input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#FFD700]">
              {t.orderModal.mentionTasteLabel}
            </label>
            <input
              type="text"
              value={tasteNote}
              onChange={(e) => setTasteNote(e.target.value)}
              placeholder={t.orderModal.mentionTastePlaceholder}
              className="w-full h-[42px] px-3 rounded-xl bg-[#121215] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-sm text-white placeholder:text-neutral-500"
            />
          </div>

          {/* Order Mode: For Table / Take Away ONLY */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#FFD700]">
              {t.orderModal.orderMode}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setOrderType('table');
                  setError('');
                }}
                className={`min-h-[44px] px-3 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                  orderType === 'table'
                    ? 'gold-gradient-bg text-black border-[#FFEA00]'
                    : 'bg-[#121215] text-neutral-300 border-[#FFD700]/25'
                }`}
              >
                <Utensils className="w-4 h-4" />
                <span>{t.orderModal.forTable}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOrderType('takeaway');
                  setError('');
                }}
                className={`min-h-[44px] px-3 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                  orderType === 'takeaway'
                    ? 'gold-gradient-bg text-black border-[#FFEA00]'
                    : 'bg-[#121215] text-neutral-300 border-[#FFD700]/25'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.orderModal.takeAway}</span>
              </button>
            </div>
          </div>

          {/* Free Tables OR Take Away Details */}
          {orderType === 'table' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="block text-xs font-bold text-[#FFD700]">
                  {t.orderModal.selectFreeTable}
                </label>
                <span className="text-[11px] font-semibold text-emerald-300 tabular-nums">
                  {freeTables.length} {t.tables.free}
                </span>
              </div>

              {freeTables.length === 0 ? (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 space-y-2">
                  <p className="text-xs text-amber-300">{t.orderModal.noFreeTables}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderType('takeaway');
                      setError('');
                    }}
                    className="px-3 py-1.5 rounded-lg gold-gradient-bg text-black text-xs font-bold"
                  >
                    {t.orderModal.takeAway}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {freeTables.map((tbl) => {
                    const selected = selectedTableId === tbl.id;
                    return (
                      <button
                        key={tbl.id}
                        type="button"
                        onClick={() => {
                          setSelectedTableId(tbl.id);
                          setError('');
                        }}
                        className={`min-h-[46px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-1.5 transition-colors ${
                          selected
                            ? 'bg-[#FFD700]/20 border-[#FFEA00] text-[#FFEA00]'
                            : 'bg-[#121215] border-emerald-500/35 text-neutral-200 hover:border-[#FFD700]/60'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block text-xs font-bold truncate">
                            {t.orderModal.tablePrefix} {tbl.number} · {tbl.seats}{' '}
                            {t.orderModal.seatsLabel}
                          </span>
                          <span className="block text-[10px] font-semibold text-emerald-400">
                            {t.tables.free}
                          </span>
                        </div>
                        {selected && <Check className="w-4 h-4 shrink-0 text-[#FFEA00]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-neutral-300">
                    {t.orderModal.customerName} *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.orderModal.customerNamePlaceholder}
                    className="w-full h-[42px] px-3 rounded-xl bg-[#121215] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-sm text-white placeholder:text-neutral-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-neutral-300">
                    {t.orderModal.phoneNumber} *
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.orderModal.phonePlaceholder}
                    className="w-full h-[42px] px-3 rounded-xl bg-[#121215] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-sm text-white placeholder:text-neutral-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-neutral-300">
                  {t.orderModal.pickupNote}
                </label>
                <input
                  type="text"
                  value={pickupNote}
                  onChange={(e) => setPickupNote(e.target.value)}
                  placeholder={t.orderModal.pickupPlaceholder}
                  className="w-full h-[42px] px-3 rounded-xl bg-[#121215] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-sm text-white placeholder:text-neutral-500"
                />
              </div>
            </div>
          )}

          {error && (
            <p className="text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-[48px] rounded-xl gold-gradient-bg text-black font-extrabold text-sm tracking-wide flex items-center justify-center gap-2 active:scale-[0.99] transition-transform disabled:opacity-60"
          >
            <span>{t.orderModal.confirmOrder}</span>
            <span className="font-mono-num">· {formatLKR(total)}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
