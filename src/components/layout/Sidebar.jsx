import { NavLink } from 'react-router-dom';
import { useT } from '../../i18n/useT';

function Sidebar() {
  const t = useT();

  const navItems = [
    { to: '/dashboard', label: t('nav.dashboard') },
    { to: '/coder', label: t('nav.coder') },
    { to: '/history', label: t('nav.history') },
    { to: '/analytics', label: t('nav.analytics') },
  ];

  return (
    <aside className="w-full bg-brand-navy px-5 py-6 text-white lg:min-h-screen lg:w-72">
      <div className="mb-10">
        <p className="mono text-xs uppercase tracking-[0.25em] text-blue-200">{t('nav.clinicalAI')}</p>
        <h1 className="mt-2 text-3xl font-extrabold">AutoKodier</h1>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'block rounded-xl px-4 py-3 text-sm font-semibold transition',
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-700/30'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-white',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;

