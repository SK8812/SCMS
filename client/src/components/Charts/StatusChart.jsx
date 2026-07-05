import "./StatusChart.css";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function StatusChart({ stats }) {

  // Show message if no complaints exist
  if (
    stats.totalComplaints === 0 &&
    stats.pending === 0 &&
    stats.assigned === 0 &&
    stats.resolved === 0
  ) {
    return (
      <div className="chart-container">
        <h3 className="chart-title">Complaint Status</h3>
        <div className="no-data">
          <h4>No Complaint Data Available</h4>
          <p>Submit a complaint to view statistics.</p>
        </div>
      </div>
    );
  }

  const data = {
    labels: ["Pending", "Assigned", "Resolved"],
    datasets: [
      {
        data: [
          stats.pending,
          stats.assigned,
          stats.resolved
        ],
        backgroundColor: [
          "#ff9800",
          "#2196f3",
          "#4caf50"
        ],
        borderColor: [
          "#ffffff",
          "#ffffff",
          "#ffffff"
        ],
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom"
      },

      title: {
        display: false
      }
    }
  };

  return (
    <div className="chart-container">

      <h3 className="chart-title">
        Complaint Status
      </h3>

      <div className="pie-chart">
        <Pie
          data={data}
          options={options}
        />
      </div>

    </div>
  );
}

export default StatusChart;