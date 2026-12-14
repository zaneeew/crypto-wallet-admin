export function formatCurrency(amount: number, currency = 'USDT'): string {
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
  return currency ? `${formatted} ${currency}` : formatted;
}

export function formatDateTime(isoDate: string): string {
  return new Date(isoDate).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function extractApiError(error: unknown, fallback = 'Something went wrong'): string {
  const err = error as {
    response?: { data?: { message?: string | string[] } };
  };
  const msg = err?.response?.data?.message;
  if (Array.isArray(msg)) {
    return msg.join(', ');
  }
  return msg || fallback;
}