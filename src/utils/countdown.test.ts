import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCountdown, formatTwoDigits } from './countdown';

test('calculateCountdown breaks down future delta accurately', () => {
  const target = '2027-01-16T19:00:00Z';
  const now = Date.parse('2027-01-14T16:54:30Z'); // 2d 2h 5m 30s
  const result = calculateCountdown(target, now);
  assert.equal(result.isPast, false);
  assert.equal(result.days, 2);
  assert.equal(result.hours, 2);
  assert.equal(result.mins, 5);
  assert.equal(result.secs, 30);
});

test('calculateCountdown clamps to zero when target date has passed', () => {
  const target = '2026-01-01T00:00:00Z';
  const now = Date.parse('2026-12-29T20:00:00Z');
  const result = calculateCountdown(target, now);
  assert.deepEqual(result, { days: 0, hours: 0, mins: 0, secs: 0, isPast: true });
});

test('calculateCountdown handles invalid date gracefully', () => {
  const result = calculateCountdown('not-a-date', Date.now());
  assert.equal(result.isPast, true);
  assert.equal(result.days, 0);
});

test('formatTwoDigits zero-pads single digits and preserves larger values', () => {
  assert.equal(formatTwoDigits(0), '00');
  assert.equal(formatTwoDigits(7), '07');
  assert.equal(formatTwoDigits(12), '12');
  assert.equal(formatTwoDigits(105), '105');
  assert.equal(formatTwoDigits(-3), '00');
});
