import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import "./Dashboard.css";

export default function Dashboard() {
  // Récupère l'email depuis localStorage
  const email = localStorage.getItem("userEmail") || "No email";

  const [selectedPatient, setSelectedPatient] = useState(null);

  const patients = [
    { id: 1, fullName: "John Smith", age: 45, condition: "Asthma", lastUpdate: "2 hours ago" },
    { id: 2, fullName: "Sarah Johnson", age: 32, condition: "COPD", lastUpdate: "1 hour ago" },
    { id: 3, fullName: "Michael Brown", age: 58, condition: "Pneumonia", lastUpdate: "30 mins ago" },
    { id: 4, fullName: "Emily Davis", age: 28, condition: "Bronchitis", lastUpdate: "5 hours ago" },
    { id: 5, fullName: "Robert Wilson", age: 65, condition: "Asthma", lastUpdate: "3 hours ago" },
  ];

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <header className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <div className="user-info">
            {/* Affiche l'email du Sign In */}
            <span className="user-email">{email}</span>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="patients-card">
            <h2 className="card-title">My Patients</h2>
            <div className="patients-list">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className={`patient-item ${selectedPatient?.id === patient.id ? "selected" : ""}`}
                  onClick={() => handlePatientSelect(patient)}
                >
                  <div className="patient-name">{patient.fullName}</div>
                  <div className="patient-meta">
                    <span>{patient.age} years</span> • <span>{patient.condition}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="details-card">
            {selectedPatient ? (
              <div className="patient-details">
                <h3 className="details-title">{selectedPatient.fullName}</h3>
                <div className="details-section">
                  <div className="detail-row">
                    <span className="detail-label">Age:</span>
                    <span className="detail-value">{selectedPatient.age} years</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Condition:</span>
                    <span className="detail-value">{selectedPatient.condition}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Last Update:</span>
                    <span className="detail-value">{selectedPatient.lastUpdate}</span>
                  </div>
                </div>
              </div>
            ) : (
              <p>Select a patient to view details</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
