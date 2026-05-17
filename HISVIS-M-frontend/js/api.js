const API_BASE = "http://127.0.0.1:8000";

async function fetchData(endpoint) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`);
    if (!res.ok) throw new Error(`Ошибка: ${res.status}`);
    return await res.json();
  } catch (e) {
    console.error("Ошибка запроса:", e);
    return null;
  }
}

export async function getWars() {
  return await fetchData("/wars");
}
export async function getEvents() {
  return await fetchData("/events");
}
export async function getPersons() {
  return await fetchData("/persons");
}
export async function getTech() {
  return await fetchData("/technologies");
}