import { fuelDistributionToday, iconMap, iconBgColors } from "@dummy/dashboardData";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { dummyStations } from "@dummy/stationData";
import "./dashboardPage.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function DashboardPage() {
  const activeCount = dummyStations.filter(s => s.status === "Active").length;
  const inactiveCount = dummyStations.filter(s => s.status === "Inactive").length;

  const tankStorageStatus = [
    { type: "Petrol", current: 0, total: 0, unit: "Litres" },
    { type: "Diesel", current: 0, total: 0, unit: "Litres" },
    { type: "High Octane", current: 0, total: 0, unit: "Litres" },
  ].map((fuel) => {
    const totals = dummyStations.reduce(
      (acc, station) => {
        const oil = station.oils.find((item) => item.type === fuel.type);
        if (!oil) return acc;

        acc.current += oil.level;
        acc.total += oil.capacity;
        return acc;
      },
      { current: 0, total: 0 },
    );

    const percentage = totals.total > 0
      ? Math.round((totals.current / totals.total) * 100)
      : 0;

    return {
      ...fuel,
      current: totals.current,
      total: totals.total,
      percentage,
    };
  });

  // Prepare data for Stations Status Donut chart
  const stationData = {
    labels: ["Active", "Inactive"],
    datasets: [
      {
        data: [activeCount, inactiveCount],
        backgroundColor: ["#2ed983", "#e74c3c"],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };

  const stationOptions = {
    cutout: "70%",
    layout: { padding: 10 },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            return `${tooltipItem.label}: ${tooltipItem.raw}`;
          },
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="dashboard-page px-3 px-md-4 py-4">

      {/* Header */}
      <div className="mb-4">
        <h3 className="page-text fw-bold mb-1">Dashboard Overview</h3>
        <p className="page-muted mb-0">Real-time fuel operations monitoring</p>
      </div>

      {/* Fuel Distribution Today */}
      <p className="page-text fw-semibold fs-5 mb-3">Fuel Distribution Today</p>
      <div className="row g-4 mb-4">
        {fuelDistributionToday.map((fuel, idx) => (
          <div className="col-12 col-sm-6 col-lg-4" key={idx}>
            <div className="card border-0 h-100 dashboard-card">
              <div className="card-body p-4">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className={`dashboard-fuel-icon-wrap dashboard-fuel-icon-bg-${idx % iconBgColors.length}`}>
                    <i className={`bi ${iconMap[fuel.icon]} text-white fs-4`} />
                  </div>
                  <div>
                    <div className="page-muted">{fuel.type}</div>
                    <h4 className="page-text fw-bold mb-0">{fuel.volume} {fuel.unit}</h4>
                  </div>
                </div>
                <div>
                  <span className="text-success fw-semibold">{fuel.change}</span>
                  <span className="text-success ms-1">{fuel.changeLabel}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tank Storage + Station Status */}
      <div className="row g-4">

        {/* Tank Storage Status */}
        <div className="col-12 col-lg-8">
          <div className="card border-0 h-100 dashboard-card">
            <div className="card-body p-4">
              <h5 className="page-text fw-semibold mb-1">Tank Storage Status</h5>
              <p className="page-muted mb-3">Cumulative fuel levels across all stations</p>
              {tankStorageStatus.map((tank, idx) => (
                <div className="mb-3" key={idx}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="page-text">{tank.type}</span>
                    <span>
                      <span className="text-success fw-semibold">{tank.current.toLocaleString()}</span>
                      <span className="page-muted"> / {tank.total.toLocaleString()} {tank.unit}</span>
                    </span>
                  </div>
                  <div className="progress dashboard-progress-wrap">
                    <div
                      className="progress-bar bg-success dashboard-progress-fill"
                      role="progressbar"
                      style={{ width: `${tank.percentage}%` }}
                    >
                      {tank.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stations Status Donut */}
        <div className="col-12 col-lg-4">
          <div className="card border-0 h-100 dashboard-card">
            <div className="card-body p-4">
              <h5 className="page-text fw-semibold mb-1">Stations Status</h5>
              <p className="page-muted mb-2">Active vs Inactive Stations</p>
              <div className="d-flex justify-content-center align-items-center dashboard-chart-wrap">
                <Doughnut data={stationData} options={stationOptions} />
              </div>
              <div className="d-flex justify-content-between mt-3 px-1">
                <div className="d-flex align-items-center gap-2">
                  <span className="dashboard-status-dot dashboard-status-dot-active" />
                  <span className="page-text">Active</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span className="dashboard-status-dot dashboard-status-dot-inactive" />
                  <span className="page-text">Inactive</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DashboardPage;