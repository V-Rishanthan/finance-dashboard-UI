import { useSelector } from 'react-redux';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { clsx } from 'clsx';
import { useCountUp } from '../hooks/useCountUp';
import { formatCurrency } from '../utils/formatters';
import { CATEGORY_COLORS } from '../utils/constants';
import {
  selectTotalBalance,
  selectTotalIncome,
  selectTotalExpenses,
  selectBalanceChange,
  selectIncomeChange,
  selectExpenseChange,
  selectMonthlyData,
  selectIncomeSparkline,
  selectExpenseSparkline,
  selectBalanceSparkline,
  selectSpendingByCategory,
} from '../store/selectors';
import PropTypes from 'prop-types';

function SummaryCard({ title, amount, change, isIncome, isExpense }) {
  const isPositiveChange = change >= 0;
  const displayNumber = useCountUp(amount);

  return (
    <div className="card-glow bg-white dark:bg-[var(--color-card-dark)] border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] p-6 shadow-sm overflow-hidden flex flex-col justify-between min-h-[160px]">
      <div className="flex justify-between items-start z-10 relative">
        <div>
          <h3 className="text-sm font-medium text-slate-500 dark:text-[var(--color-text-secondary-dark)] mb-2">
            {title}
          </h3>
          <div
            className={clsx(
              'text-3xl font-heading font-bold tracking-tight tabular-nums',
              isIncome && 'text-[var(--color-emerald-accent)]',
              isExpense && 'text-[var(--color-crimson)]',
              !isIncome && !isExpense && amount >= 0 && 'text-[var(--color-emerald-accent)]',
              !isIncome && !isExpense && amount < 0 && 'text-[var(--color-crimson)]'
            )}
          >
            {formatCurrency(displayNumber)}
          </div>
        </div>

        <div
          className={clsx(
            'flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
            isPositiveChange && !isExpense
              ? 'bg-emerald-50 dark:bg-emerald-500/10 text-[var(--color-emerald-accent)]'
              : 'bg-red-50 dark:bg-red-500/10 text-[var(--color-crimson)]'
          )}
        >
          {isPositiveChange ? (
            <ArrowUpRight className="w-3.5 h-3.5" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5" />
          )}
          {/* {Math.abs(change)}% */}
        </div>
      </div>

    </div>
  );
}

SummaryCard.propTypes = {
  title: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  change: PropTypes.number.isRequired,
  isIncome: PropTypes.bool,
  isExpense: PropTypes.bool,
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-xl">
        <p className="font-medium text-slate-900 dark:text-white mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p
            key={index}
            className="text-sm font-medium tabular-nums flex items-center justify-between gap-4"
            style={{ color: entry.color }}
          >
            <span>{entry.name}:</span>
            <span>{formatCurrency(entry.value)}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-[#1E1E2E] border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-xl">
        <p className="font-medium text-slate-900 dark:text-white mb-1">
          {payload[0].name}
        </p>
        <p
          className="text-sm font-medium tabular-nums"
          style={{ color: payload[0].payload.fill }}
        >
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export function Dashboard() {
  const balance = useSelector(selectTotalBalance);
  const income = useSelector(selectTotalIncome);
  const expenses = useSelector(selectTotalExpenses);

  const balanceChange = useSelector(selectBalanceChange);
  const incomeChange = useSelector(selectIncomeChange);
  const expenseChange = useSelector(selectExpenseChange);

  const monthlyData = useSelector(selectMonthlyData);
  // const sparklineBalance = useSelector(selectBalanceSparkline);
  // const sparklineIncome = useSelector(selectIncomeSparkline);
  // const sparklineExpense = useSelector(selectExpenseSparkline);

  const spendingByCategory = useSelector(selectSpendingByCategory);

  const theme = useSelector((state) => state.theme.mode);
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#2a2a3a' : '#e2e8f0';
  const textColor = isDark ? '#94A3B8' : '#64748B';

  return (
    <div className="space-y-6 stagger-fade-in pb-20 md:pb-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-slate-900 dark:text-white mb-1">
            Overview
          </h1>
          <p className="text-slate-500 dark:text-[var(--color-text-secondary-dark)] text-sm">
            Here's what's happening with your finances today.
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Balance"
          amount={balance}
          change={balanceChange}
        />
        <SummaryCard
          title="Total Income"
          amount={income}
          change={incomeChange}
          isIncome={true}
        />
        <SummaryCard
          title="Total Expenses"
          amount={expenses}
          change={expenseChange}
          isExpense={true}
        />
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Trend Chart */}
        <div className="card-glow lg:col-span-2 bg-white dark:bg-[var(--color-card-dark)] border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] p-6 shadow-sm rounded-2xl relative">
          <div className="relative z-10 flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[var(--color-indigo-accent)]" />
              <h2 className="text-lg font-heading font-semibold dark:text-white">
                6-Month Overview
              </h2>
            </div>
          </div>
          <div className="h-[300px] relative z-10">
            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlyData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D97E" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00D97E" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4757" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FF4757" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={gridColor}
                  />
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: textColor, fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: textColor, fontSize: 12 }}
                    tickFormatter={(value) => `$${value}`}
                    width={60}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="income"
                    name="Income"
                    stroke="#00D97E"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorIncome)"
                    animationDuration={1500}
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    name="Expenses"
                    stroke="#FF4757"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorExpense)"
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Spending Breakdown Chart */}
        <div className="card-glow bg-white dark:bg-[var(--color-card-dark)] border border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] p-6 shadow-sm rounded-2xl relative flex flex-col">
          <div className="relative z-10 flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-semibold dark:text-white">
              Spending Breakdown
            </h2>
          </div>
          <div className="flex-1 min-h-[240px] relative z-10 flex flex-col items-center justify-center">
            {spendingByCategory.length > 0 ? (
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={spendingByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    animationDuration={1500}
                  >
                    {spendingByCategory.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={CATEGORY_COLORS[entry.name] || '#94A3B8'}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                  <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="font-heading font-bold text-lg fill-slate-900 dark:fill-white"
                  >
                    {formatCurrency(expenses)}
                  </text>
                  <text
                    x="50%"
                    y="60%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs fill-slate-500 dark:fill-slate-400"
                  >
                    Expenses
                  </text>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
                No expenses recorded
              </div>
            )}

            <div className="mt-4 w-full space-y-2 max-h-[140px] overflow-y-auto pr-2 custom-scrollbar">
              {spendingByCategory.map((category) => (
                <div key={category.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: CATEGORY_COLORS[category.name] }}
                    />
                    <span className="text-slate-700 dark:text-slate-300">
                      {category.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium tabular-nums dark:text-white">
                      {formatCurrency(category.value)}
                    </span>
                    <span className="text-xs w-8 text-right text-slate-500">
                      {Math.round((category.value / expenses) * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
