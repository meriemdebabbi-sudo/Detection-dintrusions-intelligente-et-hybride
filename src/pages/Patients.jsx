import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { getPatients, createPatient } from "../api/patients";
import "./Dashboard.css";
import "./Patients.css";

export default function Patients() {
  const email = localStorage.getItem("userEmail") || "doctor@hospital.com";

  // --- États ---
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);

  const [newPatient, setNewPatient] = useState({
    name: "",
    surname: "",
    age: "",
    antecedents: "",
    asthmaSeverity: "léger",
  });

  // --- Chargement des patients depuis API ---
  async function load() {
    try {
      setErr("");
      setLoading(true);
      const data = await getPatients();
      setPatients(data || []);
    } catch (e) {
      setErr(e.message || "Erreur chargement patients");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // --- Gestion de l'ajout d'un patient ---
  const handleAdd = async () => {
    if (
      !newPatient.name ||
      !newPatient.surname ||
      !newPatient.age ||
      !newPatient.antecedents
    ) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      const payload = {
        name: newPatient.name.trim(),
        surname: newPatient.surname.trim(),
        age: Number(newPatient.age),
        antecedents: newPatient.antecedents.trim(),
        asthmaSeverity: newPatient.asthmaSeverity,
      };

      const created = await createPatient(payload);
      setPatients((prev) => [created, ...prev]);

      // Reset form
      setNewPatient({
        name: "",
        surname: "",
        age: "",
        antecedents: "",
        asthmaSeverity: "léger",
      });
      setShowAddModal(false);
    } catch (e) {
      alert(e.message || "Erreur création patient");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPatient({ ...newPatient, [name]: value });
  };

  // --- JSX ---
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

        <div className="dashboard-content patients-content">
          <div className="patients-card">
            <div className="patients-header">
              <h2 className="card-title">Tous les Patients</h2>
              <button
                className="add-patient-button"
                onClick={() => setShowAddModal(true)}
              >
                + Ajouter un patient
              </button>
            </div>

            {err && <div className="error">{err}</div>}

            {loading ? (
              <p>Chargement...</p>
            ) : patients.length === 0 ? (
              <p>Aucun patient enregistré</p>
            ) : (
              <div className="patients-table-container">
                <table className="patients-table">
                  <thead>
                    <tr>
                      <th>Nom</th>
                      <th>Prénom</th>
                      <th>Âge</th>
                      <th>Antécédents</th>
                      <th>Sévérité</th>
                      <th>ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.map((p) => (
                      <tr key={p.id}>
                        <td>{p.surname}</td>
                        <td>{p.name}</td>
                        <td>{p.age} ans</td>
                        <td>{p.antecedents}</td>
                        <td>{p.asthmaSeverity}</td>
                        <td style={{ fontFamily: "monospace" }}>{p.id}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal d'ajout */}
      {showAddModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowAddModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Ajouter un Nouveau Patient</h2>
              <button
                className="modal-close"
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="name">Prénom *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={newPatient.name}
                  onChange={handleInputChange}
                  placeholder="Entrez le prénom"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="surname">Nom *</label>
                <input
                  id="surname"
                  type="text"
                  name="surname"
                  value={newPatient.surname}
                  onChange={handleInputChange}
                  placeholder="Entrez le nom"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="age">Âge *</label>
                <input
                  id="age"
                  type="number"
                  name="age"
                  value={newPatient.age}
                  onChange={handleInputChange}
                  placeholder="Entrez l'âge"
                  min="0"
                  max="120"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="antecedents">Antécédents médicaux *</label>
                <textarea
                  id="antecedents"
                  name="antecedents"
                  value={newPatient.antecedents}
                  onChange={handleInputChange}
                  placeholder="Entrez les antécédents médicaux"
                  rows="4"
                  className="form-textarea"
                />
              </div>

              <div className="form-group">
                <label htmlFor="asthmaSeverity">Sévérité de l'asthme</label>
                <select
                  id="asthmaSeverity"
                  name="asthmaSeverity"
                  value={newPatient.asthmaSeverity}
                  onChange={handleInputChange}
                >
                  <option value="léger">léger</option>
                  <option value="modéré">modéré</option>
                  <option value="sévère">sévère</option>
                </select>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => setShowAddModal(false)}
              >
                Annuler
              </button>
              <button className="confirm-btn" onClick={handleAdd}>
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
