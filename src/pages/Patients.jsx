import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import "./Dashboard.css";
import "./Patients.css";

export default function Patients() {
  const email = localStorage.getItem("userEmail") || "doctor@hospital.com";

  const [patients, setPatients] = useState([
    { id: 1, name: "Name 1", depValue: "4L/min", date: "27/10/2025" },
    { id: 2, name: "Name 2", depValue: "10L/min", date: "21/10/2025" },
    { id: 3, name: "Name 3", depValue: "18L/min", date: "10/10/2025" },
  ]);

  // Two forms: Parent or Patient
  const [showForm, setShowForm] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    email: "",
    password: "",
  });

  const handleAddPatient = () => {
    setShowForm("patient");
  };

  const handleAddParent = () => {
    setShowForm("parent");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    console.log(`Creating ${showForm}:`, formData);

    // Reset
    setFormData({
      fullName: "",
      age: "",
      gender: "",
      email: "",
      password: "",
    });
    setShowForm("");
  };

  const handleCancelForm = () => {
    setShowForm("");
    setFormData({
      fullName: "",
      age: "",
      gender: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <header className="dashboard-header">
          <h1 className="dashboard-title">Patients</h1>
          <div className="user-info">
            <span className="user-email">{email}</span>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="patients-actions-card">
            <div className="card-header-with-badge">
              <h2 className="card-title">Patients</h2>
            </div>
            <div className="action-buttons">
              <button className="add-button add-patient-btn" onClick={handleAddPatient}>
                + Add Patient
              </button>
              <button className="add-button add-parent-btn" onClick={handleAddParent}>
                + Add Parent
              </button>
            </div>
          </div>

          {showForm === "parent" || showForm === "patient" ? (
            <div className="add-parent-form-card">
              <h2 className="card-title">
                {showForm === "parent" ? "Add Parent" : "Add Patient"}
              </h2>

              <form onSubmit={handleCreate} className="parent-form">
                <div className="form-field">
                  <label htmlFor="fullName">
                    Full Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleFormChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="age">
                    Age <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleFormChange}
                    required
                    min="1"
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="gender">
                    Gender <span className="required">*</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleFormChange}
                    required
                    className="form-input"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleFormChange}
                    className="form-input"
                  />
                </div>

                <div className="form-actions">
                  <button type="button" onClick={handleCancelForm} className="cancel-button">
                    Cancel
                  </button>
                  <button type="submit" className="create-button">
                    Create
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="patients-table-card">
              <table className="patients-table">
                <thead>
                  <tr>
                    <th>Name of Patient</th>
                    <th>Last value of DEP</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id}>
                      <td>{patient.name}</td>
                      <td>{patient.depValue}</td>
                      <td>{patient.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
