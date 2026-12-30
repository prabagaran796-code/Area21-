import { useEffect, useRef, useState } from 'react';
import { Delete, Lock, Upload, X } from 'lucide-react';
import { Dish, DishBadge, DishCategory, TableItem } from './types';
import { Translations } from './i18n';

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

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const ok = onUnlock(pin);
    if (!ok) {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-xs bg-[#0B0B0D] border border-[#FFD700]/35 rounded-2xl p-4 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFD700]/15 border border-[#FFD700]/30 flex items-center justify-center text-[#FFEA00]"><Lock className="w-4 h-4" /></div>
            <div><h2 className="text-sm font-bold text-[#FFD700]">{t.admin.enterPinTitle}</h2><p className="text-[11px] text-neutral-400 leading-snug">{t.admin.pinHint}</p></div>
          </div>
          <button type="button" onClick={onClose} aria-label={t.admin.cancel} className="w-9 h-9 rounded-lg bg-[#161619] text-neutral-400 hover:text-white flex items-center justify-center"><X className="w-4 h-4" /></button>
        </div>
        <p className="text-xs text-neutral-300 leading-snug">{t.admin.enterPinSubtitle}</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex items-center justify-center gap-3 py-1">
            {[0, 1, 2, 3].map((idx) => <div key={idx} className={`w-4 h-4 rounded-full border transition-colors ${idx < pin.length ? 'bg-[#FFEA00] border-[#FFEA00]' : 'bg-black border-[#FFD700]/40'}`} />)}
          </div>
          {error && <p className="text-xs text-center font-semibold text-red-400">{t.admin.wrongPin}</p>}
          <div className="grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => <button key={digit} type="button" onClick={() => handleDigit(digit)} className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 hover:border-[#FFD700] text-base font-bold text-white font-mono-num active:scale-95 transition-transform">{digit}</button>)}
            <button type="button" onClick={() => { setPin(''); setError(false); }} className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 text-xs font-semibold text-neutral-300">{t.admin.clear}</button>
            <button type="button" onClick={() => handleDigit('0')} className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 hover:border-[#FFD700] text-base font-bold text-white font-mono-num active:scale-95 transition-transform">0</button>
            <button type="button" onClick={() => setPin((value) => value.slice(0, -1))} aria-label="Backspace" className="h-12 rounded-xl bg-[#141417] border border-[#FFD700]/20 text-neutral-300 flex items-center justify-center"><Delete className="w-4 h-4" /></button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface DishModalProps {
  t: Translations;
  dish?: Dish | null;
  initialDish?: Dish | null;
  defaultCategory: DishCategory;
  onClose: () => void;
  onUploadImage?: (file: File) => Promise<string>;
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
  }) => Promise<void> | void;
}

async function compressImageFile(file: File, maxSize = 800, quality = 0.78): Promise<File> {
  if (!file.type.startsWith('image/')) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return file;

  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', quality)
  );
  if (!blob) return file;

  return new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), { type: 'image/jpeg' });
}

export function DishModal(props: DishModalProps) {
  const { t, dish, initialDish, defaultCategory, onClose, onUploadImage, onSave } = props;
  const initial = dish ?? initialDish ?? null;
  const [category, setCategory] = useState<DishCategory>(initial?.category || defaultCategory);
  const [badge, setBadge] = useState<DishBadge | ''>(initial?.badge || '');
  const [nameEn, setNameEn] = useState(initial?.name.en || '');
  const [nameTa, setNameTa] = useState(initial?.name.ta || '');
  const [nameSi, setNameSi] = useState(initial?.name.si || '');
  const [descEn, setDescEn] = useState(initial?.description.en || '');
  const [descTa, setDescTa] = useState(initial?.description.ta || '');
  const [descSi, setDescSi] = useState(initial?.description.si || '');
  const [price, setPrice] = useState(initial ? String(initial.price) : '');
  const [image, setImage] = useState(initial?.image || '');

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(initial?.image || '');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');

    try {
      const compressed = await compressImageFile(file);
      if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
      const localPreview = URL.createObjectURL(compressed);
      setSelectedFile(compressed);
      setPreviewUrl(localPreview);
    } catch {
      setUploadError('Photo preview failed. Try another image.');
    }
  };

  const handleRemovePhoto = () => {
    if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl('');
    setImage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const numericPrice = parseFloat(price);
    if (!nameEn.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) return;

    setUploading(true);
    setUploadError('');
    try {
      let finalImage = image.trim();
      if (selectedFile) {
        if (!onUploadImage) {
          throw new Error('Upload handler not connected');
        }
        finalImage = await onUploadImage(selectedFile);
      }

      await onSave({
        id: initial?.id,
        category,
        badge: badge || undefined,
        nameEn: nameEn.trim(),
        nameTa: nameTa.trim() || nameEn.trim(),
        nameSi: nameSi.trim() || nameEn.trim(),
        descEn: descEn.trim(),
        descTa: descTa.trim() || descEn.trim(),
        descSi: descSi.trim() || descEn.trim(),
        price: numericPrice,
        image: finalImage,
      });
    } catch {
      setUploadError('Photo upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true">
      <div className="w-full sm:max-w-lg bg-[#0B0B0D] border-t sm:border border-[#FFD700]/35 rounded-t-2xl sm:rounded-2xl max-h-[90dvh] flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-[#FFD700]/20 flex items-center justify-between"><h2 className="text-sm sm:text-base font-bold text-[#FFD700]">{initial ? t.menu.editDish : category === 'snacks' ? t.menu.addSnack.replace(/^\+\s*/, '') : t.menu.addDish.replace(/^\+\s*/, '')}</h2><button type="button" onClick={onClose} aria-label={t.admin.cancel} className="w-9 h-9 rounded-lg bg-[#161619] text-neutral-300 flex items-center justify-center"><X className="w-4 h-4" /></button></div>
        <form onSubmit={handleSubmit} className="overflow-y-auto p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1"><label className="block text-xs font-semibold text-[#FFD700]">{t.menu.categoryLabel}</label><div className="grid grid-cols-2 gap-1.5"><button type="button" onClick={() => setCategory('main')} className={`h-10 rounded-xl border text-xs font-bold ${category === 'main' ? 'gold-gradient-bg text-black border-[#FFEA00]' : 'bg-[#131317] border-[#FFD700]/25 text-neutral-300'}`}>{t.menu.categoryMain}</button><button type="button" onClick={() => setCategory('snacks')} className={`h-10 rounded-xl border text-xs font-bold ${category === 'snacks' ? 'gold-gradient-bg text-black border-[#FFEA00]' : 'bg-[#131317] border-[#FFD700]/25 text-neutral-300'}`}>{t.menu.categorySnacks}</button></div></div>
            <div className="space-y-1"><label className="block text-xs font-semibold text-[#FFD700]">{t.menu.badgeLabel}</label><select value={badge} onChange={(event) => setBadge(event.target.value as DishBadge | '')} className="w-full h-10 px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-xs sm:text-sm text-white"><option value="" className="bg-black">{t.menu.badgeNone}</option><option value="chefs_pick" className="bg-black">{t.menu.badges.chefs_pick}</option><option value="popular" className="bg-black">{t.menu.badges.popular}</option></select></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"><div className="space-y-1"><label className="block text-xs font-semibold text-[#FFD700]">{t.menu.dishNameLabel} *</label><input required type="text" value={nameEn} onChange={(event) => setNameEn(event.target.value)} className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white" /></div><div className="space-y-1"><label className="block text-xs font-semibold text-[#FFD700]">{t.menu.priceLkrLabel} *</label><input required type="number" step="0.01" min="1" value={price} onChange={(event) => setPrice(event.target.value)} className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white font-mono-num" /></div></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"><div className="space-y-1"><label className="block text-xs font-semibold text-neutral-300">{t.menu.dishNameTa}</label><input type="text" value={nameTa} onChange={(event) => setNameTa(event.target.value)} className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white" /></div><div className="space-y-1"><label className="block text-xs font-semibold text-neutral-300">{t.menu.dishNameSi}</label><input type="text" value={nameSi} onChange={(event) => setNameSi(event.target.value)} className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white" /></div></div>
          <div className="space-y-1"><label className="block text-xs font-semibold text-neutral-300">{t.menu.dishDescLabel}</label><input type="text" value={descEn} onChange={(event) => setDescEn(event.target.value)} className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white" /></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"><div className="space-y-1"><label className="block text-xs font-semibold text-neutral-300">{t.menu.dishDescTa}</label><input type="text" value={descTa} onChange={(event) => setDescTa(event.target.value)} className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white" /></div><div className="space-y-1"><label className="block text-xs font-semibold text-neutral-300">{t.menu.dishDescSi}</label><input type="text" value={descSi} onChange={(event) => setDescSi(event.target.value)} className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white" /></div></div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-semibold text-neutral-300">{t.menu.imageUrlLabel}</label>
              <div className="flex items-center gap-2">
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                <button type="button" onClick={() => fileInputRef.current?.click()} className="h-8 px-3 rounded-lg bg-[#161619] border border-[#FFD700]/35 text-xs font-bold text-[#FFD700] flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Photo
                </button>
                {previewUrl && (
                  <button type="button" onClick={handleRemovePhoto} className="h-8 px-2.5 rounded-lg bg-red-950/60 border border-red-500/40 text-xs font-semibold text-red-300">
                    Remove
                  </button>
                )}
              </div>
            </div>
            {previewUrl && (
              <div className="w-full h-36 rounded-xl overflow-hidden border border-[#FFD700]/25 bg-[#131317]">
                <img src={previewUrl} alt="Dish preview" className="w-full h-full object-cover" />
              </div>
            )}
            <input
              type="text"
              value={image}
              onChange={(event) => {
                setImage(event.target.value);
                if (!selectedFile) setPreviewUrl(event.target.value);
              }}
              placeholder="/src/assets/images/..."
              className="w-full h-[40px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/20 text-sm text-white"
            />
            {uploadError && <p className="text-xs font-semibold text-red-400">{uploadError}</p>}
          </div>

          <button type="submit" disabled={uploading} className="w-full h-[46px] rounded-xl gold-gradient-bg text-black font-extrabold text-sm disabled:opacity-60">
            {uploading ? 'Uploading...' : t.menu.saveDish}
          </button>
        </form>
      </div>
    </div>
  );
}

interface TableModalProps {
  t: Translations;
  table?: TableItem | null;
  initialTable?: TableItem | null;
  existingNumbers: number[];
  onClose: () => void;
  onSave: (data: { id?: string; number: number; seats: number }) => void;
}

export function TableModal(props: TableModalProps) {
  const { t, table, initialTable, existingNumbers, onClose, onSave } = props;
  const initial = table ?? initialTable ?? null;
  const [tableNumber, setTableNumber] = useState(initial ? String(initial.number) : String((Math.max(0, ...existingNumbers) || 0) + 1));
  const [seats, setSeats] = useState(initial ? String(initial.seats) : '4');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const num = parseInt(tableNumber, 10);
    const seatCount = parseInt(seats, 10);
    if (Number.isNaN(num) || num <= 0 || Number.isNaN(seatCount) || seatCount <= 0) return;
    if (existingNumbers.includes(num) && (!initial || initial.number !== num)) {
      setError(t.tables.duplicateTableError);
      return;
    }
    onSave({ id: initial?.id, number: num, seats: seatCount });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-xs bg-[#0B0B0D] border border-[#FFD700]/35 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between"><h2 className="text-sm font-bold text-[#FFD700]">{initial ? t.tables.editTable : t.tables.addTable.replace(/^\+\s*/, '')}</h2><button type="button" onClick={onClose} aria-label={t.admin.cancel} className="w-8 h-8 rounded-lg bg-[#161619] text-neutral-300 flex items-center justify-center"><X className="w-4 h-4" /></button></div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1"><label className="block text-xs font-semibold text-[#FFD700]">{t.tables.tableNumberLabel}</label><input required type="number" min="1" value={tableNumber} onChange={(event) => { setTableNumber(event.target.value); setError(''); }} className="w-full h-[42px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white font-mono-num" /></div>
          <div className="space-y-1"><label className="block text-xs font-semibold text-[#FFD700]">{t.tables.seatCapacityLabel}</label><input required type="number" min="1" max="30" value={seats} onChange={(event) => setSeats(event.target.value)} className="w-full h-[42px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 text-sm text-white font-mono-num" /></div>
          {error && <p className="text-xs font-semibold text-red-400">{error}</p>}
          <button type="submit" className="w-full h-[44px] rounded-xl gold-gradient-bg text-black font-extrabold text-sm">{t.tables.saveTable}</button>
        </form>
      </div>
    </div>
  );
}
