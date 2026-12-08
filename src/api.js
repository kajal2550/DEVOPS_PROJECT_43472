export async function apiRequest(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  return data;
}

export function formatINR(value) {
  const num = Number(value || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: num % 1 === 0 ? 0 : 2,
  }).format(num);
}

export function buildUpiUri({ upiId, name, amount, note }) {
  const params = new URLSearchParams({
    pa: upiId,
    pn: name || upiId.split('@')[0],
    cu: 'INR',
  });
  if (amount && Number(amount) > 0) {
    params.set('am', Number(amount).toFixed(2));
  }
  if (note) {
    params.set('tn', note);
  }
  return `upi://pay?${params.toString()}`;
}

export function parseUpiUri(rawText) {
  const text = (rawText || '').trim();
  if (text.toLowerCase().startsWith('upi://pay')) {
    try {
      const query = text.split('?')[1] || '';
      const params = new URLSearchParams(query);
      return {
        upiId: params.get('pa') || '',
        name: params.get('pn') || '',
        amount: params.get('am') || '',
        note: params.get('tn') || '',
      };
    } catch {
      return null;
    }
  }
  if (text.includes('@') && !text.includes(' ')) {
    return { upiId: text, name: text.split('@')[0], amount: '', note: '' };
  }
  return null;
}

export function formatDateTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
