export function durationHours(start, end, allowOvernight = false) {
  const startHours = parseHours(start);
  const endHours = parseHours(end);
  if (startHours === null || endHours === null) {
    return '';
  }
  const difference = endHours - startHours;
  if (difference < 0 && !allowOvernight) return '';
  return Number((difference < 0 ? difference + 24 : difference).toFixed(2)).toString();
}

function parseHours(value) {
  const text = String(value ?? '').trim();
  if (!text) return null;
  const clock = text.match(/^(\d+):([0-5]\d)$/);
  const hours = clock ? Number(clock[1]) + Number(clock[2]) / 60 : Number(text);
  return Number.isFinite(hours) && hours >= 0 ? hours : null;
}
