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
  const sortedTables = [...tables].sort((a, b) => a.number - b.number);
  const freeCount = tables.filter((table) => table.status === 'free').length;

  return (
    <div className="space-y-3">
      <div className="bg-[#0C0C0E] border border-[#FFD700]/25 rounded-xl p-3 flex items-center justify-between gap-2">
        <div className="min-w-0"><h2 className="text-sm sm:text-base font-bold text-[#FFD700] truncate">{t.tables.title}</h2><p className="text-xs text-neutral-300 tabular-nums"><span className="font-bold text-[#FFEA00]">{freeCount}</span> {t.tables.freeCountSuffix} · <span>{tables.length}</span> {t.tables.totalSuffix}</p></div>
        <button type="button" onClick={onAddTable} className="h-[40px] px-3.5 rounded-xl gold-gradient-bg text-black text-xs sm:text-sm font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0"><Plus className="w-4 h-4" /><span>{t.tables.addTable.replace(/^\+\s*/, '')}</span></button>
      </div>
      {sortedTables.length === 0 ? (
        <div className="bg-[#0C0C0E] border border-[#FFD700]/20 rounded-xl p-6 text-center text-sm text-neutral-400">{t.tables.noTablesYet}</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {sortedTables.map((table) => {
            const isFree = table.status === 'free';
            return (
              <article key={table.id} className={`bg-[#0B0B0D] border rounded-xl p-3 flex flex-col justify-between gap-2.5 ${isFree ? 'border-emerald-500/40' : 'border-amber-500/45'}`}>
                <div className="flex items-start justify-between gap-1.5"><div><div className="flex items-center gap-1.5"><Armchair className={`w-4 h-4 ${isFree ? 'text-emerald-400' : 'text-amber-400'}`} /><h3 className="text-sm font-bold text-white tabular-nums">{t.tables.tableLabel} {table.number}</h3></div><p className="mt-1 inline-flex items-center gap-1 text-xs text-neutral-300 tabular-nums"><Users className="w-3.5 h-3.5 text-[#FFD700]" /><span>{table.seats} {t.tables.seatsUnit}</span></p></div><span className={`text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap ${isFree ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35' : 'bg-amber-500/20 text-amber-300 border border-amber-500/35'}`}>{isFree ? t.tables.free : t.tables.occupied}</span></div>
                <div className="flex items-center gap-1.5"><button type="button" onClick={() => onToggleTableStatus(table.id)} className={`flex-1 min-h-[38px] px-2 rounded-lg text-[11px] font-bold border whitespace-nowrap ${isFree ? 'bg-[#161619] border-amber-500/40 text-amber-300' : 'bg-emerald-500/20 border-emerald-400 text-emerald-300'}`}>{isFree ? t.tables.markOccupied : t.tables.markFree}</button><button type="button" onClick={() => onEditTable(table)} aria-label={`${t.tables.editBtn} ${t.tables.tableLabel} ${table.number}`} className="min-h-[38px] min-w-[38px] px-2 rounded-lg bg-[#151518] border border-[#FFD700]/25 text-[#FFD700] flex items-center justify-center"><Pencil className="w-3.5 h-3.5" /></button></div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
