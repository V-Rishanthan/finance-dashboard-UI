import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, LineChart, PlusCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../store/slices/themeSlice';
import { selectTheme } from '../store/selectors';
import { clsx } from 'clsx';
import PropTypes from 'prop-types';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { path: '/add-expense', label: 'Add Expense', icon: PlusCircle },
  { path: '/insights', label: 'Insights', icon: LineChart },
];

export function Sidebar({ onClose }) {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const location = useLocation();

  return (
    <div className="w-64 h-full bg-white dark:bg-[var(--color-card-dark)] border-r border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] flex flex-col p-4">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-8 h-8 rounded-lg bg-[var(--color-emerald-accent)] flex items-center justify-center text-white font-bold font-heading">
          L
        </div>
        <h1 className="text-xl font-heading font-bold dark:text-white">Ledger</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200 nav-link-active',
                isActive
                  ? 'bg-emerald-50 dark:bg-emerald-500/10 text-[var(--color-emerald-accent)] border-l-4 border-[var(--color-emerald-accent)]'
                  : 'text-slate-600 dark:text-[var(--color-text-secondary-dark)] hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 border-l-4 border-transparent'
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] flex flex-col gap-4">
        {/* Theme Toggle */}
        <div className="px-2 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </span>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="w-[44px] h-[24px] bg-slate-200 dark:bg-slate-700 rounded-full relative transition-colors duration-300 focus:outline-none"
            aria-label="Toggle Theme"
          >
            <div
              className={clsx(
                'absolute top-[2px] w-5 h-5 rounded-full bg-white dark:bg-slate-900 shadow-sm transition-transform duration-300',
                theme === 'dark' ? 'translate-x-[22px]' : 'translate-x-[2px]'
              )}
            />
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 px-2 pt-2 pb-1">
          <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-sm">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
             Rishanthan .V
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              Finance Manager
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

Sidebar.propTypes = {
  onClose: PropTypes.func,
};
