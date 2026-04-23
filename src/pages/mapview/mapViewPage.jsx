import { useState } from "react";
import { dummyStations } from "@dummy/stationData";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./mapViewPage.css";

const stationIcon = L.icon({
  iconUrl: "https://img.icons8.com/color/48/000000/gas-station.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Statistics helper
const getTotals = stations => {
  const totals = { Petrol: 0, Diesel: 0, HighOctane: 0 };
  stations.forEach(station => {
    station.oils.forEach(oil => {
      if (oil.type === "Petrol") totals.Petrol += oil.level;
      if (oil.type === "Diesel") totals.Diesel += oil.level;
      if (oil.type === "High Octane") totals.HighOctane += oil.level;
    });
  });
  return totals;
};
const getCriticalCount = stations => {
  let count = 0;
  stations.forEach(station => {
    station.oils.forEach(oil => {
      if (oil.level < 2000) count++;
    });
  });
  return count;
};

function MapViewPage() {
  const [selectedStation, setSelectedStation] = useState(dummyStations[0]);
  const stats = getTotals(dummyStations);
  const criticalCount = getCriticalCount(dummyStations);

  // Sample timestamp, you may replace with real-time logic
  const updatedAgo = "4 hours ago";

  return (
    <div className="mapview-page px-3 px-md-4 py-4">

      {/* Header */}
      <div className="mb-3">
        <h4 className="page-text fw-bold mb-1">Fuel Monitoring System</h4>
        <p className="page-muted mb-0 small">Real-time fuel supply monitoring</p>
      </div>

      {/* Stats Section Label */}
      <p className="page-text fw-semibold mb-2">Overall Stationed Fuel Tank Volume</p>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-4 col-lg">
          <div className="card border-0 h-100 mapview-stat-card mapview-stat-card-petrol">
            <div className="card-body p-3">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <span className="text-white fw-semibold mapview-stat-title">Current Total Petrol</span>
                <i className="bi bi-fuel-pump text-white opacity-75 fs-5" />
              </div>
              <h4 className="text-white fw-bold mb-0">{stats.Petrol.toLocaleString()} L</h4>
              <small className="text-white-50">API Volume</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg">
          <div className="card border-0 h-100 mapview-stat-card mapview-stat-card-diesel">
            <div className="card-body p-3">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <span className="text-white fw-semibold mapview-stat-title">Current Total Diesel</span>
                <i className="bi bi-droplet text-white opacity-75 fs-5" />
              </div>
              <h4 className="text-white fw-bold mb-0">{stats.Diesel.toLocaleString()} L</h4>
              <small className="text-white-50">API Volume</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg">
          <div className="card border-0 h-100 mapview-stat-card mapview-stat-card-octane">
            <div className="card-body p-3">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <span className="text-white fw-semibold mapview-stat-title">Current Total High Octane</span>
                <i className="bi bi-lightning text-white opacity-75 fs-5" />
              </div>
              <h4 className="text-white fw-bold mb-0">{stats.HighOctane.toLocaleString()} L</h4>
              <small className="text-white-50">API Volume</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-6 col-lg">
          <div className="card border-0 h-100 mapview-stat-card mapview-stat-card-active">
            <div className="card-body p-3">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <span className="text-white fw-semibold mapview-stat-title">Active Stations</span>
                <i className="bi bi-building-check text-white opacity-75 fs-5" />
              </div>
              <h4 className="text-white fw-bold mb-0">
                {dummyStations.filter(s => s.status === "Active").length}
                <span className="text-white-50 fw-normal fs-6"> / {dummyStations.length}</span>
              </h4>
              <small className="text-white-50">Count</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-6 col-lg">
          <div className="card border-0 h-100 bg-danger mapview-stat-card">
            <div className="card-body p-3">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <span className="text-white fw-semibold mapview-stat-title">Critical Volume</span>
                <i className="bi bi-exclamation-triangle text-white opacity-75 fs-5" />
              </div>
              <h4 className="text-white fw-bold mb-0">{criticalCount}</h4>
              <small className="text-white-50">Count</small>
            </div>
          </div>
        </div>
      </div>

      {/* Map + Station Panel */}
      <p className="page-text fw-semibold mb-2">Map Analysis</p>
      <div className="row g-3">

        {/* Map */}
        <div className="col-12 col-lg-7">
          <div className="card border-0 h-100 mapview-panel-card">
            <div className="card-body p-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-success small fw-semibold">
                  <i className="bi bi-cursor me-1" />
                  Click a marker to view station analytics
                </span>
                <button className="btn btn-outline-success btn-sm">
                  <i className="bi bi-arrow-clockwise me-1" />Refresh
                </button>
              </div>
              <div className="mapview-map-frame">
                <MapContainer
                  center={[31.5204, 74.3587]}
                  zoom={6}
                  className="mapview-leaflet-map"
                  scrollWheelZoom={true}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  {dummyStations.map(station => (
                    <Marker
                      key={station.id}
                      position={[station.lat, station.lng]}
                      icon={stationIcon}
                      eventHandlers={{ click: () => setSelectedStation(station) }}
                    />
                  ))}
                </MapContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Station Analytics */}
        <div className="col-12 col-lg-5">
          <div className="card border-0 h-100 mapview-panel-card">
            <div className="card-body p-3">

              {/* Station Header */}
              <div className="d-flex align-items-center gap-2 mb-1">
                <h6 className="page-text fw-bold mb-0">{selectedStation.name}</h6>
                <span className={`badge ${selectedStation.status === "Active" ? "bg-success" : "bg-danger"}`}>
                  {selectedStation.status}
                </span>
              </div>
              <p className="page-muted small mb-3">
                <i className="bi bi-geo-alt me-1" />{selectedStation.address}
              </p>

              {/* Fuel Levels */}
              <p className="page-text fw-semibold mb-2 mapview-fuel-levels-title">Fuel Levels</p>
              {selectedStation.oils.map((f, idx) => {
                const percent = Math.min(100, Math.round((f.level / 15000) * 100));
                return (
                  <div className="mb-3" key={idx}>
                    <div className="d-flex justify-content-between mb-1">
                      <span className="page-text small">{f.type}</span>
                      <span className="page-text small">{f.level.toLocaleString()} L</span>
                    </div>
                    <div className="progress mapview-fuel-progress-wrap">
                      <div
                        className={`progress-bar mapview-fuel-progress-fill ${
                          f.type === "Petrol"
                            ? "mapview-progress-petrol"
                            : f.type === "Diesel"
                              ? "mapview-progress-diesel"
                              : "mapview-progress-octane"
                        }`}
                        role="progressbar"
                        style={{ width: `${percent}%` }}
                      >
                        {percent}%
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Station Meta */}
              <div className="row g-2 mt-1">
                <div className="col-6">
                  <div className="p-2 rounded mapview-meta-box">
                    <div className="page-muted small">Active Tanks</div>
                    <div className="page-text fw-semibold">{selectedStation.activeTanks} / 3</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2 rounded mapview-meta-box">
                    <div className="page-muted small">Updated</div>
                    <div className="page-text fw-semibold">{updatedAgo}</div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="p-2 rounded mapview-meta-box">
                    <div className="page-muted small">Daily Volume</div>
                    <div className="page-text fw-semibold">{selectedStation.dailyVolume} L
                      <span className="page-muted fw-normal small ms-2">API Volume dispensed today</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MapViewPage;