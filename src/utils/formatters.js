export const formatPercent = (value) => `${Math.round(value * 100)}%`;

export const formatDateTime = (value, locale = 'en-GB') => {
  const date = new Date(value);
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
};

export const truncate = (text, maxLength = 60) => {
  if (!text) {
    return '';
  }
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}...`;
};
