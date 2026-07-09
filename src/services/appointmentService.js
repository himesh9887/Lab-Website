const storageKey = 'aarogya_appointment_requests';

export async function submitAppointment(payload) {
  const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
  const request = {
    ...payload,
    id: `APT-${Date.now()}`,
    status: 'received',
    createdAt: new Date().toISOString()
  };
  localStorage.setItem(storageKey, JSON.stringify([request, ...existing].slice(0, 10)));
  await new Promise((resolve) => window.setTimeout(resolve, 450));
  return request;
}
