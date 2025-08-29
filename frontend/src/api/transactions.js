export async function fetchTransactions() {
  const res = await fetch('/transactions');
  if (!res.ok) {
    const msg = await res.json().catch(() => '');
    throw new Error(`GET /transactions failed: ${res.status} ${msg}`);
  }
  return res.json();
}

export async function createTransaction(payload) {
  const statuses = ['Pending', 'Settled', 'Failed'];

  const body = {
    ...payload,
    amount: Number(payload.amount),
    status: payload.status ?? statuses[Math.floor(Math.random() * statuses.length)],
  };

  const res = await fetch('/transactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(`POST /transactions failed: ${res.status} ${msg}`);
  }
  return res.json();
}