export async function api(path, { body, method = body ? 'POST' : 'GET' } = {}) {
  const token = localStorage.getItem('fernwood:token');
  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || 'Could not reach the server.');
  return data;
}
