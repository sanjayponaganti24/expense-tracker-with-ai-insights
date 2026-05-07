import { useMemo, useState } from "react";
import { NavLink, Outlet } from "react-router";
import { addExpense, addIncome } from "../../api/endpoints";
import { useDashboardData } from "../../hooks/useDashboardData";
import { useAuthStore } from "../../store/authStore";
import { usePreferencesStore } from "../../store/preferencesStore";
import { lastNMonths, monthLabel } from "../../utils/finance";
import {
  IconBar,
  IconBell,
  IconCalendar,
  IconChevronDown,
  IconHome,
  IconMenu,
  IconSettings,
  IconSparkles,
  IconSwap,
  IconTag,
  IconTarget,
  IconTrend,
  IconWallet,
  IconX,
} from "./icons";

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

const NavItem = ({ to, icon, label, end, onNavigate }) => (
  <NavLink
    to={to}
    end={end}
    onClick={onNavigate}
    className={({ isActive }) =>
      `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
        isActive
          ? "bg-emerald-50 text-emerald-700"
          : "text-slate-700 hover:bg-slate-50"
      }`
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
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
      <NavItem
        to="/dashboard"
        end
        onNavigate={onNavigate}
        icon={<IconHome className="h-5 w-5" />}
        label="Dashboard"
      />
      <NavItem
        to="/dashboard/transactions"
        onNavigate={onNavigate}
        icon={<IconSwap className="h-5 w-5" />}
        label="Transactions"
      />
      <NavItem
        to="/dashboard/categories"
        onNavigate={onNavigate}
        icon={<IconTag className="h-5 w-5" />}
        label="Categories"
      />
      <NavItem
        to="/dashboard/budgets"
        onNavigate={onNavigate}
        icon={<IconWallet className="h-5 w-5" />}
        label="Budgets"
      />
      <NavItem
        to="/dashboard/goals"
        onNavigate={onNavigate}
        icon={<IconTarget className="h-5 w-5" />}
        label="Goals"
      />
      <NavItem
        to="/dashboard/reports"
        onNavigate={onNavigate}
        icon={<IconBar className="h-5 w-5" />}
        label="Reports"
      />
      <NavItem
        to="/dashboard/ai-insights"
        onNavigate={onNavigate}
        icon={<IconSparkles className="h-5 w-5" />}
        label="AI Insights"
      />
      <NavItem
        to="/dashboard/settings"
        onNavigate={onNavigate}
        icon={<IconSettings className="h-5 w-5" />}
        label="Settings"
      />
    </nav>

    <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <IconSparkles className="h-5 w-5 text-blue-600" />
        AI Insight of the Day
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        You spent 28% more on Food this month compared to last month.
      </p>
      <NavLink
        to="/dashboard/ai-insights"
        onClick={onNavigate}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
      >
        View Insight <span aria-hidden="true">{"\u2192"}</span>
      </NavLink>
    </div>
  </>
);

const getInitials = (user) => {
  const first = String(user?.firstName || "").trim();
  const last = String(user?.lastName || "").trim();
  const a = first ? first[0].toUpperCase() : "U";
  const b = last ? last[0].toUpperCase() : "";
  return `${a}${b}`;
};

const DashboardLayout = () => {
  const user = useAuthStore((s) => s.user);
  const expenseLimitPreference = usePreferencesStore((s) => s.expenseLimit);
  const savingsTargetRate = usePreferencesStore((s) => s.savingsTargetRate);

  const { loading, error, expenses, incomes, savings, refresh } = useDashboardData({
    pollMs: 10000,
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addIncomeOpen, setAddIncomeOpen] = useState(false);
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const months = useMemo(() => lastNMonths(6), []);
  const labels = useMemo(() => months.map(monthLabel), [months]);
  const monthTitle = labels.at(-1) ?? monthLabel(new Date());

  const initials = getInitials(user);
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "User";

  const expenseLimitAuto = Math.max(
    Math.ceil(
      (expenses.reduce((max, doc) => Math.max(max, Number(doc?.expense) || 0), 0) || 0) / 10000,
    ) * 10000,
    10000,
  );
  const expenseLimit =
    typeof expenseLimitPreference === "number" ? expenseLimitPreference : expenseLimitAuto;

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

  const outletContext = useMemo(
    () => ({
      user,
      loading,
      error,
      expenses,
      incomes,
      savings,
      refresh,
      months,
      labels,
      monthTitle,
      expenseLimit,
      savingsTargetRate,
      openAddIncome: () => setAddIncomeOpen(true),
      openAddExpense: () => setAddExpenseOpen(true),
    }),
    [
      error,
      expenseLimit,
      expenses,
      incomes,
      labels,
      loading,
      monthTitle,
      months,
      refresh,
      savings,
      savingsTargetRate,
      user,
    ],
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <aside className="hidden w-[280px] shrink-0 border-r border-slate-200 bg-white/70 p-6 backdrop-blur lg:block">
          <SidebarContent />
        </aside>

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
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
              >
                <IconMenu className="h-5 w-5" />
              </button>
              <div>
                <div className="text-2xl font-semibold text-slate-900">Dashboard</div>
                <div className="mt-1 text-sm text-slate-600">
                  Welcome back, {user?.firstName ?? "there"}! {"\uD83D\uDC4B"}
                </div>
                {error ? (
                  <div className="mt-2 text-sm font-medium text-red-600">{error}</div>
                ) : null}
              </div>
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

              <NavLink
                to="/dashboard/settings"
                className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm hover:bg-slate-50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm font-semibold text-white">
                  {initials}
                </span>
                <span className="text-sm font-semibold text-slate-700">{fullName}</span>
                <IconChevronDown className="h-4 w-4 text-slate-500" />
              </NavLink>
            </div>
          </div>

          <div className="mt-6">
            <Outlet context={outletContext} />
          </div>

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
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

