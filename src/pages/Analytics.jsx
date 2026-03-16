import { useMemo } from 'react';
import ChapterPieChart from '../components/charts/ChapterPieChart';
import TrendChart from '../components/charts/TrendChart';
import VolumeChart from '../components/charts/VolumeChart';
import useAppStore from '../store/useAppStore';
import { useT } from '../i18n/useT';

const trendSeries = Array.from({ length: 30 }).map((_, idx) => ({
  day: `D${idx + 1}`,
  confidence: 62 + ((idx * 7) % 31),
}));

const volumeSeries = Array.from({ length: 30 }).map((_, idx) => ({
  day: `D${idx + 1}`,
  volume: 8 + ((idx * 5) % 16),
}));

function AnalyticsPage() {
  const t = useT();
  const history = useAppStore((state) => state.history);

  const pieData = useMemo(() => {
    const buckets = history.reduce((acc, row) => {
      acc[row.category] = (acc[row.category] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(buckets).map(([name, value]) => ({ name, value }));
  }, [history]);

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-2">
        <TrendChart data={trendSeries} />
        <ChapterPieChart data={pieData} />
      </section>

      <VolumeChart data={volumeSeries} />

      <section className="card-surface p-5">
        <h3 className="text-lg font-bold text-slate-900">{t('analytics.modelInfo')}</h3>
        <dl className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('analytics.modelName')}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-800">{t('analytics.modelNameValue')}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('analytics.trainingNote')}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-800">{t('analytics.trainingNoteValue')}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('analytics.supportedLanguage')}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-800">{t('analytics.supportedLanguageValue')}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('analytics.icdVersion')}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-800">{t('analytics.icdVersionValue')}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

export default AnalyticsPage;
