const API_BASE = "http://localhost:3000/api";

const API = {
  async getEvents() {
    const r = await fetch(`${API_BASE}/events`);
    return r.json();
  },
  async getCategories() {
    const r = await fetch(`${API_BASE}/categories`);
    return r.json();
  },
  async getEvent(id) {
    const r = await fetch(`${API_BASE}/events/${id}`);
    return r.json();
  },
  async createEvent(data) {
    const r = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return r.json();
  },
  async updateEvent(id, data) {
    const r = await fetch(`${API_BASE}/events/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return r.json();
  },
  async deleteEvent(id) {
    const r = await fetch(`${API_BASE}/events/${id}`, { method: 'DELETE' });
    return r.json();
  }
};

function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}
