import {
  Armchair,
  ClipboardList,
  Cookie,
  Home,
  MessageSquareText,
  UtensilsCrossed,
} from 'lucide-react';
import { TabId } from '../types';
import { Translations } from '../i18n';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  isAdmin: boolean;
  openOrdersCount: number;
  hasReadyCustomerOrder: boolean;
  t: Translations;
}

export function BottomNav({
  activeTab,
  onSelectTab,
  isAdmin,
  openOrdersCount,
  hasReadyCustomerOrder,
  t,
}: BottomNavProps) {
  const baseItems: {
    id: TabId;
    label: string;
    icon: typeof Home;
    badge?: number;
    readySignal?: boolean;
  }[] = [
    { id: 'home', label: t.tabs.home, icon: Home },
    { id: 'menu', label: t.tabs.menu, icon: UtensilsCrossed },
    { id: 'snacks', label: t.tabs.snacks, icon: Cookie },
    {
      id: 'orders',
      label: t.tabs.orders,
      icon: ClipboardList,
      badge: isAdmin ? openOrdersCount : undefined,
      readySignal: !isAdmin && hasReadyCustomerOrder,
    },
    { id: 'comments', label: t.tabs.comments, icon: MessageSquareText },
  ];

  const navItems = isAdmin
    ? [...baseItems, { id: 'tables' as TabId, label: t.tabs.tables, icon: Armchair }]
    : baseItems;

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-[#FFD700]/25 pb-safe"
    >
      <div
        className={`max-w-5xl mx-auto grid h-[56px] ${
          isAdmin ? 'grid-cols-6' : 'grid-cols-5'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] px-0.5 transition-colors duration-150 ${
                active ? 'text-[#FFEA00]' : 'text-neutral-400 hover:text-[#FFD700]'
              }`}
            >
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-[2px] bg-[#FFEA00] rounded-b-full" />
              )}
              <div className="relative">
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FFEA00] text-black text-[10px] font-bold leading-[16px] text-center tabular-nums">
                    {item.badge}
                  </span>
                )}
                {item.readySignal && (
                  <span className="absolute -top-1 -right-2 px-1 h-[14px] rounded bg-emerald-400 text-black text-[9px] font-extrabold leading-[14px]">
                    ✓
                  </span>
                )}
              </div>
              <span className="text-[9.5px] sm:text-[11px] font-semibold leading-tight truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
