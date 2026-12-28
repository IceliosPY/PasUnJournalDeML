const formatDate = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function dateLisible(date: Date) {
  return formatDate.format(date);
}

export function dateISO(date: Date) {
  return date.toISOString().slice(0, 10);
}
