export function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
export function maintenanceStatus(item, counters = {}, today = localDate()) {
  if (item.completed) return { label: 'Realizado', tone: 'ok' };
  const current = counters[item.type === 'landings' ? 'landings' : item.basis];
  if (item.type !== 'calendar' && (current === '' || current == null)) return { label: 'Sin lectura actual', tone: 'muted' };
  const remaining = item.type === 'calendar'
    ? (Date.parse(item.due) - Date.parse(today)) / 86400000
    : Number(item.due) - Number(current);
  if (!Number.isFinite(remaining)) return { label: 'Sin datos', tone: 'muted' };
  return remaining <= 0 ? { label: 'Vencido', tone: 'danger' }
    : remaining <= Number(item.warning ?? 10) ? { label: 'Próximo', tone: 'warn' }
    : { label: 'OK', tone: 'ok' };
}
export function completeMaintenance(item, date, reading) {
  const next = { ...item, lastService: date };
  if (Number(item.interval) > 0) {
    if (item.type === 'calendar') {
      const due = new Date(`${date}T00:00:00Z`);
      due.setUTCDate(due.getUTCDate() + Number(item.interval));
      next.due = due.toISOString().slice(0, 10);
    } else next.due = Number(reading) + Number(item.interval);
    next.completed = false;
  } else next.completed = true;
  return next;
}
