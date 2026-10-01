const API_BASE = "http://127.0.0.1:8000"; // Backend FastAPI

// Récupérer tous les patients
export async function getPatients() {
  const res = await fetch(`${API_BASE}/patients`);
  if (!res.ok) {
    throw new Error(`Erreur API lors de la récupération des patients: ${res.status}`);
  }
  return res.json();
}

// Créer un nouveau patient
export async function createPatient(payload) {
  const res = await fetch(`${API_BASE}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Erreur création patient: ${res.status} ${text}`);
  }
  return res.json();
}

// Récupérer les mesures d'un patient
export async function getPatientMeasurements(patientId) {
  const res = await fetch(`${API_BASE}/patients/${patientId}/measurements`);
  if (!res.ok) throw new Error("Erreur récupération mesures");
  return res.json();
}

// Récupérer la dernière mesure d'un patient
export async function getLatestMeasurement(patientId) {
  const res = await fetch(`${API_BASE}/patients/${patientId}/measurements/latest`);
  if (!res.ok) throw new Error("Erreur récupération dernière mesure");
  return res.json();
}
