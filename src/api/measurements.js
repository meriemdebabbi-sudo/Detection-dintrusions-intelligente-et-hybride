const API_BASE = "http://127.0.0.1:8000";

// Récupère toutes les mesures d’un patient
export async function getMeasurements(patientId) {
  const res = await fetch(`${API_BASE}/patients/${patientId}/measurements`);
  if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
  return res.json(); // renvoie [{ value, status, createdAt }, ...]
}

// Récupère la dernière mesure d’un patient
export async function getLatestMeasurement(patientId) {
  const res = await fetch(`${API_BASE}/patients/${patientId}/measurements/latest`);
  if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
  return res.json(); // renvoie { value, status, createdAt }
}

// Crée une mesure (utile pour tests manuels)
export async function createMeasurement(patientId, payload) {
  const res = await fetch(`${API_BASE}/patients/${patientId}/measurements`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Erreur création measurement: ${res.status}`);
  return res.json(); // renvoie { value, status, createdAt }
}
