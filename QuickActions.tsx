interface QuickActionsProps {
  onViewMenu: () => void;
  onOrderFood: () => void;
  onMyOrders: () => void;
  onFavorites: () => void;
  onContact: () => void;
}

export function QuickActions({
  onViewMenu,
  onOrderFood,
  onMyOrders,
  onFavorites,
  onContact,
}: QuickActionsProps) {
  return (
    <section className="grid grid-cols-2 gap-2.5">
      <button
        type="button"
        onClick={onViewMenu}
        className="rounded-2xl border border-neutral-800 bg-[#141414] px-4 py-3 text-sm text-white"
      >
        View Menu
      </button>
      <button
        type="button"
        onClick={onOrderFood}
        className="rounded-2xl bg-[#d4af37] px-4 py-3 text-sm font-semibold text-[#090909]"
      >
        Order Food
      </button>
      <button
        type="button"
        onClick={onMyOrders}
        className="rounded-2xl border border-neutral-800 bg-[#141414] px-4 py-3 text-sm text-white"
      >
        My Orders
      </button>
      <button
        type="button"
        onClick={onFavorites}
        className="rounded-2xl border border-neutral-800 bg-[#141414] px-4 py-3 text-sm text-white"
      >
        My Favorites
      </button>
      <button
        type="button"
        onClick={onContact}
        className="col-span-2 rounded-2xl border border-[#d4af37]/35 bg-[#12110c] px-4 py-3 text-sm text-[#d4af37]"
      >
        Contact AREA 21
      </button>
    </section>
  );
}

