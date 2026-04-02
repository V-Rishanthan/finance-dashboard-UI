import PropTypes from 'prop-types';
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-react';
import { clsx } from 'clsx';

export function ToastContainer({ toasts, removeToast }) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} removeToast={removeToast} />
      ))}
    </div>
  );
}

ToastContainer.propTypes = {
  toasts: PropTypes.array.isRequired,
  removeToast: PropTypes.func.isRequired,
};

function ToastItem({ toast, removeToast }) {
  const isSuccess = toast.type === 'success';
  const isError = toast.type === 'error';

  return (
    <div
      className={clsx(
        'flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border min-w-[300px]',
        'bg-white dark:bg-[#13131A] text-slate-900 dark:text-slate-100',
        isSuccess ? 'border-emerald-500/30' : '',
        isError ? 'border-red-500/30' : '',
        toast.exiting ? 'toast-exit' : 'toast-enter'
      )}
    >
      {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
      {isError && <AlertCircle className="w-5 h-5 text-red-500" />}
      {!isSuccess && !isError && <Info className="w-5 h-5 text-indigo-500" />}
      <p className="flex-1 text-sm font-medium">{toast.message}</p>
      <button
        onClick={() => removeToast(toast.id)}
        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
      >
        <X className="w-4 h-4 text-slate-500" />
      </button>
    </div>
  );
}

ToastItem.propTypes = {
  toast: PropTypes.object.isRequired,
  removeToast: PropTypes.func.isRequired,
};
