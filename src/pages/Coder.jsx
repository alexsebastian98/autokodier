import { useMemo } from 'react';
import toast from 'react-hot-toast';
import CodeCard from '../components/ui/CodeCard';
import useAppStore from '../store/useAppStore';
import { exampleNotes } from '../data/exampleNotes';
import { downloadFhirBundle } from '../utils/fhirExport';
import { useT } from '../i18n/useT';

function ResultsSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={`skel-${index}`} className="card-surface p-4">
          <div className="skeleton h-5 w-1/3" />
          <div className="mt-3 space-y-2">
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-5/6" />
          </div>
          <div className="mt-4 skeleton h-2 w-full" />
          <div className="mt-4 flex gap-2">
            <div className="skeleton h-9 w-20" />
            <div className="skeleton h-9 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

function CoderPage() {
  const t = useT();
  const note = useAppStore((state) => state.note);
  const suggestions = useAppStore((state) => state.suggestions);
  const acceptedCodes = useAppStore((state) => state.acceptedCodes);
  const isCoding = useAppStore((state) => state.isCoding);
  const processing = useAppStore((state) => state.lastProcessing);
  const language = useAppStore((state) => state.language);

  const setNote = useAppStore((state) => state.setNote);
  const loadExample = useAppStore((state) => state.loadExample);
  const codeCurrentNote = useAppStore((state) => state.codeCurrentNote);
  const acceptCode = useAppStore((state) => state.acceptCode);
  const removeAcceptedCode = useAppStore((state) => state.removeAcceptedCode);
  const clearAcceptedCodes = useAppStore((state) => state.clearAcceptedCodes);

  const charCount = note.length;
  const tokenCountPreview = useMemo(() => {
    if (!note.trim()) {
      return 0;
    }
    return note.trim().split(/\s+/).length;
  }, [note]);

  const handleCode = async () => {
    const result = await codeCurrentNote();

    if (result.ok) {
      toast.success(t('toast.codedSuccess'));
      return;
    }

    if (result.reason === 'empty') {
      toast.error(t('toast.emptyNote'));
      return;
    }

    toast.error(t('toast.codingFailed'));
  };

  const handleAccept = (candidate) => {
    const accepted = acceptCode(candidate);
    if (accepted) {
      toast.success(t('toast.codeAccepted', { code: candidate.code }));
    } else {
      toast(t('toast.alreadyAccepted'));
    }
  };

  const handleExport = (codes, filename) => {
    if (!codes.length) {
      toast.error(t('toast.noCodeForExport'));
      return;
    }

    downloadFhirBundle(codes, filename);
    toast.success(t('toast.fhirDownloaded'));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_1fr]">
      <section className="card-surface p-5">
        <h3 className="text-lg font-bold text-slate-900">{t('coder.inputTitle')}</h3>
        <p className="mt-1 text-sm text-slate-500">
          {t('coder.inputSubtitle')}
        </p>

        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder={t('coder.placeholder')}
          className="mt-4 h-72 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>{charCount} {t('coder.characters')}</span>
          <span>{tokenCountPreview} {t('coder.tokens')}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => loadExample(exampleNotes.cardiology[language])}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t('coder.loadCardiology')}
          </button>
          <button
            type="button"
            onClick={() => loadExample(exampleNotes.pulmonology[language])}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t('coder.loadPulmonology')}
          </button>
          <button
            type="button"
            onClick={() => loadExample(exampleNotes.neurology[language])}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t('coder.loadNeurology')}
          </button>
        </div>

        <button
          type="button"
          onClick={handleCode}
          disabled={isCoding}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isCoding && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          )}
          {isCoding ? t('coder.coding') : t('coder.codeNote')}
        </button>

        <div className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-600">
          {t('coder.lastProcessing')}: {processing.processingTimeMs} {t('coder.ms')}, {processing.tokenCount} {t('coder.tokensBackend')}
        </div>
      </section>

      <section className="space-y-4">
        <div className="card-surface p-5">
          <h3 className="text-lg font-bold text-slate-900">{t('coder.suggestionsTitle')}</h3>
          <p className="mt-1 text-sm text-slate-500">{t('coder.suggestionsSubtitle')}</p>

          <div className="mt-4 space-y-3">
            {isCoding && <ResultsSkeleton />}
            {!isCoding && !suggestions.length && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                {t('coder.noSuggestions')}
              </div>
            )}
            {!isCoding &&
              suggestions.map((suggestion) => (
                <CodeCard
                  key={suggestion.code}
                  suggestion={suggestion}
                  onAccept={handleAccept}
                  onFhirExport={handleExport}
                />
              ))}
          </div>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900">{t('coder.acceptedCodesTitle')}</h3>
            <button
              type="button"
              onClick={clearAcceptedCodes}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700"
            >
              {t('coder.clear')}
            </button>
          </div>

          {!acceptedCodes.length && (
            <p className="mt-3 text-sm text-slate-500">{t('coder.noAccepted')}</p>
          )}

          <ul className="mt-3 space-y-2">
            {acceptedCodes.map((item) => (
              <li
                key={item.code}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
              >
                <div>
                  <p className="mono text-sm font-bold text-slate-900">{item.code}</p>
                  <p className="text-xs text-slate-600">{item.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeAcceptedCode(item.code)}
                  className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                >
                  {t('coder.remove')}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => handleExport(acceptedCodes, 'autokodier-accepted-codes.json')}
            className="mt-4 w-full rounded-xl bg-brand-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {t('coder.exportFhir')}
          </button>
        </div>
      </section>
    </div>
  );
}

export default CoderPage;
