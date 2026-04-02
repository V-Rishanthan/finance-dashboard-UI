import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { X, CalendarIcon, DollarSign, PenTool } from 'lucide-react';
import { clsx } from 'clsx';
import {
  addTransaction,
  updateTransaction,
} from '../store/slices/transactionsSlice';
import { CATEGORIES } from '../utils/constants';
import { generateId } from '../utils/formatters';
import { toast } from 'react-toastify';
import PropTypes from 'prop-types';

export function TransactionModal({ isOpen, onClose, transaction }) {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (transaction) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData({
          description: transaction.description,
          amount: transaction.amount.toString(),
          type: transaction.type,
          category: transaction.category,
          date: transaction.date,
        });
      } else {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData({
          description: '',
          amount: '',
          type: 'expense',
          category: 'Food',
          date: new Date().toISOString().split('T')[0],
        });
      }
      setErrors({});
    }
  }, [isOpen, transaction]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.amount || isNaN(formData.amount) || Number(formData.amount) <= 0) {
      newErrors.amount = 'Valid positive amount is required';
    }
    if (!formData.date) newErrors.date = 'Date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      id: transaction ? transaction.id : generateId(),
      description: formData.description.trim(),
      amount: Number(formData.amount),
      type: formData.type,
      category: formData.type === 'income' && formData.category !== 'Salary' && formData.category !== 'Other' 
          ? 'Other'
          : formData.category, // fallback for income categories
      date: formData.date,
    };

    if (transaction) {
      dispatch(updateTransaction(payload));
      toast.success('Transaction updated successfully');
    } else {
      dispatch(addTransaction(payload));
      toast.success('Transaction added successfully');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm modal-overlay" onClick={onClose} />
      
      <div className="relative bg-white dark:bg-[#13131A] border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden modal-content">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] bg-slate-50/50 dark:bg-white/5">
          <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white">
            {transaction ? 'Edit Transaction' : 'New Transaction'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg transition-colors bg-white dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 hover:shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Type Toggle */}
          <div className="flex bg-slate-100 dark:bg-[#1E1E2E] p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'expense' })}
              className={clsx(
                'flex-1 py-2 text-sm font-medium rounded-lg transition-all',
                formData.type === 'expense'
                  ? 'bg-white dark:bg-[#2A2A3C] text-[var(--color-crimson)] shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              )}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'income', category: 'Salary' })}
              className={clsx(
                'flex-1 py-2 text-sm font-medium rounded-lg transition-all',
                formData.type === 'income'
                  ? 'bg-white dark:bg-[#2A2A3C] text-[var(--color-emerald-accent)] shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              )}
            >
              Income
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Amount
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className={clsx(
                  'w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#1E1E2E] border rounded-xl text-lg font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2',
                  errors.amount 
                    ? 'border-red-500 focus:ring-red-500/50' 
                    : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500/50'
                )}
              />
            </div>
            {errors.amount && <p className="text-red-500 text-xs mt-1 absolute">{errors.amount}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Description
            </label>
            <div className="relative">
              <PenTool className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="e.g. Weekly Groceries"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={clsx(
                  'w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#1E1E2E] border rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2',
                  errors.description 
                    ? 'border-red-500 focus:ring-red-500/50' 
                    : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500/50'
                )}
              />
            </div>
            {errors.description && <p className="text-red-500 text-xs mt-1 absolute">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                {formData.type === 'income' ? (
                  <>
                    <option value="Salary">Salary</option>
                    <option value="Other">Other</option>
                  </>
                ) : (
                  CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))
                )}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className={clsx(
                    'w-full px-3 py-2.5 bg-slate-50 dark:bg-[#1E1E2E] border rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 [&::-webkit-calendar-picker-indicator]:dark:invert',
                    errors.date 
                      ? 'border-red-500 focus:ring-red-500/50' 
                      : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500/50'
                  )}
                />
              </div>
              {errors.date && <p className="text-red-500 text-xs mt-1 absolute">{errors.date}</p>}
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-[var(--color-emerald-accent)] text-white rounded-xl font-medium hover:bg-[#00c271] transition-colors shadow-lg shadow-emerald-500/30"
            >
              {transaction ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

TransactionModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  transaction: PropTypes.object,
};
