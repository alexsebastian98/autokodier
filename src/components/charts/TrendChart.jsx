import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useT } from '../../i18n/useT';

function TrendChart({ data }) {
  const t = useT();
  return (
    <section className="card-surface p-5">
      <h3 className="mb-4 text-lg font-bold text-slate-900">{t('chart.trendTitle')}</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
            <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 12 }} />
            <YAxis domain={[50, 100]} tick={{ fill: '#475569', fontSize: 12 }} />
            <Tooltip formatter={(value) => `${value}%`} />
            <Line
              type="monotone"
              dataKey="confidence"
              stroke="#2563EB"
              strokeWidth={3}
              dot={{ r: 2 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default TrendChart;
