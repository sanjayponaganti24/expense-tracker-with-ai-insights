import { Line } from "react-chartjs-2";
import "chart.js/auto";

const defaultLabels = ["Dec 2023", "Jan 2024", "Feb 2024", "Mar 2024", "Apr 2024", "May 2024"];

const formatK = (value) => `${Math.round(value / 1000)}K`;

const niceMax = (value) => {
  if (!value || value <= 0) return 10000;
  const rounded = Math.ceil(value / 10000) * 10000;
  return Math.max(rounded, 10000);
};

const pointValueLabelsPlugin = {
  id: "pointValueLabels",
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    ctx.save();
    ctx.font =
      "600 11px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";

    chart.data.datasets.forEach((dataset, datasetIndex) => {
      const meta = chart.getDatasetMeta(datasetIndex);
      meta.data.forEach((element, index) => {
        const value = dataset.data[index];
        if (typeof value !== "number") return;

        ctx.fillStyle =
          typeof dataset.borderColor === "string" ? dataset.borderColor : "#0f172a";
        ctx.fillText(formatK(value), element.x, element.y - 8);
      });
    });

    ctx.restore();
  },
};

const LinearGraph = ({
  labels = defaultLabels,
  totalExpenseSeries = [42000, 45000, 50000, 48000, 55000, 60000],
  expenseLimitSeries = [50000, 50000, 50000, 50000, 50000, 50000],
  savingsTargetSeries = [20000, 22000, 25000, 28000, 30000, 32000],
  overLimitAmount = 10000,
  overLimitPercent = 20,
  aboveTargetAmount = 28000,
  aboveTargetPercent = 87.5,
}) => {
  const maxValue = Math.max(
    ...totalExpenseSeries,
    ...expenseLimitSeries,
    ...savingsTargetSeries,
    0,
  );
  const maxY = niceMax(maxValue * 1.25);

  const data = {
    labels,
    datasets: [
      {
        label: "Total Expense",
        data: totalExpenseSeries,
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.08)",
        pointBackgroundColor: "#ef4444",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        borderWidth: 2,
        tension: 0.35,
      },
      {
        label: "Expense Limit",
        data: expenseLimitSeries,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.08)",
        pointBackgroundColor: "#2563eb",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        borderDash: [6, 6],
        borderWidth: 2,
        tension: 0,
      },
      {
        label: "Savings Target",
        data: savingsTargetSeries,
        borderColor: "#22c55e",
        backgroundColor: "rgba(34, 197, 94, 0.08)",
        pointBackgroundColor: "#22c55e",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        borderWidth: 2,
        tension: 0.35,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) =>
            `${ctx.dataset.label}: \u20B9 ${ctx.parsed.y.toLocaleString("en-IN")}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#64748b", font: { size: 11 } },
      },
      y: {
        beginAtZero: true,
        max: maxY,
        ticks: {
          stepSize: maxY / 5,
          color: "#64748b",
          callback: (value) => (value === 0 ? "0" : formatK(value)),
          font: { size: 11 },
        },
        grid: { color: "rgba(148, 163, 184, 0.35)" },
      },
    },
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Expense Limit vs Savings Target (Monthly Trend)
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-6 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-8 rounded bg-red-500" />
            <span>Total Expense</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-8 rounded bg-blue-600 [background-image:linear-gradient(to_right,#2563eb_0,#2563eb_55%,transparent_55%,transparent_75%,#2563eb_75%,#2563eb_100%)]" />
            <span>Expense Limit</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-8 rounded bg-green-500" />
            <span>Savings Target</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_220px]">
        <div className="h-[280px] w-full">
          <Line data={data} options={options} plugins={[pointValueLabelsPlugin]} />
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
            <div className="text-sm font-semibold text-red-600">Over Limit</div>
            <div className="mt-2 text-lg font-semibold text-slate-900">
              {"\u20B9"} {Number(overLimitAmount || 0).toLocaleString("en-IN")}
            </div>
            <div className="text-sm text-slate-600">({overLimitPercent}%)</div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="text-sm font-semibold text-emerald-600">Above Target</div>
            <div className="mt-2 text-lg font-semibold text-slate-900">
              {"\u20B9"} {Number(aboveTargetAmount || 0).toLocaleString("en-IN")}
            </div>
            <div className="text-sm text-slate-600">({aboveTargetPercent}%)</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LinearGraph;

