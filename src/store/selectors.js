import { createSelector } from "@reduxjs/toolkit";
import { parseISO, isWithinInterval, format } from "date-fns";

/* ── base selectors ─────────────────────────────── */
export const selectAllTransactions = (state) => state.transactions.items;
export const selectFilters = (state) => state.filters;
export const selectRole = (state) => state.role.role;
export const selectTheme = (state) => state.theme.mode;

/* ── filtered + sorted transactions ─────────────── */
export const selectFilteredTransactions = createSelector(
  [selectAllTransactions, selectFilters],
  (items, filters) => {
    let result = [...items];

    // search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((t) => t.description.toLowerCase().includes(q));
    }

    // type filter
    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    // category filter
    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }

    // date range
    if (filters.dateRange.start && filters.dateRange.end) {
      const start = parseISO(filters.dateRange.start);
      const end = parseISO(filters.dateRange.end);
      result = result.filter((t) =>
        isWithinInterval(parseISO(t.date), { start, end }),
      );
    }

    // sort
    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === "date") {
        cmp = new Date(a.date) - new Date(b.date);
      } else {
        cmp = a.amount - b.amount;
      }
      return filters.sortOrder === "asc" ? cmp : -cmp;
    });

    return result;
  },
);

/* ── active filter count ────────────────────────── */
export const selectActiveFilterCount = createSelector(
  [selectFilters],
  (filters) => {
    let count = 0;
    if (filters.search) count++;
    if (filters.type !== "all") count++;
    if (filters.category !== "all") count++;
    if (filters.sortBy !== "date") count++;
    if (filters.sortOrder !== "desc") count++;
    if (filters.dateRange.start || filters.dateRange.end) count++;
    // check the filters object to see how many are active (not default)
    console.log("Active filter count:", count);
    return count;
  },
);

/* ── totals ─────────────────────────────────────── */
export const selectTotalIncome = createSelector(
  [selectAllTransactions],
  (items) =>
    items.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0),
);

export const selectTotalExpenses = createSelector(
  [selectAllTransactions],
  (items) =>
    items.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),
);

export const selectTotalBalance = createSelector(
  [selectTotalIncome, selectTotalExpenses],
  (income, expenses) => income - expenses,
);

/* ── monthly data ───────────────────────────────── */
export const selectMonthlyData = createSelector(
  [selectAllTransactions],
  (items) => {
    const map = {};
    items.forEach((t) => {
      const monthKey = format(parseISO(t.date), "yyyy-MM");
      if (!map[monthKey]) {
        map[monthKey] = { month: monthKey, income: 0, expenses: 0 };
      }
      if (t.type === "income") {
        map[monthKey].income += t.amount;
      } else {
        map[monthKey].expenses += t.amount;
      }
    });

    return Object.values(map)
      .sort((a, b) => a.month.localeCompare(b.month))
      .map((m) => ({
        ...m,
        net: m.income - m.expenses,
        label: format(parseISO(m.month + "-01"), "MMM"),
      }));
  },
);

/* ── spending by category ───────────────────────── */
export const selectSpendingByCategory = createSelector(
  [selectAllTransactions],
  (items) => {
    const map = {};
    items
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
      .sort((a, b) => b.value - a.value);
  },
);

/* ── sparkline data (last 6 months) ─────────────── */
export const selectIncomeSparkline = createSelector(
  [selectMonthlyData],
  (monthly) => monthly.map((m) => ({ value: m.income })),
);

export const selectExpenseSparkline = createSelector(
  [selectMonthlyData],
  (monthly) => monthly.map((m) => ({ value: m.expenses })),
);

export const selectBalanceSparkline = createSelector(
  [selectMonthlyData],
  (monthly) => monthly.map((m) => ({ value: m.net })),
);

/* ── month-over-month % change helpers ──────────── */
function pctChange(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

export const selectIncomeChange = createSelector(
  [selectMonthlyData],
  (monthly) => {
    if (monthly.length < 2) return 0;
    const cur = monthly[monthly.length - 1].income;
    const prev = monthly[monthly.length - 2].income;
    return Math.round(pctChange(cur, prev) * 10) / 10;
  },
);

export const selectExpenseChange = createSelector(
  [selectMonthlyData],
  (monthly) => {
    if (monthly.length < 2) return 0;
    const cur = monthly[monthly.length - 1].expenses;
    const prev = monthly[monthly.length - 2].expenses;
    return Math.round(pctChange(cur, prev) * 10) / 10;
  },
);

export const selectBalanceChange = createSelector(
  [selectMonthlyData],
  (monthly) => {
    if (monthly.length < 2) return 0;
    const cur = monthly[monthly.length - 1].net;
    const prev = monthly[monthly.length - 2].net;
    return Math.round(pctChange(cur, prev) * 10) / 10;
  },
);

/* ── insights ───────────────────────────────────── */
export const selectHighestSpendingCategory = createSelector(
  [selectSpendingByCategory, selectTotalExpenses],
  (cats, total) => {
    if (cats.length === 0) return null;
    const top = cats[0];
    return {
      category: top.name,
      amount: top.value,
      percentage: total > 0 ? Math.round((top.value / total) * 1000) / 10 : 0,
    };
  },
);

export const selectMonthlyComparison = createSelector(
  [selectMonthlyData],
  (monthly) => {
    if (monthly.length < 2) return null;
    const cur = monthly[monthly.length - 1];
    const prev = monthly[monthly.length - 2];
    return {
      current: cur,
      previous: prev,
      incomeChange: Math.round(pctChange(cur.income, prev.income) * 10) / 10,
      expenseChange:
        Math.round(pctChange(cur.expenses, prev.expenses) * 10) / 10,
      netChange: Math.round(pctChange(cur.net, prev.net) * 10) / 10,
    };
  },
);

export const selectAverageTransaction = createSelector(
  [selectAllTransactions],
  (items) => {
    const incomes = items.filter((t) => t.type === "income");
    const expenses = items.filter((t) => t.type === "expense");
    return {
      avgIncome:
        incomes.length > 0
          ? Math.round(
              (incomes.reduce((s, t) => s + t.amount, 0) / incomes.length) *
                100,
            ) / 100
          : 0,
      avgExpense:
        expenses.length > 0
          ? Math.round(
              (expenses.reduce((s, t) => s + t.amount, 0) / expenses.length) *
                100,
            ) / 100
          : 0,
    };
  },
);

export const selectBiggestExpense = createSelector(
  [selectAllTransactions],
  (items) => {
    const expenses = items.filter((t) => t.type === "expense");
    if (expenses.length === 0) return null;
    return expenses.reduce(
      (max, t) => (t.amount > max.amount ? t : max),
      expenses[0],
    );
  },
);

export const selectIncomeExpenseRatio = createSelector(
  [selectTotalIncome, selectTotalExpenses],
  (income, expenses) => {
    const total = income + expenses;
    if (total === 0) return { incomePct: 50, expensePct: 50 };
    return {
      incomePct: Math.round((income / total) * 1000) / 10,
      expensePct: Math.round((expenses / total) * 1000) / 10,
    };
  },
);

export const selectSpendingDaysCount = createSelector(
  [selectAllTransactions],
  (items) => {
    const lastMonth = items
      .filter((t) => t.type === "expense")
      .map((t) => t.date);
    const uniqueDays = new Set(lastMonth);
    return uniqueDays.size;
  },
);
