import { useEffect, useMemo, useState } from 'react';
import { useT } from '../../i18n/useT';

const clampPercent = (value) => Math.max(0, Math.min(100, Math.round(value * 100)));

function ConfidenceBar({ confidence }) {
  const t = useT();
  const finalPercent = clampPercent(confidence);
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    setAnimatedPercent(0);
    const animation = window.requestAnimationFrame(() => {
      setAnimatedPercent(finalPercent);
    });
    return () => window.cancelAnimationFrame(animation);
  }, [finalPercent]);

  const tone = useMemo(() => {
    if (finalPercent > 85) {
      return 'bg-brand-success';
    }
    if (finalPercent >= 60) {
      return 'bg-brand-warning';
    }
    return 'bg-brand-danger';
  }, [finalPercent]);

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>{t('confidence.label')}</span>
        <span>{animatedPercent}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full ${tone} transition-all duration-700 ease-out`}
          style={{ width: `${animatedPercent}%` }}
        />
      </div>
    </div>
  );
}

export default ConfidenceBar;

