import { format, parseISO } from "date-fns";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

export function formatDate(dateStr) {
  return format(parseISO(dateStr), "MMM dd, yyyy");
}

export function formatMonth(dateStr) {
  return format(parseISO(dateStr), "MMM yyyy");
}

export function formatShortMonth(dateStr) {
  return format(parseISO(dateStr), "MMM");
}

export function generateId() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}
