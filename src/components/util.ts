export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
export const fmt = (iso: string, plusDays = 0) => {
  const d = new Date(iso + 'T12:00:00');
  d.setDate(d.getDate() + plusDays);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
