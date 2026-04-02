import { useSelector } from 'react-redux';
import {
  Trophy,
  ArrowRightLeft,
  Calculator,
  AlertOctagon,
  PieChart,
  Flame,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { clsx } from 'clsx';
import { format, parseISO } from 'date-fns';
import {
  selectHighestSpendingCategory,
  selectMonthlyComparison,
  selectAverageTransaction,
  selectBiggestExpense,
  selectIncomeExpenseRatio,
  selectSpendingDaysCount,
  selectRole,
} from '../store/selectors';
import { formatCurrency } from '../utils/formatters';
import PropTypes from 'prop-types';

function InsightCard({ title, icon: Icon, children, accentColor }) {
  // eslint-disable-next-line no-unused-vars
  const _ = Icon; // to suppress unused var warning
  return (
    <div className="card-glow bg-white dark:bg-[var(--color-card-dark)] border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] p-6 shadow-sm rounded-2xl flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center bg-opacity-10 dark:bg-opacity-20"
          style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
        >
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-heading font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>
      </div>
      <div className="flex-1 flex flex-col justify-center">{children}</div>
    </div>
  );
}
InsightCard.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.elementType.isRequired,
  children: PropTypes.node.isRequired,
  accentColor: PropTypes.string,
};

export function Insights() {
  const highestCategory = useSelector(selectHighestSpendingCategory);
  const monthlyComparison = useSelector(selectMonthlyComparison);
  const averageTransaction = useSelector(selectAverageTransaction);
  const biggestExpense = useSelector(selectBiggestExpense);
  const ratio = useSelector(selectIncomeExpenseRatio);
  const streak = useSelector(selectSpendingDaysCount);
  const role = useSelector(selectRole);

  const getMonthName = (monthKey) => {
    if (!monthKey) return '';
    return format(parseISO(monthKey + '-01'), 'MMMM yyyy');
  };

  return (
    <div className="space-y-6 stagger-fade-in pb-20 md:pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-slate-900 dark:text-white mb-1">
            Financial Insights
          </h1>
          <p className="text-slate-500 dark:text-[var(--color-text-secondary-dark)] text-sm">
            Discover patterns and trends in your spending behavior.
          </p>
        </div>
        {role === 'viewer' && (
          <div className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-full inline-block">
            Viewing as Read-only Mode
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Highest Spending Category */}
        <InsightCard
          title="Top Expense Category"
          icon={Trophy}
          accentColor="#FF4757"
        >
          {highestCategory ? (
            <div>
              <div className="text-3xl font-heading font-bold text-slate-900 dark:text-white mb-2">
                {highestCategory.category}
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                You've spent{' '}
                <span className="font-medium text-slate-900 dark:text-white tabular-nums">
                  {formatCurrency(highestCategory.amount)}
                </span>{' '}
                in this category, making up{' '}
                <span className="font-medium text-slate-900 dark:text-white tabular-nums">
                  {highestCategory.percentage}%
                </span>{' '}
                of all expenses.
              </p>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-[var(--color-crimson)] h-full rounded-full transition-all duration-1000"
                  style={{ width: `${highestCategory.percentage}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="text-slate-500 text-sm py-4">
              Insufficient data to determine top category.
            </div>
          )}
        </InsightCard>

        {/* 2. Monthly Comparison */}
        <InsightCard
          title="Month-over-Month"
          icon={ArrowRightLeft}
          accentColor="#00D97E"
        >
          {monthlyComparison ? (
            <div className="text-sm">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2 px-1">
                <span>Metric</span>
                <span className="text-right">Change</span>
              </div>
              <div className="space-y-3">
                <div className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl flex items-center justify-between">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Net Balance
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold tabular-nums dark:text-white">
                      {formatCurrency(monthlyComparison.current.net)}
                    </span>
                    <span
                      className={clsx(
                        'flex items-center text-xs font-semibold w-16 justify-end',
                        monthlyComparison.netChange >= 0
                          ? 'text-[var(--color-emerald-accent)]'
                          : 'text-[var(--color-crimson)]'
                      )}
                    >
                      {monthlyComparison.netChange >= 0 ? '+' : ''}
                      {monthlyComparison.netChange}%
                    </span>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl flex items-center justify-between">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Income
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold tabular-nums dark:text-white">
                      {formatCurrency(monthlyComparison.current.income)}
                    </span>
                    <span
                      className={clsx(
                        'flex items-center text-xs font-semibold w-16 justify-end',
                        monthlyComparison.incomeChange >= 0
                          ? 'text-[var(--color-emerald-accent)]'
                          : 'text-[var(--color-crimson)]'
                      )}
                    >
                      {monthlyComparison.incomeChange >= 0 ? '+' : ''}
                      {monthlyComparison.incomeChange}%
                    </span>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl flex items-center justify-between">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Expenses
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold tabular-nums dark:text-white">
                      {formatCurrency(monthlyComparison.current.expenses)}
                    </span>
                    <span
                      className={clsx(
                        'flex items-center text-xs font-semibold w-16 justify-end',
                        monthlyComparison.expenseChange < 0
                          ? 'text-[var(--color-emerald-accent)]' /* less expense is green */
                          : 'text-[var(--color-crimson)]'
                      )}
                    >
                      {monthlyComparison.expenseChange > 0 ? '+' : ''}
                      {monthlyComparison.expenseChange}%
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-500 mt-3 text-center">
                Comparing {getMonthName(monthlyComparison.current.month)} to{' '}
                {getMonthName(monthlyComparison.previous.month)}.
              </p>
            </div>
          ) : (
            <div className="text-slate-500 text-sm py-4">
              Need at least 2 months of data to compare.
            </div>
          )}
        </InsightCard>

        {/* 3. Average Transaction */}
        <InsightCard
          title="Average Transaction"
          icon={Calculator}
          accentColor="#818CF8" // Indigo
        >
          <div className="flex gap-4 h-full items-center">
            <div className="flex-1 bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-500/20 text-center">
              <div className="w-8 h-8 rounded-full bg-emerald-200 dark:bg-emerald-500/30 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center mb-2">
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-500 mb-1">
                Income
              </p>
              <p className="text-xl font-heading font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {formatCurrency(averageTransaction.avgIncome)}
              </p>
            </div>
            <div className="flex-1 bg-red-50 dark:bg-red-500/10 p-4 rounded-xl border border-red-100 dark:border-red-500/20 text-center">
              <div className="w-8 h-8 rounded-full bg-red-200 dark:bg-red-500/30 text-red-600 dark:text-red-400 mx-auto flex items-center justify-center mb-2">
                <ArrowDownRight className="w-4 h-4" />
              </div>
              <p className="text-xs font-medium text-red-700 dark:text-red-500 mb-1">
                Expense
              </p>
              <p className="text-xl font-heading font-bold text-red-600 dark:text-red-400 tabular-nums">
                {formatCurrency(averageTransaction.avgExpense)}
              </p>
            </div>
          </div>
        </InsightCard>

        {/* 4. Biggest Single Expense */}
        <InsightCard
          title="Largest Single Expense"
          icon={AlertOctagon}
          accentColor="#F59E0B" // Amber
        >
          {biggestExpense ? (
            <div className="flex flex-col justify-center h-full">
              <div className="text-3xl font-heading font-bold text-[var(--color-crimson)] tabular-nums mb-3">
                {formatCurrency(biggestExpense.amount)}
              </div>
              <div className="bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-slate-800 rounded-xl p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {biggestExpense.description}
                  </span>
                  <span className="text-xs font-medium px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded-md text-slate-600 dark:text-slate-400">
                    {biggestExpense.category}
                  </span>
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1.5">
                  <AlertOctagon className="w-3.5 h-3.5" />
                  Recorded on {format(parseISO(biggestExpense.date), 'MMMM dd, yyyy')}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-slate-500 text-sm py-4">
              No expenses recorded yet.
            </div>
          )}
        </InsightCard>

        {/* 5. Income vs Expense Ratio */}
        <InsightCard
          title="Cash Flow Ratio"
          icon={PieChart}
          accentColor="#3B82F6" // Blue
        >
          <div className="flex flex-col justify-center h-full">
            <div className="flex items-center justify-between mb-3 text-sm font-medium">
              <span className="text-[var(--color-emerald-accent)]">
                Incoming ({ratio.incomePct}%)
              </span>
              <span className="text-[var(--color-crimson)]">
                Outgoing ({ratio.expensePct}%)
              </span>
            </div>
            {/* Stacked Bar */}
            <div className="h-6 w-full rounded-full overflow-hidden flex shadow-inner">
              <div
                className="bg-[var(--color-emerald-accent)] h-full transition-all duration-1000 ease-out"
                style={{ width: `${ratio.incomePct}%` }}
              />
              <div
                className="bg-[var(--color-crimson)] h-full transition-all duration-1000 ease-out"
                style={{ width: `${ratio.expensePct}%` }}
              />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-5 text-center">
              {ratio.incomePct > ratio.expensePct
                ? 'Great! Your income exceeds your expenses.'
                : 'Warning! Your expenses exceed your income.'}
            </p>
          </div>
        </InsightCard>

        {/* 6. Spending Streak */}
        <InsightCard
          title="Active Days"
          icon={Flame}
          accentColor="#F97316" // Orange
        >
          <div className="flex items-center gap-6 h-full">
            <div className="w-20 h-20 rounded-full flex items-center justify-center border-4 border-orange-100 dark:border-orange-500/20 bg-orange-50 dark:bg-orange-500/10">
              <Flame className="w-8 h-8 text-orange-500" />
            </div>
            <div className="flex-1">
              <div className="text-3xl font-heading font-bold text-slate-900 dark:text-white mb-1 tabular-nums">
                {streak} Days
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                You've recorded expenses on {streak} unique days across your
                transaction history.
              </p>
            </div>
          </div>
        </InsightCard>
      </div>
    </div>
  );
}
