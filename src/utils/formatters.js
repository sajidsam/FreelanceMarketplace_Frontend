export function parseMaxBudget(budgetStr) {
  if (!budgetStr) return 1000;
  const parts = String(budgetStr).replace(/[$,]/g, '').split('-');
  const raw = parts.length > 1 ? parts[1] : parts[0];
  const parsed = parseInt(raw.trim(), 10);
  return Number.isNaN(parsed) ? 1000 : parsed;
}

export function formatPostedDate(isoDate) {
  if (!isoDate) return 'Recently';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function getInitials(name, fallback = 'U') {
  if (!name || typeof name !== 'string') return fallback;
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
