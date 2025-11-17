import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import "./Dashboard.css";
import "./Alerts.css";

export default function Alerts() {
  const email = localStorage.getItem("userEmail") || "doctor@hospital.com";
  const [selectedTimeRange, setSelectedTimeRange] = useState("7Days");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPatient, setSelectedPatient] = useState("All patient");

  const alertStats = {
    critical: 0,
    unresolved: 0,
    resolved: 0,
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <header className="dashboard-header">
          <h1 className="dashboard-title">Alerts</h1>
          <div className="user-info">
            <span className="user-email">{email}</span>
          </div>
        </header>
        <div className="dashboard-content alerts-content">
          {/* Summary Cards */}
          <div className="alerts-summary-cards">
            <div className="summary-card critical-card">
              <div className="summary-label critical-label">Critical Alerts</div>
              <div className="summary-value critical-value">{alertStats.critical}</div>
            </div>
            <div className="summary-card unresolved-card">
              <div className="summary-label unresolved-label">Unresolved Alerts</div>
              <div className="summary-value unresolved-value">{alertStats.unresolved}</div>
            </div>
            <div className="summary-card resolved-card">
              <div className="summary-label resolved-label">Resolved</div>
              <div className="summary-value resolved-value">{alertStats.resolved}</div>
            </div>
          </div>

          {/* All Alerts Section */}
          <div className="all-alerts-card">
            <div className="alerts-filters">
              <div className="time-filters">
                <button
                  className={`time-filter-btn ${selectedTimeRange === "24H" ? "active" : ""}`}
                  onClick={() => setSelectedTimeRange("24H")}
                >
                  24H
                </button>
                <button
                  className={`time-filter-btn ${selectedTimeRange === "7Days" ? "active" : ""}`}
                  onClick={() => setSelectedTimeRange("7Days")}
                >
                  7Days
                </button>
                <button
                  className={`time-filter-btn ${selectedTimeRange === "30Days" ? "active" : ""}`}
                  onClick={() => setSelectedTimeRange("30Days")}
                >
                  30 Days
                </button>
              </div>
            </div>

            <div className="alerts-header-section">
              <h2 className="card-title">All Alerts</h2>
              <div className="alerts-controls">
                <div className="patient-filter">
                  <select
                    className="patient-select"
                    value={selectedPatient}
                    onChange={(e) => setSelectedPatient(e.target.value)}
                  >
                    <option value="All patient">All patient</option>
                    <option value="Patient 1">Patient 1</option>
                    <option value="Patient 2">Patient 2</option>
                    <option value="Patient 3">Patient 3</option>
                  </select>
                </div>
                <div className="status-filters">
                  <button
                    className={`status-filter-btn ${selectedStatus === "All" ? "active" : ""}`}
                    onClick={() => setSelectedStatus("All")}
                  >
                    All
                  </button>
                  <button
                    className={`status-filter-btn ${selectedStatus === "Unresolved" ? "active" : ""}`}
                    onClick={() => setSelectedStatus("Unresolved")}
                  >
                    Unresolved
                  </button>
                  <button
                    className={`status-filter-btn ${selectedStatus === "Resolved" ? "active" : ""}`}
                    onClick={() => setSelectedStatus("Resolved")}
                  >
                    Resolved
                  </button>
                </div>
              </div>
            </div>

            <div className="alerts-list">
              <div className="no-alerts">No alerts</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
