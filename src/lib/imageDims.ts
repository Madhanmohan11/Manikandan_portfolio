import dims from '../data/project-image-dims.json';

const dimsMap: Record<string, number[]> = dims;

/** Real intrinsic pixel dimensions for a bundled /projects/... image, with a safe 4:3 fallback. */
export function getImageDims(src: string | undefined): { width: number; height: number } {
  const entry = src ? dimsMap[src] : undefined;
  if (entry && entry.length === 2) {
    return { width: entry[0], height: entry[1] };
  }
  return { width: 800, height: 600 };
}
