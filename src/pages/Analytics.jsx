import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import "./Dashboard.css";
import "./Analytics.css";

export default function Analytics() {
  const email = localStorage.getItem("userEmail") || "doctor@hospital.com";
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedTimeRange, setSelectedTimeRange] = useState("24H");

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <header className="dashboard-header">
          <h1 className="dashboard-title">Analytics</h1>
          <div className="user-info">
            <span className="user-email">{email}</span>
          </div>
        </header>
        <div className="dashboard-content analytics-content">
          {/* Filters Section */}
          <div className="analytics-filters">
            <div className="patient-selector">
              <label className="filter-label">Select a Patient</label>
              <select
                className="patient-select-input"
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
              >
                <option value="">Choose a patient</option>
                <option value="patient1">Patient 1</option>
                <option value="patient2">Patient 2</option>
                <option value="patient3">Patient 3</option>
              </select>
            </div>
            <div className="time-range-selector">
              <button
                className={`time-range-btn ${selectedTimeRange === "24H" ? "active" : ""}`}
                onClick={() => setSelectedTimeRange("24H")}
              >
                24H
              </button>
              <button
                className={`time-range-btn ${selectedTimeRange === "7Days" ? "active" : ""}`}
                onClick={() => setSelectedTimeRange("7Days")}
              >
                7Days
              </button>
              <button
                className={`time-range-btn ${selectedTimeRange === "30Days" ? "active" : ""}`}
                onClick={() => setSelectedTimeRange("30Days")}
              >
                30 Days
              </button>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="charts-grid">
            <div className="chart-card">
              <h3 className="chart-title">Stacked Area Chart</h3>
              <div className="chart-placeholder stacked-area-chart">
                <div className="chart-visual">
                  {/* Placeholder for stacked area chart */}
                  <svg viewBox="0 0 400 200" className="chart-svg">
                    <defs>
                      <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 20 150 Q 80 120, 120 100 T 200 80 T 280 90 T 360 70 L 360 200 L 20 200 Z"
                      fill="url(#greenGradient)"
                    />
                    <path
                      d="M 20 150 Q 80 120, 120 100 T 200 80 T 280 90 T 360 70 L 360 200 L 20 200 Z"
                      fill="url(#blueGradient)"
                      transform="translate(0, 30)"
                    />
                    <polyline
                      points="20,150 80,120 120,100 160,90 200,80 240,85 280,90 320,75 360,70"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="2"
                    />
                    <polyline
                      points="20,180 80,150 120,130 160,120 200,110 240,115 280,120 320,105 360,100"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="chart-card">
              <h3 className="chart-title">Median peak flow</h3>
              <div className="chart-placeholder bar-chart">
                <div className="chart-visual">
                  <svg viewBox="0 0 400 200" className="chart-svg">
                    <rect x="40" y="120" width="40" height="60" fill="#10B981" rx="4" />
                    <rect x="100" y="80" width="40" height="100" fill="#10B981" rx="4" />
                    <rect x="160" y="100" width="40" height="80" fill="#10B981" rx="4" />
                    <rect x="220" y="60" width="40" height="120" fill="#10B981" rx="4" />
                    <rect x="280" y="90" width="40" height="90" fill="#10B981" rx="4" />
                    <rect x="340" y="110" width="40" height="70" fill="#10B981" rx="4" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="chart-card">
              <h3 className="chart-title">Donut Chart</h3>
              <div className="chart-placeholder donut-chart">
                <div className="chart-visual">
                  <svg viewBox="0 0 200 200" className="chart-svg">
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="20"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#1E40AF"
                      strokeWidth="20"
                      strokeDasharray={`${2 * Math.PI * 80 * 0.5} ${2 * Math.PI * 80}`}
                      strokeDashoffset={-2 * Math.PI * 80 * 0.25}
                      transform="rotate(-90 100 100)"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="20"
                      strokeDasharray={`${2 * Math.PI * 80 * 0.3} ${2 * Math.PI * 80}`}
                      strokeDashoffset={-2 * Math.PI * 80 * 0.55}
                      transform="rotate(-90 100 100)"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#DC2626"
                      strokeWidth="20"
                      strokeDasharray={`${2 * Math.PI * 80 * 0.2} ${2 * Math.PI * 80}`}
                      strokeDashoffset={-2 * Math.PI * 80 * 0.85}
                      transform="rotate(-90 100 100)"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="chart-card">
              <h3 className="chart-title">Grouped Column Chart</h3>
              <div className="chart-placeholder grouped-bar-chart">
                <div className="chart-visual">
                  <svg viewBox="0 0 400 200" className="chart-svg">
                    <rect x="30" y="100" width="25" height="80" fill="#10B981" rx="4" />
                    <rect x="60" y="80" width="25" height="100" fill="#3B82F6" rx="4" />
                    <rect x="110" y="110" width="25" height="70" fill="#10B981" rx="4" />
                    <rect x="140" y="90" width="25" height="90" fill="#3B82F6" rx="4" />
                    <rect x="190" y="70" width="25" height="110" fill="#10B981" rx="4" />
                    <rect x="220" y="60" width="25" height="120" fill="#3B82F6" rx="4" />
                    <rect x="270" y="95" width="25" height="85" fill="#10B981" rx="4" />
                    <rect x="300" y="85" width="25" height="95" fill="#3B82F6" rx="4" />
                    <rect x="350" y="105" width="25" height="75" fill="#10B981" rx="4" />
                    <rect x="380" y="100" width="25" height="80" fill="#3B82F6" rx="4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
