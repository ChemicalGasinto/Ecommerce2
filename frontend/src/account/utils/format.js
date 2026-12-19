// Formatting helpers shared across the customer account pages.

export const formatCurrency = (value) =>
  `GH₵ ${Math.round(value).toLocaleString('en-US')}`;

export const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

export const formatDateTime = (isoDateTime) => {
  const date = new Date(isoDateTime);
  const now = new Date('2026-08-17T18:00:00');
  const diffMs = now - date;
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${Math.floor(diffHours)}h ago`;
  if (diffHours < 48) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
