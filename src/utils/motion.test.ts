import test from 'node:test';
import assert from 'node:assert/strict';
import { computeTiltAngles, computeParallaxOffset } from './motion';

test('computeTiltAngles returns zero at card center', () => {
  const result = computeTiltAngles(150, 100, { left: 50, top: 50, width: 200, height: 100 }, 5);
  assert.deepEqual(result, { rotateX: 0, rotateY: 0 });
});

test('computeTiltAngles clamps extreme pointer positions to maxDegrees', () => {
  const topLeft = computeTiltAngles(-100, -100, { left: 0, top: 0, width: 200, height: 100 }, 5);
  assert.deepEqual(topLeft, { rotateX: 5, rotateY: -5 });

  const bottomRight = computeTiltAngles(500, 500, { left: 0, top: 0, width: 200, height: 100 }, 5);
  assert.deepEqual(bottomRight, { rotateX: -5, rotateY: 5 });
});

test('computeTiltAngles handles zero-dimension rects safely', () => {
  assert.deepEqual(computeTiltAngles(10, 10, { left: 0, top: 0, width: 0, height: 0 }, 5), {
    rotateX: 0,
    rotateY: 0,
  });
});

test('computeParallaxOffset scales and clamps scroll offset', () => {
  assert.equal(computeParallaxOffset(0, 0.1, 24), 0);
  assert.equal(computeParallaxOffset(100, 0.1, 24), 10);
  assert.equal(computeParallaxOffset(1000, 0.1, 24), 24);
  assert.equal(computeParallaxOffset(-500, 0.1, 24), -24);
  assert.equal(computeParallaxOffset(Number.NaN, 0.1, 24), 0);
});
