import ConfidenceBar from './ConfidenceBar';
import { useT } from '../../i18n/useT';

function CodeCard({ suggestion, onAccept, onFhirExport }) {
  const t = useT();
  return (
    <article className="card-surface p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="mono text-lg font-bold text-slate-900">{suggestion.code}</p>
          <p className="text-sm text-slate-600">{suggestion.description}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
          {suggestion.category}
        </span>
      </div>

      <ConfidenceBar confidence={suggestion.confidence} />

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onAccept(suggestion)}
          className="rounded-lg bg-brand-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          {t('codeCard.accept')}
        </button>
        <button
          type="button"
          onClick={() => onFhirExport([suggestion], `${suggestion.code}-condition.json`)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          {t('codeCard.fhirExport')}
        </button>
      </div>
    </article>
  );
}

export default CodeCard;

