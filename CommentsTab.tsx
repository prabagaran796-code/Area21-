import { useState } from 'react';
import { MessageSquarePlus, Search, Trash2 } from 'lucide-react';
import { Dish, Language, TasteComment } from '../types';
import { formatTimeAgo, getLocalizedValue, Translations } from '../i18n';

interface CommentsTabProps {
  lang: Language;
  t: Translations;
  dishes: Dish[];
  comments: TasteComment[];
  onAddComment: (dishId: string, author: string, text: string) => void;
    canDeleteComment?: boolean;
  onRequestDeleteComment?: (commentId: string) => void;
  }

export function CommentsTab({
  lang,
  t,
  dishes,
  comments,
  onAddComment,
    canDeleteComment = false,
  onRequestDeleteComment,
  }: CommentsTabProps) {
  const [search, setSearch] = useState('');
  const [selectedDishId, setSelectedDishId] = useState('');
    const [error, setError] = useState('');
  const [text, setText] = useState('');
  const [author, setAuthor] = useState(''); 
  const safeDishes = Array.isArray(dishes) ? dishes : []; 
  const safeComments = Array.isArray(comments) ? comments : [];
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError(t.comments.writeSomethingError);
      return;
    }
    const targetDishId =
  selectedDishId || safeDishes[0]?.id;
    if (!targetDishId) return;

    onAddComment(targetDishId, author.trim(), text.trim());
    setText('');
    setAuthor('');
    setError('');
  };

  const q = search.trim().toLowerCase();

const matchingDishes =
  safeDishes.filter((dish) => {
    if (!q) return true;
    const dishNames = `${dish.name?.en ?? ''}
${dish.name?.ta ?? ''}
${dish.name?.si ?? ''}`.toLowerCase();
    const dishComments =
  safeComments.filter((c) => c.dishId ===
  dish.id);
    const commentMatches = dishComments.some(
          (c) =>
        String(c.text ?? '').toLowerCase().includes(q) ||
        String(c.author ?? '').toLowerCase().includes(q)
    );
    return dishNames.includes(q) || commentMatches;
  });

  return (
    <div className="space-y-3">
      {/* Search Comments Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#FFD700]/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.comments.searchPlaceholder}
          className="w-full h-[42px] pl-9 pr-3 rounded-xl bg-[#0D0D10] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-sm text-white placeholder:text-neutral-500"
        />
      </div>

      {/* Post New Taste Feedback Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#0C0C0E] border border-[#FFD700]/30 rounded-xl p-3 space-y-2.5"
      >
        <div className="flex items-center gap-1.5 text-sm font-bold text-[#FFD700]">
          <MessageSquarePlus className="w-4 h-4" />
          <h2>{t.comments.title}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <select
            value={selectedDishId}
            onChange={(e) => setSelectedDishId(e.target.value)}
            aria-label={t.comments.selectDish}
            className="w-full h-[42px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-xs sm:text-sm text-white"
          >
                        {safeDishes.map((d) => (
              <option key={d.id} value={d.id} className="bg-black text-white">
                {getLocalizedValue(d.name, lang)}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder={`${t.comments.yourNameOptional} — ${t.comments.namePlaceholder}`}
            className="w-full h-[42px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-xs sm:text-sm text-white placeholder:text-neutral-500"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError('');
            }}
            placeholder={t.comments.commentPlaceholder}
            className="flex-1 h-[42px] px-3 rounded-xl bg-[#131317] border border-[#FFD700]/25 focus:border-[#FFEA00] focus:outline-none text-sm text-white placeholder:text-neutral-500"
          />
          <button
            type="submit"
            className="min-h-[42px] w-full sm:w-auto px-4 rounded-xl gold-gradient-bg text-black text-xs sm:text-sm font-bold leading-tight whitespace-normal break-words text-center active:scale-[0.98] transition-transform"
          >
            {t.comments.postComment}
          </button>
        </div>

        {error && <p className="text-xs text-red-400 font-semibold">{error}</p>}
      </form>

      {/* Per-Dish Feedback Sections */}
      {matchingDishes.length === 0 ? (
        <div className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-5 text-center text-sm text-neutral-400">
          {t.comments.noMatchingComments}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
          {matchingDishes.map((dish) => {
            const dishComments = safeComments.filter((c) => c.dishId === dish.id)
                      .filter((c) => {
              if (!q) return true;
              return (String(c.text ?? '').toLowerCase().includes(q) ||
                String(c.author ?? '').toLowerCase().includes(q));
            })
            .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
         return (
              <section
                key={dish.id}
                className="bg-[#0B0B0D] border border-[#FFD700]/20 rounded-xl p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#FFD700]/15">
                  <h3 className="text-xs sm:text-sm font-bold text-[#FFD700] truncate">
                    {getLocalizedValue(dish.name, lang)}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedDishId(dish.id)}
                    className="text-[11px] font-semibold text-[#FFEA00] hover:underline leading-tight whitespace-normal break-words text-right shrink-0 max-w-[45%]"
                  >
                    + {t.comments.postComment}
                  </button>
                </div>

                {dishComments.length === 0 ? (
                  <p className="text-xs text-neutral-500 py-0.5">{t.comments.noCommentsForDish}</p>
                ) : (
                  <ul className="divide-y divide-[#FFD700]/10">
                    {dishComments.map((c) => (
                      <li key={c.id} className="py-1.5 first:pt-0 last:pb-0 space-y-0.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-400">
                          <span className="font-semibold text-neutral-200">
                            {String(c.author ?? '').trim() || t.comments.anonymous}
                          </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                          <span>{formatTimeAgo(Number(c.createdAt || 0))}</span>
                          {canDeleteComment && onRequestDeleteComment && (
                            <button
                              type="button"
                              onClick={() => onRequestDeleteComment(c.id)}
                              aria-label={t.admin.delete}
                              title={t.admin.delete}
                              className="p-1 rounded-md text-red-400 hover:bg-red-500/15 hover:text-red-300 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                        <p className="text-xs text-neutral-300 leading-snug">{c.text}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
