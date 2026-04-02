import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, LineChart, PlusCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { useSelector } from 'react-redux';
import { selectTheme } from '../store/selectors';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { path: '/add-expense', label: 'Add Expense', icon: PlusCircle },
  { path: '/insights', label: 'Insights', icon: LineChart },
];

export function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const theme = useSelector(selectTheme);

  // Apply theme class to html element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Handle page titles based on route
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Dashboard';
      case '/transactions':
        return 'Transactions';
      case '/add-expense':
        return 'Add Expense';
      case '/insights':
        return 'Insights';
      default:
        return 'Ledger';
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-light-bg)] dark:bg-[var(--color-obsidian)] text-[var(--color-text-primary-light)] dark:text-[var(--color-text-primary-dark)] font-sans transition-colors duration-300 relative">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.2] dark:opacity-[0.8] pointer-events-none z-0 mix-blend-overlay"></div>

      <div className="flex h-screen overflow-hidden relative z-10">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0 z-20">
          <Sidebar />
        </aside>

        {/* Mobile Drawer (Sidebar) */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-black/50 modal-overlay"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="relative flex-1 w-64 max-w-xs bg-white dark:bg-[#13131A] drawer-slide h-full shadow-2xl overflow-y-auto">
              <Sidebar onClose={() => setIsMobileMenuOpen(false)} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header
            title={getPageTitle()}
            onOpenMenu={() => setIsMobileMenuOpen(true)}
          />

          <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
            {/* Page content with transition wrapper */}
            <div key={location.pathname} className="page-enter max-w-7xl mx-auto pb-16 md:pb-0">
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-[var(--color-card-dark)] border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] flex items-center justify-around px-2 z-40 pb-safe">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={clsx(
                'flex flex-col items-center justify-center w-full h-full space-y-1',
                isActive
                  ? 'text-[var(--color-emerald-accent)]'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
