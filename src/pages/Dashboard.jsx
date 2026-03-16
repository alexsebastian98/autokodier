import { useEffect, useMemo } from 'react';
import MetricCard from '../components/ui/MetricCard';
import CategoryChart from '../components/charts/CategoryChart';
import useAppStore from '../store/useAppStore';
import { formatDateTime } from '../utils/formatters';
import { useT } from '../i18n/useT';

const chapterSeries = [
  { chapter: 'Cardio', count: 18 },
  { chapter: 'Pulmo', count: 24 },
  { chapter: 'Neuro', count: 12 },
  { chapter: 'Gastro', count: 9 },
  { chapter: 'Endo', count: 15 },
  { chapter: 'Other', count: 6 },
  { chapter: 'Mixed', count: 11 },
];

function DashboardPage() {
  const t = useT();
  const stats = useAppStore((state) => state.stats);
  const history = useAppStore((state) => state.history);
  const refreshStats = useAppStore((state) => state.refreshStats);

  useEffect(() => {
    refreshStats();
  }, [refreshStats]);

  const errorRate = useMemo(() => {
    if (!history.length) {
      return 0;
    }
    const pending = history.filter((row) => row.status === 'Pending').length;
    return Math.round((pending / history.length) * 100);
  }, [history]);

  const recent = history.slice(0, 5);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label={t('dashboard.codedToday')}
          value={stats.coded_today}
          helper={t('dashboard.codedTodayHelper')}
          tone="blue"
        />
        <MetricCard
          label={t('dashboard.avgConfidence')}
          value={`${Math.round((stats.avg_confidence || 0) * 100)}%`}
          helper={t('dashboard.avgConfidenceHelper')}
          tone="green"
        />
        <MetricCard
          label={t('dashboard.timeSaved')}
          value={`${stats.time_saved_minutes} min`}
          helper={t('dashboard.timeSavedHelper')}
          tone="amber"
        />
        <MetricCard
          label={t('dashboard.errorRate')}
          value={`${errorRate}%`}
          helper={t('dashboard.errorRateHelper')}
          tone="red"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <CategoryChart data={chapterSeries} title={t('dashboard.chartTitle')} />

        <article className="card-surface p-5">
          <h3 className="text-lg font-bold text-slate-900">{t('dashboard.recentActivity')}</h3>
          <ul className="mt-4 space-y-3">
            {recent.map((item) => (
              <li key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">{formatDateTime(item.timestamp, t('locale'))}</p>
                    <p className="mono mt-1 text-sm font-bold text-slate-800">{item.topCode}</p>
                  </div>
                  <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700">
                    {Math.round(item.confidence * 100)}%
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.notePreview}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}

export default DashboardPage;
