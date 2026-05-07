import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";

const currency = (value) =>
  `\u20B9 ${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const defaultCategories = [
  { name: "Food & Dining", value: 10390, color: "#3b82f6" },
  { name: "Travel", value: 6490, color: "#22c55e" },
  { name: "Shopping", value: 4870, color: "#f59e0b" },
  { name: "Utilities", value: 3900, color: "#8b5cf6" },
  { name: "Entertainment", value: 3250, color: "#ef4444" },
  { name: "Others", value: 3580, color: "#94a3b8" },
];

const PieChart = ({ title = "Expenses by Category", categories = defaultCategories }) => {
  const safeCategories = Array.isArray(categories) ? categories : [];
  const totalExpense = safeCategories.reduce(
    (sum, item) => sum + (Number(item.value) || 0),
    0,
  );

  const centerTextPlugin = {
    id: "centerText",
    afterDraw(chart) {
      const { ctx } = chart;
      const meta = chart.getDatasetMeta(0);
      const firstArc = meta?.data?.[0];
      if (!firstArc) return;

      const x = firstArc.x;
      const y = firstArc.y;

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillStyle = "#0f172a";
      ctx.font =
        "700 20px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial";
      ctx.fillText(currency(totalExpense), x, y - 6);

      ctx.fillStyle = "#64748b";
      ctx.font =
        "500 12px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial";
      ctx.fillText("Total", x, y + 18);

      ctx.restore();
    },
  };

  const percentLabelsPlugin = {
    id: "percentLabels",
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      const dataset = chart.data.datasets[0];
      const meta = chart.getDatasetMeta(0);

      const total = dataset.data.reduce((sum, v) => sum + v, 0);
      if (!total) return;

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#ffffff";
      ctx.font =
        "600 12px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial";

      meta.data.forEach((arc, index) => {
        const value = dataset.data[index];
        const percent = Math.round((value / total) * 100);

        const angle = (arc.startAngle + arc.endAngle) / 2;
        const radius = (arc.innerRadius + arc.outerRadius) / 2;
        const x = arc.x + Math.cos(angle) * radius;
        const y = arc.y + Math.sin(angle) * radius;

        ctx.fillText(`${percent}%`, x, y);
      });

      ctx.restore();
    },
  };

  const legendItems = safeCategories.map((item) => ({
    ...item,
    percent: totalExpense
      ? Math.round((Number(item.value || 0) / totalExpense) * 100)
      : 0,
  }));

  const data = {
    labels: safeCategories.map((c) => c.name),
    datasets: [
      {
        data: safeCategories.map((c) => c.value),
        backgroundColor: safeCategories.map((c) => c.color),
        borderColor: "#ffffff",
        borderWidth: 2,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "62%",
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const label = ctx.label ?? "";
            const value = ctx.parsed ?? 0;
            const percent = totalExpense ? Math.round((value / totalExpense) * 100) : 0;
            return `${label}: ${currency(value)} (${percent}%)`;
          },
        },
      },
    },
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-[280px_1fr] md:items-center">
        <div className="h-[260px] w-full">
          <Doughnut
            data={data}
            options={options}
            plugins={[centerTextPlugin, percentLabelsPlugin]}
          />
        </div>

        <ul className="space-y-3 text-sm">
          {legendItems.map((item) => (
            <li key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-700">{item.name}</span>
              </div>
              <div className="text-slate-700">
                <span className="font-medium">{currency(item.value)}</span>{" "}
                <span className="text-slate-500">({item.percent}%)</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          View full report <span aria-hidden="true">{"\u2192"}</span>
        </button>
      </div>
    </section>
  );
};

export default PieChart;

