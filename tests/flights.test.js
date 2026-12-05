import test from 'node:test';
import assert from 'node:assert/strict';
import { durationHours } from '../src/flights.js';

test('flight durations accept decimal and hour-minute counters', () => {
  assert.equal(durationHours('784.3', '785.8'), '1.5');
  assert.equal(durationHours('1:15', '2:45'), '1.5');
});

test('clock-based flight durations can cross midnight but counters cannot', () => {
  assert.equal(durationHours('23:30', '00:15', true), '0.75');
  assert.equal(durationHours('23:30', '00:15'), '');
  assert.equal(durationHours('', '00:15'), '');
});
