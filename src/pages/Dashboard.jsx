import { useEffect, useState } from "react";
import { getItems } from "../services/api";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    lost: 0,
    found: 0,
    claimed: 0,
  });

  useEffect(() => {
    getItems().then((res) => {
      const items = res.data;

      const total = items.length;
      const lost = items.filter((i) => i.type === "LOST").length;
      const found = items.filter((i) => i.type === "FOUND").length;
      const claimed = items.filter((i) => i.status === "CLAIMED").length;

      setStats({ total, lost, found, claimed });
    });
  }, []);

  const data = {
    labels: ["Total", "Lost", "Found", "Claimed"],
    datasets: [
      {
        label: "Items",
        data: [stats.total, stats.lost, stats.found, stats.claimed],
        backgroundColor: ["blue", "red", "green", "orange"],
      },
    ],
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <Bar data={data} />

      <div style={{ marginTop: "20px" }}>
        <p>Total: {stats.total}</p>
        <p>Lost: {stats.lost}</p>
        <p>Found: {stats.found}</p>
        <p>Claimed: {stats.claimed}</p>
      </div>
    </div>
  );
}

export default Dashboard;