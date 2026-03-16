import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useT } from '../../i18n/useT';

const colors = ['#2563EB', '#0F172A', '#16A34A', '#D97706', '#DC2626', '#38BDF8'];

function ChapterPieChart({ data }) {
  const t = useT();
  return (
    <section className="card-surface p-5">
      <h3 className="mb-4 text-lg font-bold text-slate-900">{t('chart.pieTitle')}</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={2}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {data.map((entry, index) => (
          <div key={entry.name} className="flex items-center gap-2 text-sm text-slate-600">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colors[index % colors.length] }}
            />
            <span>{entry.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ChapterPieChart;
