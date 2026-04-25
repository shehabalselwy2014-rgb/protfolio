import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Charts({ title, data }: { title: string; data: Array<{label: string; value: number}> }) {
  const labels = data.map(d => d.label || "غير محدد");
  const values = data.map(d => d.value);

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      <Bar
        data={{
          labels,
          datasets: [{ label: title, data: values, backgroundColor: '#1e3a8a' }]
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } }
        }}
      />
    </div>
  );
}
