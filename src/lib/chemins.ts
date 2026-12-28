export function lienSite(chemin = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${chemin}`;
}
