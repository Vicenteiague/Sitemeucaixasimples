export interface TiltAngles {
  rotateX: number;
  rotateY: number;
}

export function computeTiltAngles(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDegrees = 5
): TiltAngles {
  if (rect.width <= 0 || rect.height <= 0 || !Number.isFinite(maxDegrees)) {
    return { rotateX: 0, rotateY: 0 };
  }

  const normalizedX = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
  const normalizedY = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));

  return {
    rotateX: Number((-normalizedY * maxDegrees).toFixed(2)),
    rotateY: Number((normalizedX * maxDegrees).toFixed(2)),
  };
}

export function computeParallaxOffset(
  scrollY: number,
  factor = 0.08,
  maxOffset = 32
): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(factor) || maxOffset <= 0) {
    return 0;
  }
  const raw = scrollY * factor;
  return Number(Math.max(-maxOffset, Math.min(maxOffset, raw)).toFixed(2));
}
