export const monthLabel = (date) =>
  new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(date);

export const monthKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

export const lastNMonths = (count) => {
  const now = new Date();
  const base = new Date(now.getFullYear(), now.getMonth(), 1);
  const months = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(base);
    d.setMonth(base.getMonth() - i);
    months.push(d);
  }
  return months;
};

export const sumByMonth = (months, docs, amountKey) => {
  const sums = new Map();
  for (const doc of docs) {
    const date = new Date(doc?.createdAt ?? doc?.updatedAt ?? 0);
    if (Number.isNaN(date.getTime())) continue;
    const key = monthKey(date);
    const value = Number(doc?.[amountKey]) || 0;
    sums.set(key, (sums.get(key) ?? 0) + value);
  }
  return months.map((m) => sums.get(monthKey(m)) ?? 0);
};

export const formatCurrency = (value) =>
  `\u20B9 ${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

export const formatPercent = (value) =>
  `${Number.isFinite(value) ? value.toFixed(1) : "0.0"}%`;

export const percentChange = (current, previous) => {
  if (!previous) return { value: 0, direction: "up" };
  const delta = ((current - previous) / previous) * 100;
  return { value: Math.abs(delta), direction: delta < 0 ? "down" : "up" };
};

export const buildCategoryBreakdown = (expenses) => {
  const palette = ["#3b82f6", "#22c55e", "#f59e0b", "#8b5cf6", "#ef4444", "#94a3b8"];
  const sums = new Map();

  for (const doc of expenses) {
    const categoryRaw = doc?.expenseCategory ?? "Others";
    const category = String(categoryRaw).trim() || "Others";
    const value = Number(doc?.expense) || 0;
    sums.set(category, (sums.get(category) ?? 0) + value);
  }

  const sorted = [...sums.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const top = sorted.slice(0, 5);
  const rest = sorted.slice(5);
  const othersValue = rest.reduce((sum, item) => sum + item.value, 0);
  const categories = othersValue ? [...top, { name: "Others", value: othersValue }] : top;

  return categories.map((item, idx) => ({
    ...item,
    color: palette[idx % palette.length],
  }));
};

export const groupByCategory = (expenses) => {
  const sums = new Map();
  for (const doc of expenses) {
    const categoryRaw = doc?.expenseCategory ?? "Others";
    const category = String(categoryRaw).trim() || "Others";
    const value = Number(doc?.expense) || 0;
    const entry = sums.get(category) ?? { category, total: 0, count: 0 };
    entry.total += value;
    entry.count += 1;
    sums.set(category, entry);
  }
  return [...sums.values()].sort((a, b) => b.total - a.total);
};

