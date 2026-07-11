"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function MockChart({ labels, scores }: { labels: string[]; scores: number[] }) {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
      <Line
        data={{
          labels,
          datasets: [
            {
              label: "Score",
              data: scores,
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59,130,246,0.2)",
              tension: 0.35
            }
          ]
        }}
        options={{
          responsive: true,
          plugins: { legend: { labels: { color: "white" } } },
          scales: {
            x: { ticks: { color: "white" } },
            y: { ticks: { color: "white" } }
          }
        }}
      />
    </div>
  );
}
