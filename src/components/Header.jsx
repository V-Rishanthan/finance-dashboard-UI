import { Menu, Shield } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { selectRole } from '../store/selectors';
import { setRole } from '../store/slices/roleSlice';
import PropTypes from 'prop-types';

export function Header({ onOpenMenu, title }) {
  const dispatch = useDispatch();
  const role = useSelector(selectRole);

  const handleRoleChange = (event) => {
    dispatch(setRole(event.target.value));
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] bg-white/80 dark:bg-[var(--color-card-dark)]/80 backdrop-blur-md sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMenu}
          className="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">
          <Shield className="w-3.5 h-3.5 opacity-70" />
          <span className="hidden sm:inline">Current role:</span>
          <span className="font-semibold">{role}</span>
        </div>

        <select
          aria-label="Select user role"
          className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E1E2E] text-xs"
          value={role}
          onChange={handleRoleChange}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </header>
  );
}

Header.propTypes = {
  onOpenMenu: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
};
