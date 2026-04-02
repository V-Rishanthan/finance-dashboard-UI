import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Search,
  Plus,
  ArrowUpDown,
  ArrowUpRight,
  ArrowDownRight,
  Trash2,
  Edit2,
  Calendar as CalendarIcon,
  X,
  CreditCard,
  Banknote,
  UtensilsCrossed,
  Car,
  ShoppingBag,
  HeartPulse,
  Gamepad2,
  Lightbulb,
  MoreHorizontal,
} from 'lucide-react';
import { clsx } from 'clsx';
import { format, parseISO } from 'date-fns';
import {
  setSearch,
  setType,
  setCategory,
  setSortBy,
  setSortOrder,
  setDateRange,
  resetFilters,
} from '../store/slices/filtersSlice';
import { deleteTransaction } from '../store/slices/transactionsSlice';
import {
  selectFilteredTransactions,
  selectFilters,
  selectActiveFilterCount,
} from '../store/selectors';
import { formatCurrency } from '../utils/formatters';
import { CATEGORIES, CATEGORY_COLORS } from '../utils/constants';
import { toast } from 'react-toastify';
import { TransactionModal } from '../components/TransactionModal';
import PropTypes from 'prop-types';

function CategoryBadge({ category }) {
  const color = CATEGORY_COLORS[category] || '#94A3B8';
  let Icon = MoreHorizontal;

  if (category === 'Salary') Icon = Banknote;
  else if (category === 'Food') Icon = UtensilsCrossed;
  else if (category === 'Transport') Icon = Car;
  else if (category === 'Shopping') Icon = ShoppingBag;
  else if (category === 'Health') Icon = HeartPulse;
  else if (category === 'Entertainment') Icon = Gamepad2;
  else if (category === 'Utilities') Icon = Lightbulb;

  return (
    <div
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
      style={{
        backgroundColor: `${color}15`,
        borderColor: `${color}30`,
        color: color,
      }}
    >
      <Icon className="w-3.5 h-3.5" />
      {category}
    </div>
  );
}
CategoryBadge.propTypes = { category: PropTypes.string.isRequired };

export function Transactions() {
  const dispatch = useDispatch();
  const transactions = useSelector(selectFilteredTransactions);
  const filters = useSelector(selectFilters);
  const activeFilterCount = useSelector(selectActiveFilterCount);
  const role = useSelector((state) => state.role.role);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const displayedTransactions = transactions;

  const handleEdit = (transaction) => {
    if (role !== 'admin') {
      toast.error('Viewer role cannot edit transactions');
      return;
    }
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    if (role !== 'admin') {
      toast.error('Viewer role cannot add transactions');
      return;
    }
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = (id) => {
    if (role !== 'admin') {
      toast.error('Viewer role cannot delete transactions');
      return;
    }
    dispatch(deleteTransaction(id));
    setDeletingId(null);
    toast.success('Transaction deleted successfully');
  };

  return (
    <div className="space-y-6 stagger-fade-in pb-20 md:pb-6">
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-slate-900 dark:text-white mb-1">
            Transactions
          </h1>
          <p className="text-slate-500 dark:text-[var(--color-text-secondary-dark)] text-sm">
            Manage and view all your financial activity.
          </p>
        </div>

        {role === 'admin' ? (
          <button
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[var(--color-emerald-accent)] hover:bg-[#00c271] text-white rounded-lg font-medium transition-colors shadow-sm shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            Add Transaction
          </button>
        ) : (
          <span className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-400">
            Viewer can’t modify transactions
          </span>
        )}
      </div>

      {/* Filters Bar sticky */}
      <div className="bg-white dark:bg-[var(--color-card-dark)] border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] rounded-xl p-4 shadow-sm sticky top-[72px] z-10">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search descriptions..."
              value={filters.search}
              onChange={(e) => dispatch(setSearch(e.target.value))}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* Type Filter */}
          <select
            value={filters.type}
            onChange={(e) => dispatch(setType(e.target.value))}
            className="px-3 py-2 bg-slate-50 dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => dispatch(setCategory(e.target.value))}
            className="px-3 py-2 bg-slate-50 dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Sort */}
          <div className="flex items-center gap-1 bg-slate-50 dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 rounded-lg p-1">
            <select
              value={filters.sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="px-2 py-1 bg-transparent text-sm text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
            </select>
            <button
              onClick={() =>
                dispatch(
                  setSortOrder(filters.sortOrder === 'desc' ? 'asc' : 'desc')
                )
              }
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
              title={`Sort ${filters.sortOrder === 'desc' ? 'Descending' : 'Ascending'}`}
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
          </div>

          {/* Date Range Tooltip trigger (simplistic version for the assignment) */}
          <div className="flex items-center gap-2">
            <div className="relative group">
              <input
                type="date"
                value={filters.dateRange.start || ''}
                onChange={(e) =>
                  dispatch(
                    setDateRange({ ...filters.dateRange, start: e.target.value })
                  )
                }
                className="px-3 py-2 bg-slate-50 dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <span className="text-slate-400 text-sm">to</span>
            <div className="relative group">
              <input
                type="date"
                value={filters.dateRange.end || ''}
                onChange={(e) =>
                  dispatch(
                    setDateRange({ ...filters.dateRange, end: e.target.value })
                  )
                }
                className="px-3 py-2 bg-slate-50 dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          {/* Reset Filters */}
          {activeFilterCount > 0 && (
            <button
              onClick={() => dispatch(resetFilters())}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors ml-auto md:ml-0"
            >
              <X className="w-4 h-4" />
              Clear <span className="hidden sm:inline">Filters</span>
              <span className="bg-slate-200 dark:bg-slate-700 text-xs px-1.5 py-0.5 rounded-full ml-1">
                {activeFilterCount}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white dark:bg-[var(--color-card-dark)] border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] rounded-xl shadow-sm overflow-hidden">
        {displayedTransactions.length > 0 ? (
          <div className="divide-y divide-[var(--color-border-light)] dark:divide-[var(--color-border-dark)]">
            {displayedTransactions.map((t) => (
              <div
                key={t.id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className={clsx(
                      'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
                      t.type === 'income'
                        ? 'bg-emerald-50 dark:bg-emerald-500/10 text-[var(--color-emerald-accent)]'
                        : 'bg-red-50 dark:bg-red-500/10 text-[var(--color-crimson)]'
                    )}
                  >
                    {t.type === 'income' ? (
                      <ArrowUpRight className="w-5 h-5" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 dark:text-white truncate">
                      {t.description}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <CalendarIcon className="w-3 h-3" />
                        {format(parseISO(t.date), 'MMM dd, yyyy')}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                      <CategoryBadge category={t.category} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 mt-3 sm:mt-0 pl-14 sm:pl-0">
                  <div
                    className={clsx(
                      'font-heading font-semibold text-lg tabular-nums',
                      t.type === 'income'
                        ? 'text-[var(--color-emerald-accent)]'
                        : 'text-[var(--color-crimson)]'
                    )}
                  >
                    {t.type === 'income' ? '+' : '−'}
                    {formatCurrency(t.amount)}
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity focus-within:opacity-100">
                    {role === 'admin' ? (
                      deletingId === t.id ? (
                        <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-2 py-1 rounded-lg text-sm border border-red-200 dark:border-red-900/50">
                          <span className="font-medium text-xs">Delete?</span>
                          <button
                            onClick={() => handleDeleteConfirm(t.id)}
                            className="p-1 hover:bg-red-200 dark:hover:bg-red-900/40 rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingId(null)}
                            className="p-1 hover:bg-red-200 dark:hover:bg-red-900/40 rounded"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEdit(t)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeletingId(t.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )
                    ) : (
                      <span className="text-xs text-slate-500 dark:text-slate-400 py-1 px-2 border border-slate-200 dark:border-slate-700 rounded-lg">
                        Read-only
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
              <CreditCard className="w-8 h-8 text-slate-400 dark:text-slate-500" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
              No transactions found
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              {activeFilterCount > 0
                ? "We couldn't find any transactions matching your current filters."
                : "You haven't recorded any transactions yet. Start by adding one!"}
            </p>
            {activeFilterCount > 0 ? (
              <button
                onClick={() => dispatch(resetFilters())}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Clear all filters
              </button>
            ) : (
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-[var(--color-emerald-accent)] text-white rounded-lg font-medium hover:bg-[#00c271] transition-colors shadow-sm"
              >
                Add Transaction
              </button>
            )}
          </div>
        )}

      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        transaction={editingTransaction}
      />
    </div>
  );
}
