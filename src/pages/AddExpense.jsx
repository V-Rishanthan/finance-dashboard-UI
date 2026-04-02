// AddExpense.jsx
// A dedicated page to add a new expense.
// Junior-friendly: each section is clearly commented for easy understanding.

import { useState, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  DollarSign,
  PenTool,
  Tag,
  CalendarDays,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { clsx } from 'clsx';
import { addTransaction } from '../store/slices/transactionsSlice';
import { generateId } from '../utils/formatters';
import { CATEGORIES } from '../utils/constants';
import { toast } from 'react-toastify';
import { selectRole } from '../store/selectors';

// ------------------------------------------------------------------
// AddExpense Page Component
// ------------------------------------------------------------------
export function AddExpense() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const role = useSelector(selectRole);

  if (role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto py-20 text-center">
        <h1 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Access Denied</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          You are in viewer mode. Only admin users can add expenses.
        </p>
        <button
          onClick={() => navigate('/transactions')}
          className="px-4 py-2 bg-[var(--color-emerald-accent)] text-white rounded-lg"
        >
          Back to Transactions
        </button>
      </div>
    );
  }

  // ── Form state ─────────────────────────────────────────────────
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0], // today's date (YYYY-MM-DD)
  });

  // ── Validation errors state ─────────────────────────────────────
  const [errors, setErrors] = useState({});

  // ── Loading / success state ─────────────────────────────────────
  const [submitted, setSubmitted] = useState(false);

  // ── Helper: update a single field in formData ───────────────────
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // clear the error for this field as the user types
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  // ── Validate form before submitting ────────────────────────────
  const validate = () => {
    const newErrors = {};

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required.';
    }

    if (
      !formData.amount ||
      isNaN(formData.amount) ||
      Number(formData.amount) <= 0
    ) {
      newErrors.amount = 'Enter a valid positive amount.';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required.';
    }

    setErrors(newErrors);
    // returns true only if there are no errors
    return Object.keys(newErrors).length === 0;
  };

  // ── Handle form submission ──────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    // stop here if validation fails
    if (!validate()) return;

    // build the new expense object
    const newExpense = {
      id: generateId(),             // unique ID from our utility
      type: 'expense',              // always an expense on this page
      description: formData.description.trim(),
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
    };

    // dispatch to Redux store
    dispatch(addTransaction(newExpense));

    // show success toast
    toast.success('Expense added successfully!');

    // mark as submitted to show the success banner briefly
    setSubmitted(true);

    // reset form after 1.5 s, then navigate to transactions list
    setTimeout(() => {
      setSubmitted(false);
      navigate('/transactions');
    }, 1500);
  };

  // ── Handle cancel button ────────────────────────────────────────
  const handleCancel = () => {
    navigate('/transactions');
  };

  // ── Render ──────────────────────────────────────────────────────
  return (
    <div className="space-y-6 stagger-fade-in pb-20 md:pb-6 max-w-xl mx-auto">

      {/* ── Page Header ── */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleCancel}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700
                     text-slate-500 hover:text-slate-800 dark:hover:text-slate-200
                     hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">
            Add Expense
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Record a new expense to your finance tracker.
          </p>
        </div>
      </div>

      {/* ── Success Banner (shown briefly after submit) ── */}
      {submitted && (
        <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-500/10
                        border border-emerald-200 dark:border-emerald-500/30 rounded-xl">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Expense saved! Redirecting to transactions…
          </p>
        </div>
      )}

      {/* ── Form Card ── */}
      <div className="bg-white dark:bg-[var(--color-card-dark)]
                      border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)]
                      rounded-2xl shadow-sm p-6 space-y-5">

        <form onSubmit={handleSubmit} noValidate className="space-y-5">

          {/* ── Amount Field ── */}
          <div>
            <label
              htmlFor="expense-amount"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Amount <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                id="expense-amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
                className={clsx(
                  'w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-[#1E1E2E] border rounded-xl',
                  'text-lg font-medium text-slate-900 dark:text-white',
                  'focus:outline-none focus:ring-2 transition-colors',
                  errors.amount
                    ? 'border-red-400 focus:ring-red-400/40'
                    : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500/40'
                )}
              />
            </div>
            {/* inline error message */}
            {errors.amount && (
              <p className="mt-1.5 text-xs text-red-500">{errors.amount}</p>
            )}
          </div>

          {/* ── Description Field ── */}
          <div>
            <label
              htmlFor="expense-description"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Description <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <PenTool className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="expense-description"
                type="text"
                placeholder="e.g. Weekly groceries"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className={clsx(
                  'w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1E1E2E] border rounded-xl',
                  'text-sm text-slate-900 dark:text-white',
                  'focus:outline-none focus:ring-2 transition-colors',
                  errors.description
                    ? 'border-red-400 focus:ring-red-400/40'
                    : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500/40'
                )}
              />
            </div>
            {errors.description && (
              <p className="mt-1.5 text-xs text-red-500">{errors.description}</p>
            )}
          </div>

          {/* ── Category & Date (side-by-side on wider screens) ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Category */}
            <div>
              <label
                htmlFor="expense-category"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Category
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  id="expense-category"
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-[#1E1E2E]
                             border border-slate-200 dark:border-slate-700 rounded-xl
                             text-sm text-slate-900 dark:text-white
                             focus:outline-none focus:ring-2 focus:ring-emerald-500/40
                             appearance-none transition-colors"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date */}
            <div>
              <label
                htmlFor="expense-date"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="expense-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className={clsx(
                    'w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-[#1E1E2E] border rounded-xl',
                    'text-sm text-slate-900 dark:text-white',
                    'focus:outline-none focus:ring-2 transition-colors',
                    '[&::-webkit-calendar-picker-indicator]:dark:invert',
                    errors.date
                      ? 'border-red-400 focus:ring-red-400/40'
                      : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500/40'
                  )}
                />
              </div>
              {errors.date && (
                <p className="mt-1.5 text-xs text-red-500">{errors.date}</p>
              )}
            </div>
          </div>

          {/* ── Action Buttons ── */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 px-4 py-2.5 border border-slate-200 dark:border-slate-700
                         rounded-xl font-medium text-slate-700 dark:text-slate-300
                         hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitted}
              className={clsx(
                'flex-1 px-4 py-2.5 rounded-xl font-medium text-white transition-colors shadow-lg',
                submitted
                  ? 'bg-emerald-400 cursor-not-allowed shadow-emerald-400/20'
                  : 'bg-[var(--color-emerald-accent)] hover:bg-[#00c271] shadow-emerald-500/30'
              )}
            >
              {submitted ? 'Saving…' : 'Save Expense'}
            </button>
          </div>

        </form>
      </div>

      {/* ── Helper tip at the bottom ── */}
      <p className="text-xs text-center text-slate-400 dark:text-slate-500">
        All expenses are saved locally in the app state.
      </p>
    </div>
  );
}
