const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

class ApiError extends Error {
  constructor(status, message, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

async function request(path, { method = 'GET', body, formData } = {}) {
  const headers = formData ? {} : { 'Content-Type': 'application/json' };
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: formData || (body ? JSON.stringify(body) : undefined),
  });
  if (!res.ok) {
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { message: text }; }
    throw new ApiError(res.status, data.error || 'Request failed', data);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  get:    (p)         => request(p),
  post:   (p, body)   => request(p, { method: 'POST', body }),
  patch:  (p, body)   => request(p, { method: 'PATCH', body }),
  del:    (p)         => request(p, { method: 'DELETE' }),
  upload: (p, form)   => request(p, { method: 'POST', formData: form }),
};