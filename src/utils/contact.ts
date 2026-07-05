export function normalizePhoneNumber(value: string): string {
  const trimmed = value.trim();
  const prefix = trimmed.startsWith('+') ? '+' : '';
  return `${prefix}${trimmed.replace(/[^\d]/g, '')}`;
}

export function buildTelephoneUrl(phone: string): string {
  return `tel:${normalizePhoneNumber(phone)}`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const number = normalizePhoneNumber(phone).replace(/^\+/, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildEmailUrl(email: string, subject?: string, body?: string): string {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : '',
    body ? `body=${encodeURIComponent(body)}` : '',
  ].filter(Boolean);
  return `mailto:${email.trim()}${params.length ? `?${params.join('&')}` : ''}`;
}
