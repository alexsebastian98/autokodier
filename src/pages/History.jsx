import { useMemo, useState } from 'react';
import useAppStore from '../store/useAppStore';
import { formatDateTime, truncate } from '../utils/formatters';
import { useT } from '../i18n/useT';

function HistoryPage() {
  const t = useT();
  const history = useAppStore((state) => state.history);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortDirection, setSortDirection] = useState('desc');

  const categories = useMemo(() => {
    const setValues = new Set(history.map((item) => item.category));
    return ['All', ...Array.from(setValues)];
  }, [history]);

  const rows = useMemo(() => {
    const filtered = history.filter((item) =>
      categoryFilter === 'All' ? true : item.category === categoryFilter,
    );

    filtered.sort((a, b) => {
      if (sortDirection === 'asc') {
        return a.confidence - b.confidence;
      }
      return b.confidence - a.confidence;
    });

    return filtered;
  }, [history, categoryFilter, sortDirection]);

  return (
    <div className="space-y-4">
      <section className="card-surface p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t('history.title')}</h3>
            <p className="text-sm text-slate-500">{t('history.subtitle')}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <label className="text-xs font-semibold text-slate-500">
              {t('history.category')}
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="ml-2 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700"
              >
                {categories.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-semibold text-slate-500">
              {t('history.sortConfidence')}
              <select
                value={sortDirection}
                onChange={(event) => setSortDirection(event.target.value)}
                className="ml-2 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700"
              >
                <option value="desc">{t('history.highToLow')}</option>
                <option value="asc">{t('history.lowToHigh')}</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-3">{t('history.col.timestamp')}</th>
                <th className="px-3 py-3">{t('history.col.notePreview')}</th>
                <th className="px-3 py-3">{t('history.col.topCode')}</th>
                <th className="px-3 py-3">{t('history.col.confidence')}</th>
                <th className="px-3 py-3">{t('history.col.category')}</th>
                <th className="px-3 py-3">{t('history.col.status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-3 py-3 text-slate-600">{formatDateTime(item.timestamp, t('locale'))}</td>
                  <td className="px-3 py-3 text-slate-700">{truncate(item.notePreview, 60)}</td>
                  <td className="mono px-3 py-3 font-bold text-slate-800">{item.topCode}</td>
                  <td className="px-3 py-3 text-slate-700">{Math.round(item.confidence * 100)}%</td>
                  <td className="px-3 py-3 text-slate-700">{item.category}</td>
                  <td className="px-3 py-3">
                    <span
                      className={[
                        'rounded-full px-2 py-1 text-xs font-bold',
                        item.status === 'Accepted'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700',
                      ].join(' ')}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default HistoryPage;
