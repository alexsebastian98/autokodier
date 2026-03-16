import useAppStore from '../../store/useAppStore';
import { useT } from '../../i18n/useT';

function TopBar() {
  const t = useT();
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-soft">
      <div>
        <p className="text-sm text-slate-500">{t('topbar.subtitle')}</p>
        <h2 className="text-xl font-bold text-slate-900">{t('topbar.title')}</h2>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-lg border border-slate-200 p-0.5">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
              language === 'en' ? 'bg-brand-primary text-white' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage('de')}
            className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
              language === 'de' ? 'bg-brand-primary text-white' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            DE
          </button>
        </div>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">{t('topbar.demo')}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {t('topbar.icdTag')}
        </span>
      </div>
    </header>
  );
}

export default TopBar;

