const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

async function getDevelopers() {
  const res = await fetch(`${API_BASE}/developers`);
  if (!res.ok) throw new Error('Failed to fetch developers');
  return res.json();
}

async function createDeveloper(payload) {
  const res = await fetch(`${API_BASE}/developers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}

export { getDevelopers, createDeveloper };
