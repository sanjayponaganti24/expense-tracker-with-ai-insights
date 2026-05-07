import { useMemo, useState } from "react";
import { NavLink } from "react-router";
import { addExpense, addIncome } from "../api/endpoints";
import { useDashboardData } from "../hooks/useDashboardData";
import { useAuthStore } from "../store/authStore";
import BarChart from "./Bar";
import LinearGraph from "./LinearGraph";
import PieChart from "./PieChart";

const Icon = ({ children, className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const IconTrend = ({ className }) => (
  <Icon className={className}>
    <path d="M3 17l6-6 4 4 7-7" />
    <path d="M14 8h6v6" />
  </Icon>
);

const IconHome = ({ className }) => (
  <Icon className={className}>
    <path d="M3 10.5l9-7 9 7" />
    <path d="M5 9.5V20h14V9.5" />
  </Icon>
);

const IconSwap = ({ className }) => (
  <Icon className={className}>
    <path d="M7 7h10" />
    <path d="M14 4l3 3-3 3" />
    <path d="M17 17H7" />
    <path d="M10 20l-3-3 3-3" />
  </Icon>
);

const IconTag = ({ className }) => (
  <Icon className={className}>
    <path d="M20.5 13.5L13.5 20.5 3 10V3h7l10.5 10.5z" />
    <path d="M7 7h.01" />
  </Icon>
);

const IconWallet = ({ className }) => (
  <Icon className={className}>
    <path d="M3 7h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
    <path d="M3 7a2 2 0 0 1 2-2h14" />
    <path d="M17 13h.01" />
  </Icon>
);

const IconTarget = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3" />
    <path d="M22 12h-3" />
    <path d="M12 22v-3" />
    <path d="M2 12h3" />
  </Icon>
);

const IconBar = ({ className }) => (
  <Icon className={className}>
    <path d="M4 20V10" />
    <path d="M10 20V4" />
    <path d="M16 20v-8" />
    <path d="M22 20H2" />
  </Icon>
);

const IconSparkles = ({ className }) => (
  <Icon className={className}>
    <path d="M12 2l1.2 3.8L17 7l-3.8 1.2L12 12l-1.2-3.8L7 7l3.8-1.2L12 2z" />
    <path d="M19 12l.8 2.2L22 15l-2.2.8L19 18l-.8-2.2L16 15l2.2-.8L19 12z" />
  </Icon>
);

const IconSettings = ({ className }) => (
  <Icon className={className}>
    <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
    <path d="M19.4 15a7.9 7.9 0 0 0 .1-2l2-1.5-2-3.5-2.4 1a7.7 7.7 0 0 0-1.7-1L15 3h-6l-.4 3a7.7 7.7 0 0 0-1.7 1l-2.4-1-2 3.5 2 1.5a7.9 7.9 0 0 0 .1 2L2.5 16.5l2 3.5 2.4-1a7.7 7.7 0 0 0 1.7 1L9 21h6l.4-3a7.7 7.7 0 0 0 1.7-1l2.4 1 2-3.5L19.4 15z" />
  </Icon>
);

const IconCalendar = ({ className }) => (
  <Icon className={className}>
    <path d="M8 2v3" />
    <path d="M16 2v3" />
    <path d="M3 9h18" />
    <path d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
  </Icon>
);

const IconBell = ({ className }) => (
  <Icon className={className}>
    <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </Icon>
);

const IconChevronDown = ({ className }) => (
  <Icon className={className}>
    <path d="M6 9l6 6 6-6" />
  </Icon>
);

const IconMenu = ({ className }) => (
  <Icon className={className}>
    <path d="M4 6h16" />
    <path d="M4 12h16" />
    <path d="M4 18h16" />
  </Icon>
);

const IconX = ({ className }) => (
  <Icon className={className}>
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </Icon>
);

const IconArrowUp = ({ className }) => (
  <Icon className={className}>
    <path d="M12 19V5" />
    <path d="M5 12l7-7 7 7" />
  </Icon>
);

const IconArrowDown = ({ className }) => (
  <Icon className={className}>
    <path d="M12 5v14" />
    <path d="M19 12l-7 7-7-7" />
  </Icon>
);

const StatCard = ({ icon, iconBg, title, value, change, changeTone, direction }) => {
  const tone = changeTone === "danger" ? "text-red-600" : "text-emerald-600";
  const TrendIcon = direction === "down" ? IconArrowDown : IconArrowUp;

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-full ${iconBg}`}
      >
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm font-medium text-slate-600">{title}</div>
        <div className="mt-1 text-2xl font-semibold text-slate-900">{value}</div>
        <div className={`mt-2 flex items-center gap-1 text-sm ${tone}`}>
          <TrendIcon className="h-4 w-4" />
          <span className="font-medium">{change}</span>
          <span className="text-slate-600">vs last month</span>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label }) => (
  <button
    type="button"
    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
  >
    {icon}
    <span>{label}</span>
  </button>
);

const SidebarContent = ({ onNavigate }) => (
  <>
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
        <IconTrend className="h-6 w-6" />
      </div>
      <div>
        <div className="text-base font-semibold text-slate-900">Expense Tracker</div>
        <div className="text-sm text-slate-500">with AI Insights</div>
      </div>
    </div>

    <nav className="mt-8 space-y-1">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
            isActive
              ? "bg-emerald-50 text-emerald-700"
              : "text-slate-700 hover:bg-slate-50"
          }`
        }
        onClick={onNavigate}
      >
        <IconHome className="h-5 w-5" />
        <span>Dashboard</span>
      </NavLink>

      <SidebarItem icon={<IconSwap className="h-5 w-5" />} label="Transactions" />
      <SidebarItem icon={<IconTag className="h-5 w-5" />} label="Categories" />
      <SidebarItem icon={<IconWallet className="h-5 w-5" />} label="Budgets" />
      <SidebarItem icon={<IconTarget className="h-5 w-5" />} label="Goals" />
      <SidebarItem icon={<IconBar className="h-5 w-5" />} label="Reports" />
      <SidebarItem icon={<IconSparkles className="h-5 w-5" />} label="AI Insights" />
      <SidebarItem icon={<IconSettings className="h-5 w-5" />} label="Settings" />
    </nav>

    <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <IconSparkles className="h-5 w-5 text-blue-600" />
        AI Insight of the Day
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        You spent 28% more on Food this month compared to last month.
      </p>
      <button
        type="button"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
      >
        View Insight <span aria-hidden="true">{"\u2192"}</span>
      </button>
    </div>
  </>
);

const DashboardSidebar = () => (
  <aside className="hidden w-[280px] shrink-0 border-r border-slate-200 bg-white/70 p-6 backdrop-blur lg:block">
    <SidebarContent />
  </aside>
);

const monthLabel = (date) =>
  new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(date);

const monthKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

const lastNMonths = (count) => {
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

const sumByMonth = (months, docs, amountKey) => {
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

const formatCurrency = (value) =>
  `\u20B9 ${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const formatPercent = (value) =>
  `${Number.isFinite(value) ? value.toFixed(1) : "0.0"}%`;

const percentChange = (current, previous) => {
  if (!previous) return { value: 0, direction: "up" };
  const delta = ((current - previous) / previous) * 100;
  return { value: Math.abs(delta), direction: delta < 0 ? "down" : "up" };
};

const buildCategoryBreakdown = (expenses) => {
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

const getInitials = (user) => {
  const first = String(user?.firstName || "").trim();
  const last = String(user?.lastName || "").trim();
  const a = first ? first[0].toUpperCase() : "U";
  const b = last ? last[0].toUpperCase() : "";
  return `${a}${b}`;
};

const Modal = ({ open, title, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 sm:items-center">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="text-base font-semibold text-slate-900">{title}</div>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            onClick={onClose}
            aria-label="Close"
          >
            <IconX className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const user = useAuthStore((s) => s.user);
  const { loading, error, expenses, incomes, savings, refresh } = useDashboardData({
    pollMs: 10000,
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addIncomeOpen, setAddIncomeOpen] = useState(false);
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const months = useMemo(() => lastNMonths(6), []);
  const labels = useMemo(() => months.map(monthLabel), [months]);

  const incomeByMonth = useMemo(() => sumByMonth(months, incomes, "income"), [incomes, months]);
  const expenseByMonth = useMemo(
    () => sumByMonth(months, expenses, "expense"),
    [expenses, months],
  );
  const savingsByMonth = useMemo(
    () => incomeByMonth.map((v, idx) => v - (expenseByMonth[idx] ?? 0)),
    [expenseByMonth, incomeByMonth],
  );

  const latestIncome = incomeByMonth.at(-1) ?? 0;
  const latestExpense = expenseByMonth.at(-1) ?? 0;
  const latestSavings = savingsByMonth.at(-1) ?? 0;

  const prevIncome = incomeByMonth.at(-2) ?? 0;
  const prevExpense = expenseByMonth.at(-2) ?? 0;
  const prevSavings = savingsByMonth.at(-2) ?? 0;

  const savingsRate = savings.totalIncome ? (savings.totalSavings / savings.totalIncome) * 100 : 0;
  const prevSavingsRate = prevIncome ? (prevSavings / prevIncome) * 100 : 0;

  const incomeChange = percentChange(latestIncome, prevIncome);
  const expenseChange = percentChange(latestExpense, prevExpense);
  const balanceChange = percentChange(latestSavings, prevSavings);
  const rateChange = percentChange(savingsRate, prevSavingsRate);

  const categories = useMemo(() => buildCategoryBreakdown(expenses), [expenses]);
  const monthTitle = labels.at(-1) ?? monthLabel(new Date());

  const expenseLimit = Math.max(Math.ceil(Math.max(...expenseByMonth, 0) / 10000) * 10000, 10000);
  const expenseLimitSeries = labels.map(() => expenseLimit);
  const savingsTargetSeries = incomeByMonth.map((v) => Math.round((Number(v || 0) * 0.45) / 1000) * 1000);

  const lastTarget = savingsTargetSeries.at(-1) ?? 0;
  const overLimitAmount = Math.max(latestExpense - expenseLimit, 0);
  const overLimitPercent = expenseLimit ? Math.round((overLimitAmount / expenseLimit) * 100) : 0;
  const aboveTargetAmount = Math.max(latestSavings, 0);
  const aboveTargetPercent = lastTarget
    ? Number(((aboveTargetAmount / lastTarget) * 100).toFixed(1))
    : 0;

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "User";
  const initials = getInitials(user);

  const handleAddIncome = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const income = Number(formData.get("income") || 0);
    setSubmitting(true);
    try {
      await addIncome({ income });
      setAddIncomeOpen(false);
      await refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddExpense = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const expense = Number(formData.get("expense") || 0);
    const expenseCategory = String(formData.get("expenseCategory") || "").trim();
    setSubmitting(true);
    try {
      await addExpense({ expense, expenseCategory });
      setAddExpenseOpen(false);
      await refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <DashboardSidebar />

        <div className="fixed inset-0 z-50 lg:hidden" hidden={!sidebarOpen}>
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute left-0 top-0 h-full w-[280px] border-r border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-500">Menu</div>
              <button
                type="button"
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close menu"
              >
                <IconX className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4">
              <SidebarContent onNavigate={() => setSidebarOpen(false)} />
            </div>
          </aside>
        </div>

        <main className="flex-1 px-6 py-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-3 lg:hidden">
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open menu"
                >
                  <IconMenu className="h-5 w-5" />
                </button>
                <div className="text-sm font-semibold text-slate-600">Expense Tracker</div>
              </div>
              <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
              <p className="mt-1 text-lg text-slate-600">
                Welcome back, {user?.firstName ?? "there"}! {"\uD83D\uDC4B"}
              </p>
              {error ? <div className="mt-2 text-sm font-medium text-red-600">{error}</div> : null}
            </div>

            <div className="flex flex-wrap items-center justify-start gap-3 sm:justify-end">
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
              >
                <IconCalendar className="h-4 w-4 text-slate-600" />
                <span>{monthTitle}</span>
                <IconChevronDown className="h-4 w-4 text-slate-500" />
              </button>

              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
                onClick={() => setAddIncomeOpen(true)}
              >
                Add Income
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
                onClick={() => setAddExpenseOpen(true)}
              >
                Add Expense
              </button>

              <button
                type="button"
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm"
                aria-label="Notifications"
              >
                <IconBell className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-semibold text-white">
                  3
                </span>
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm font-semibold text-white">
                  {initials}
                </span>
                <span className="text-sm font-semibold text-slate-700">{fullName}</span>
                <IconChevronDown className="h-4 w-4 text-slate-500" />
              </button>
            </div>
          </div>

          <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Balance"
              value={formatCurrency(savings.totalSavings)}
              change={formatPercent(balanceChange.value)}
              changeTone="success"
              direction={balanceChange.direction}
              icon={<IconWallet className="h-6 w-6 text-emerald-600" />}
              iconBg="bg-emerald-50"
            />
            <StatCard
              title="Total Expenses"
              value={formatCurrency(savings.totalExpense)}
              change={formatPercent(expenseChange.value)}
              changeTone="danger"
              direction={expenseChange.direction}
              icon={<IconArrowUp className="h-6 w-6 rotate-180 text-red-600" />}
              iconBg="bg-red-50"
            />
            <StatCard
              title="Total Income"
              value={formatCurrency(savings.totalIncome)}
              change={formatPercent(incomeChange.value)}
              changeTone="success"
              direction={incomeChange.direction}
              icon={<IconArrowUp className="h-6 w-6 text-blue-600" />}
              iconBg="bg-blue-50"
            />
            <StatCard
              title="Savings Rate"
              value={formatPercent(savingsRate)}
              change={formatPercent(rateChange.value)}
              changeTone="success"
              direction={rateChange.direction}
              icon={<IconTarget className="h-6 w-6 text-amber-600" />}
              iconBg="bg-amber-50"
            />
          </section>

          <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <PieChart title={`Expenses by Category (${monthTitle})`} categories={categories} />
            <LinearGraph
              labels={labels}
              totalExpenseSeries={expenseByMonth}
              expenseLimitSeries={expenseLimitSeries}
              savingsTargetSeries={savingsTargetSeries}
              overLimitAmount={overLimitAmount}
              overLimitPercent={overLimitPercent}
              aboveTargetAmount={aboveTargetAmount}
              aboveTargetPercent={aboveTargetPercent}
            />
          </section>

          <section className="mt-6">
            <BarChart labels={labels} incomeSeries={incomeByMonth} expenseSeries={expenseByMonth} savingsSeries={savingsByMonth} />
          </section>

          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <IconSparkles className="h-6 w-6" />
                </div>
                <div className="text-sm text-slate-700">
                  <span className="font-semibold text-blue-700">AI Summary:</span>{" "}
                  You have exceeded your expense limit by {formatCurrency(overLimitAmount)} this month. Consider reducing Food &amp; Dining and Entertainment expenses.
                </div>
              </div>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm hover:bg-slate-50"
              >
                View All Insights <span aria-hidden="true">{"\u2192"}</span>
              </button>
            </div>
          </section>

          <Modal
            open={addIncomeOpen}
            title="Add Income"
            onClose={() => (submitting ? null : setAddIncomeOpen(false))}
          >
            <form className="space-y-4" onSubmit={handleAddIncome}>
              <div>
                <label htmlFor="income" className="block text-sm font-semibold text-slate-700">
                  Amount
                </label>
                <input
                  id="income"
                  name="income"
                  type="number"
                  min="0"
                  step="1"
                  required
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 150000"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save"}
              </button>
            </form>
          </Modal>

          <Modal
            open={addExpenseOpen}
            title="Add Expense"
            onClose={() => (submitting ? null : setAddExpenseOpen(false))}
          >
            <form className="space-y-4" onSubmit={handleAddExpense}>
              <div>
                <label htmlFor="expense" className="block text-sm font-semibold text-slate-700">
                  Amount
                </label>
                <input
                  id="expense"
                  name="expense"
                  type="number"
                  min="0"
                  step="1"
                  required
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 1000"
                />
              </div>
              <div>
                <label
                  htmlFor="expenseCategory"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Category
                </label>
                <input
                  id="expenseCategory"
                  name="expenseCategory"
                  type="text"
                  required
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. grocery"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-700 disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Save"}
              </button>
            </form>
          </Modal>

          {loading ? (
            <div className="mt-4 text-sm text-slate-500">Loading latest data...</div>
          ) : null}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

