/**
 * Checks whether normalized coordinates (nx, ny) lie inside a classic
 * heart silhouette. Used both for building the scratch evaluation mask and
 * validating that scratch completion measures only the visible foil heart.
 *
 * Expected input range:
 *   nx in [-1.25, 1.25] (left to right)
 *   ny in [-1.25, 1.25] (bottom negative to top positive)
 */
export function isPointInHeart(nx: number, ny: number): boolean {
  const a = nx * nx + ny * ny - 1;
  return a * a * a - nx * nx * ny * ny * ny <= 0;
}

/**
 * Computes the cleared ratio (0..1) from an RGBA pixel buffer (from canvas
 * getImageData), counting only pixels that belong to the optional mask.
 */
export function calculateClearedRatio(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  alphaThreshold = 40,
  stride = 2
): number {
  if (width <= 0 || height <= 0 || rgba.length < width * height * 4) {
    return 0;
  }

  let totalHeartPixels = 0;
  let clearedHeartPixels = 0;
  const step = Math.max(1, Math.floor(stride));

  for (let y = 0; y < height; y += step) {
    // Map canvas y (top=0..bottom=height) to heart math y (bottom=-1.15..top=1.25)
    const ny = 1.22 - (y / height) * 2.38;
    for (let x = 0; x < width; x += step) {
      const nx = (x / width) * 2.48 - 1.24;
      if (!isPointInHeart(nx, ny)) {
        continue;
      }
      totalHeartPixels += 1;
      const alphaIndex = (y * width + x) * 4 + 3;
      if (rgba[alphaIndex] < alphaThreshold) {
        clearedHeartPixels += 1;
      }
    }
  }

  if (totalHeartPixels === 0) {
    return 0;
  }

  return clearedHeartPixels / totalHeartPixels;
}

export function shouldAutoReveal(clearedRatio: number, threshold = 0.42): boolean {
  return clearedRatio >= threshold;
}
