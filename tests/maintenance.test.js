import test from 'node:test';
import assert from 'node:assert/strict';
import { maintenanceStatus, completeMaintenance } from '../src/maintenance.js';

test('calendar warnings include the due date and the exact warning threshold', () => {
  const item = { type: 'calendar', due: '2026-12-10', warning: 10 };
  assert.equal(maintenanceStatus(item, {}, '2026-12-10').label, 'Vencido');
  assert.equal(maintenanceStatus(item, {}, '2026-11-30').label, 'Próximo');
  assert.equal(maintenanceStatus(item, {}, '2026-11-29').label, 'OK');
});
test('hours use the selected counter and do not assume missing readings are zero', () => {
  const item = { type: 'hours', basis: 'flight', due: 100, warning: 10 };
  assert.equal(maintenanceStatus(item, { engine: 200, flight: 95 }).label, 'Próximo');
  assert.equal(maintenanceStatus(item, { engine: 200 }).label, 'Sin lectura actual');
  assert.equal(maintenanceStatus(item, { flight: 0 }).label, 'OK');
});
test('landings and zero warning are respected', () => {
  const item = { type: 'landings', due: 50, warning: 0 };
  assert.equal(maintenanceStatus(item, { landings: 49 }).label, 'OK');
  assert.equal(maintenanceStatus(item, { landings: 50 }).label, 'Vencido');
});
test('recurring service rolls dates across leap years and uses actual readings', () => {
  assert.equal(completeMaintenance({ type: 'calendar', interval: 2 }, '2028-02-28').due, '2028-03-01');
  assert.equal(completeMaintenance({ type: 'hours', due: 100, interval: 50 }, '2026-11-29', 110).due, 160);
});
test('one-time service is marked completed', () => {
  const item = completeMaintenance({ type: 'calendar', due: '2025-01-01', interval: '' }, '2026-11-29');
  assert.equal(item.lastService, '2026-11-29');
  assert.equal(maintenanceStatus(item).label, 'Realizado');
});
