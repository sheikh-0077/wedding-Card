import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClearedRatio, isPointInHeart, shouldAutoReveal } from './scratchMath';

test('isPointInHeart accurately classifies center and outer corners', () => {
  assert.equal(isPointInHeart(0, 0), true);
  assert.equal(isPointInHeart(0.5, 0.5), true);
  assert.equal(isPointInHeart(-0.5, 0.5), true);
  assert.equal(isPointInHeart(1.2, 1.2), false);
  assert.equal(isPointInHeart(-1.2, -1.2), false);
  assert.equal(isPointInHeart(0, -1.1), false);
});

test('calculateClearedRatio returns 0 for fully opaque heart foil', () => {
  const w = 60;
  const h = 60;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let i = 3; i < rgba.length; i += 4) {
    rgba[i] = 255;
  }
  assert.equal(calculateClearedRatio(rgba, w, h, 40, 1), 0);
});

test('calculateClearedRatio returns 1 for fully transparent canvas', () => {
  const w = 60;
  const h = 60;
  const rgba = new Uint8ClampedArray(w * h * 4); // all zeros
  assert.equal(calculateClearedRatio(rgba, w, h, 40, 1), 1);
});

test('calculateClearedRatio counts approximately half when top half is erased', () => {
  const w = 80;
  const h = 80;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y += 1) {
    const alpha = y < h / 2 ? 0 : 255;
    for (let x = 0; x < w; x += 1) {
      rgba[(y * w + x) * 4 + 3] = alpha;
    }
  }
  const ratio = calculateClearedRatio(rgba, w, h, 40, 1);
  // Top half of a heart is wider than bottom tip, so cleared ratio > 0.5
  assert.ok(ratio > 0.5 && ratio < 0.85, `Expected ratio between 0.5 and 0.85, got ${ratio}`);
});

test('shouldAutoReveal triggers strictly at or above threshold', () => {
  assert.equal(shouldAutoReveal(0.39, 0.42), false);
  assert.equal(shouldAutoReveal(0.42, 0.42), true);
  assert.equal(shouldAutoReveal(0.75, 0.42), true);
});
