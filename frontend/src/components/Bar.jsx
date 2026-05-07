import { Bar } from "react-chartjs-2";
import "chart.js/auto";

const defaultLabels = ["Dec 2023", "Jan 2024", "Feb 2024", "Mar 2024", "Apr 2024", "May 2024"];

const formatK = (value) => `${Math.round(value / 1000)}K`;

const niceMax = (value) => {
  if (!value || value <= 0) return 10000;
  const rounded = Math.ceil(value / 10000) * 10000;
  return Math.max(rounded, 10000);
};

const barValueLabelsPlugin = {
  id: "barValueLabels",
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    ctx.save();
    ctx.font =
      "600 11px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";

    chart.data.datasets.forEach((dataset, datasetIndex) => {
      const meta = chart.getDatasetMeta(datasetIndex);
      meta.data.forEach((bar, index) => {
        const value = dataset.data[index];
        if (typeof value !== "number") return;

        const color =
          typeof dataset.backgroundColor === "string" ? dataset.backgroundColor : "#0f172a";
        ctx.fillStyle = color;
        ctx.fillText(formatK(value), bar.x, bar.y - 6);
      });
    });

    ctx.restore();
  },
};

const BarChart = ({
  labels = defaultLabels,
  incomeSeries = [60000, 62000, 63000, 64000, 66000, 66000],
  expenseSeries = [42000, 45000, 50000, 48000, 55000, 60000],
  savingsSeries = [18000, 17000, 13000, 16000, 11000, 6000],
}) => {
  const maxValue = Math.max(
    ...incomeSeries,
    ...expenseSeries,
    ...savingsSeries,
    0,
  );

  const barData = {
    labels,
    datasets: [
      {
        label: "Income",
        data: incomeSeries,
        backgroundColor: "#22c55e",
        borderRadius: 8,
        barPercentage: 0.75,
        categoryPercentage: 0.6,
      },
      {
        label: "Expenses",
        data: expenseSeries,
        backgroundColor: "#ef4444",
        borderRadius: 8,
        barPercentage: 0.75,
        categoryPercentage: 0.6,
      },
      {
        label: "Savings",
        data: savingsSeries,
        backgroundColor: "#3b82f6",
        borderRadius: 8,
        barPercentage: 0.75,
        categoryPercentage: 0.6,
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
        max: niceMax(maxValue * 1.25),
        ticks: {
          stepSize: niceMax(maxValue * 1.25) / 5,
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
      <header className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Income, Expenses &amp; Savings (Monthly)
        </h2>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded bg-green-500" />
            <span>Income</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded bg-red-500" />
            <span>Expenses</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded bg-blue-500" />
            <span>Savings</span>
          </div>
        </div>
      </header>

      <div className="h-[320px] w-full">
        <Bar data={barData} options={options} plugins={[barValueLabelsPlugin]} />
      </div>
    </section>
  );
};

export default BarChart;

