import { useState } from 'react';
import { Delete, Lock, X } from 'lucide-react';
import { Dish, DishBadge, DishCategory, TableItem } from '../types';
import { Translations } from '../i18n';

interface PinModalProps {
  t: Translations;
  onClose: () => void;
  onUnlock: (pin: string) => boolean;
}

export function PinModal({ t, onClose, onUnlock }: PinModalProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleDigit = (digit: string) => {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      const ok = onUnlock(next);
      if (!ok) {
        setError(true);
        setTimeout(() => setPin(''), 350);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onUnlock(pin);
    if (!ok) {
      setError(true);
      setPin('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xs bg-[#0B0B0D] border border-[#FFD700]/35 rounded-2xl p-4 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFD700]/15 border border-[#FFD700]/30 flex items-center justify-center text-[#FFEA00]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#FFD700]">{t.admin.enterPinTitle}</h2>
              <p className="text-[11px] text-neutral-400 leading-snug">{t.admin.pinHint}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.admin.cancel}
            className="w-9 h-9 rounded-lg bg-[#161619] text-neutral-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-neutral-300 leading-snug">{t.admin.enterPinSubtitle}</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex items-center justify-center gap-3 py-1">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`w-4 h-4 rounded-full border transition-colors ${
                  idx < pin.length
                    ? 'bg-[#FFEA00] border-[#FFEA00]'
                    : 'bg-black border-[#FFD700]/40'
                }`}
              />
            ))}
          </div>

          {error && (
            <p className="text-xs text-center font-semibold text-red-400">{t.admin.wrongPin}</p>
          )}

          <div className="grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handleDigit(digit)}
                className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 hover:border-[#FFD700] text-base font-bold text-white font-mono-num active:scale-95 transition-transform"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setPin('');
                setError(false);
              }}
              className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 text-xs font-semibold text-neutral-300"
            >
              {t.admin.clear}
            </button>
            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 hover:border-[#FFD700] text-base font-bold text-white font-mono-num active:scale-95 transition-transform"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => setPin((p) => p.slice(0, -1))}
              aria-label="Backspace"
              className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 text-neutral-300 flex items-center justify-center"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface DishModalProps {
  t: Translations;
  initialDish?: Dish | null;
  defaultCategory: DishCategory;
  onClose: () => void;
  onSave: (dishData: {
    id?: string;
    category: DishCategory;
    badge?: DishBadge;
    nameEn: string;
    nameTa: string;
    nameSi: string;
    descEn: string;
    descTa: string;
    descSi: string;
    price: number;
    image: string;
  }) => void;
}

export function DishModal({
  t,
  initialDish,
  defaultCategory,
  onClose,
  onSave,
}: DishModalProps) {
  const [category, setCategory] = useState<DishCategory>(
    initialDish?.category || defaultCategory
  );
  const [badge, setBadge] = useState<DishBadge | ''>(initialDish?.badge || '');
  const [nameEn, setNameEn] = useState(initialDish?.name.en || '');
  const [nameTa, setNameTa] = useState(initialDish?.name.ta || '');
  const [nameSi, setNameSi] = useState(initialDish?.name.si || '');
  const [descEn, setDescEn] = useState(initialDish?.description.en || '');
  const [descTa, setDescTa] = useState(initialDish?.description.ta || '');
  const [descSi, setDescSi] = useState(initialDish?.description.si || '');
  const [price, setPrice] = useState(initialDish ? String(initialDish.price) : '');
  const [image, setImage] = useState(initialDish?.image || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseFloat(price);
    if (!nameEn.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) return;

    onSave({
      id: initialDish?.id,
      category,
      badge: badge || undefined,
      nameEn: nameEn.trim(),
      nameTa: nameTa.trim() || nameEn.trim(),
      nameSi: nameSi.trim() || nameEn.trim(),
      descEn: descEn.trim(),
      descTa: descTa.trim() || descEn.trim(),
      descSi: descSi.trim() || descEn.trim(),
      price: numericPrice,
      image: image.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full sm:max-w-lg bg-[#0B0B0D] border-t sm:border border-[#FFD700]/35 rounded-t-2xl sm:rounded-2xl max-h-[90dvh] flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-[#FFD700]/20 flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-bold text-[#FFD700]">
            {initialDish
              ? t.menu.editDish
              : category === 'snacks'
              ? t.menu.addSnack.replace(/^\+\s*/, '')
              : t.menu.addDish.replace(/^\+\s*/, '')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.admin.cancel}
            className="w-9 h-9 rounded-lg bg-[#161619] text-neutral-300 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-4 space-y-3">
          {/* Category & Featured Badge Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#FFD700]">
                {t.menu.categoryLabel}
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategory('main')}
                  className={`h-10 rounded-xl border text-xs font-bold transition-colors ${
                    category === 'main'
                      ? 'gold-gradient-bg text-black border-[#FFEA00]'
                      : 'bg-[#131317] border-[#FFD700]/25 text-neutral-300'
                  }`}
                >
                  {t.menu.categoryMain}
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('snacks')}
                  className={`h-10 rounded-xl border text-xs font-bold transition-colors ${
                    category === 'snacks'
                      ? 'gold-gradient-bg text-black border-[#FFEA00]'
                      : 'bg-[#131317] border-[#FFD700]/25 text-neutral-300'
                  }`}
                >
                  {t.menu.categorySnacks}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#FFD700]">
                {t.menu.badgeLabel}
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value as DishBadge | '')}
                className="w-full h-10 px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-xs sm:text-sm text-white focus:border-[#FFEA00] focus:outline-none"
              >
                <option value="" className="bg-black">
                  {t.menu.badgeNone}
                </option>
                <option value="chefs_pick" className="bg-black">
                  {t.menu.badges.chefs_pick}
                </option>
                <option value="popular" className="bg-black">
                  {t.menu.badges.popular}
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#FFD700]">
                {t.menu.dishNameLabel} *
              </label>
              <input
                required
                type="text"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white focus:border-[#FFEA00] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#FFD700]">
                {t.menu.priceLkrLabel} *
              </label>
              <input
                required
                type="number"
                step="0.01"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white font-mono-num focus:border-[#FFEA00] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-neutral-300">
                {t.menu.dishNameTa}
              </label>
              <input
                type="text"
                value={nameTa}
                onChange={(e) => setNameTa(e.target.value)}
                className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white focus:border-[#FFEA00] focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-neutral-300">
                {t.menu.dishNameSi}
              </label>
              <input
                type="text"
                value={nameSi}
                onChange={(e) => setNameSi(e.target.value)}
                className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white focus:border-[#FFEA00] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-neutral-300">
              {t.menu.dishDescLabel}
            </label>
            <input
              type="text"
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
              className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white focus:border-[#FFEA00] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-neutral-300">
                {t.menu.dishDescTa}
              </label>
              <input
                type="text"
                value={descTa}
                onChange={(e) => setDescTa(e.target.value)}
                className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white focus:border-[#FFEA00] focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-neutral-300">
                {t.menu.dishDescSi}
              </label>
              <input
                type="text"
                value={descSi}
                onChange={(e) => setDescSi(e.target.value)}
                className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white focus:border-[#FFEA00] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-neutral-300">
              {t.menu.imageUrlLabel}
            </label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="/src/assets/images/..."
              className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white focus:border-[#FFEA00] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full h-[46px] rounded-xl gold-gradient-bg text-black font-extrabold text-sm active:scale-[0.99] transition-transform"
          >
            {t.menu.saveDish}
          </button>
        </form>
      </div>
    </div>
  );
}

interface TableModalProps {
  t: Translations;
  initialTable?: TableItem | null;
  existingNumbers: number[];
  onClose: () => void;
  onSave: (data: { id?: string; number: number; seats: number }) => void;
}

export function TableModal({
  t,
  initialTable,
  existingNumbers,
  onClose,
  onSave,
}: TableModalProps) {
  const [tableNumber, setTableNumber] = useState(
    initialTable ? String(initialTable.number) : String((Math.max(0, ...existingNumbers) || 0) + 1)
  );
  const [seats, setSeats] = useState(initialTable ? String(initialTable.seats) : '4');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(tableNumber, 10);
    const seatCount = parseInt(seats, 10);
    if (Number.isNaN(num) || num <= 0 || Number.isNaN(seatCount) || seatCount <= 0) return;

    const isDuplicate =
      existingNumbers.includes(num) && (!initialTable || initialTable.number !== num);
    if (isDuplicate) {
      setError(t.tables.duplicateTableError);
      return;
    }

    onSave({ id: initialTable?.id, number: num, seats: seatCount });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xs bg-[#0B0B0D] border border-[#FFD700]/35 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#FFD700]">
            {initialTable ? t.tables.editTable : t.tables.addTable.replace(/^\+\s*/, '')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.admin.cancel}
            className="w-8 h-8 rounded-lg bg-[#161619] text-neutral-300 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-[#FFD700]">
              {t.tables.tableNumberLabel}
            </label>
            <input
              required
              type="number"
              min="1"
              value={tableNumber}
              onChange={(e) => {
                setTableNumber(e.target.value);
                setError('');
              }}
              className="w-full h-[42px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white font-mono-num focus:border-[#FFEA00] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-[#FFD700]">
              {t.tables.seatCapacityLabel}
            </label>
            <input
              required
              type="number"
              min="1"
              max="30"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              className="w-full h-[42px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white font-mono-num focus:border-[#FFEA00] focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-semibold text-red-400">{error}</p>}

          <button
            type="submit"
            className="w-full h-[44px] rounded-xl gold-gradient-bg text-black font-extrabold text-sm active:scale-[0.99] transition-transform"
          >
            {t.tables.saveTable}
          </button>
        </form>
      </div>
    </div>
  );
}
