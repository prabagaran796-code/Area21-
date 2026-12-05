import { Armchair, Pencil, Plus, Users } from 'lucide-react';
import { TableItem } from './types';
import { Translations } from './i18n';

interface TablesTabProps {
  t: Translations;
  lang?: 'en' | 'ta' | 'si';
  tables: TableItem[];
  isAdmin?: boolean;
  onAddTable: () => void;
  onEditTable: (table: TableItem) => void;
  onToggleTableStatus: (tableId: string) => void;
}

export function TablesTab({ t, tables, onAddTable, onEditTable, onToggleTableStatus }: TablesTabProps) {
  const safeTables = Array.isArray(tables) ? tables : [];
  const sortedTables = [...safeTables].sort((a, b) => a.number - b.number);
  const freeCount = safeTables.filter((table) => table.status === 'free').length;

  return (
    <div className="space-y-3">
      <div className="bg-[#0C0C0E] border border-[#FFD700]/25 rounded-xl p-3 flex items-center justify-between gap-2">
        <div className="min-w-0"><h2 className="text-sm sm:text-base font-bold text-[#FFD700] truncate">{t.tables.title}</h2><p className="text-xs text-neutral-300 tabular-nums"><span className="font-bold text-[#FFD700]">{freeCount}</span> {t.tables.freeCountSuffix} · <span className="text-neutral-400">{sortedTables.length}</span> {t.tables.totalSuffix}</p></div>
        <button type="button" onClick={onAddTable} className="h-[40px] px-3.5 rounded-xl gold-gradient-bg text-black text-xs sm:text-sm font-bold inline-flex items-center gap-1 whitespace-nowrap shadow-[0_0_15px_rgba(255,215,0,0.22)] active:scale-[0.98] transition-transform"><Plus className="w-4 h-4" /> {t.tables.addTable.replace(/^\+\s*/, '')}</button>
      </div>
      {sortedTables.length === 0 ? (
        <div className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-6 text-center text-sm text-neutral-400">{t.tables.noTablesYet}</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {sortedTables.map((table) => {
            const isFree = table.status === 'free';
            return (
              <article key={table.id} className={`bg-[#0B0B0D] border rounded-xl p-3 flex flex-col justify-between gap-2.5 ${isFree ? 'border-emerald-500/40' : 'border-amber-500/45'}`}>
                <div className="flex items-start justify-between gap-1.5"><div><div className="flex items-center gap-1.5"><Armchair className={`w-4 h-4 ${isFree ? 'text-emerald-400' : 'text-amber-400'}`} /><h3 className="text-sm font-bold text-white">{t.tables.tableLabel} {table.number}</h3></div><p className="mt-0.5 text-[11px] text-neutral-400 inline-flex items-center gap-1"><Users className="w-3 h-3" /> {table.seats} {t.tables.seatsUnit}</p></div><span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${isFree ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>{isFree ? t.tables.free : t.tables.occupied}</span></div>
                <div className="flex items-center gap-1.5"><button type="button" onClick={() => onToggleTableStatus(table.id)} className={`flex-1 min-h-[38px] px-2 rounded-lg text-[11px] font-bold whitespace-nowrap ${isFree ? 'bg-amber-500/15 border border-amber-400/40 text-amber-300' : 'bg-emerald-500/15 border border-emerald-400/40 text-emerald-300'}`}>{isFree ? t.tables.markOccupied : t.tables.markFree}</button><button type="button" onClick={() => onEditTable(table)} title={t.tables.editBtn} className="w-[38px] h-[38px] rounded-lg bg-[#161619] border border-[#FFD700]/25 text-[#FFD700] flex items-center justify-center"><Pencil className="w-3.5 h-3.5" /></button></div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
