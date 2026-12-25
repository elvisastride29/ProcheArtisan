export function formatDate(value, options = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return value ? new Intl.DateTimeFormat('fr-FR', options).format(new Date(value)) : '';
}

export function formatNumber(value) {
  return new Intl.NumberFormat('fr-FR').format(Number(value ?? 0));
}

export function formatFcfa(amount, currency = 'FCFA') {
  return `${formatNumber(Math.round(Number(amount ?? 0)))} ${currency}`;
}

export function fullName(user) {
  return user ? `${user.first_name} ${user.last_name}` : '';
}
