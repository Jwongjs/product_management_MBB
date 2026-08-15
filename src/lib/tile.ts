// The fallback visual for a product with no uploaded image. I derive the hue
// from the name so the same product always gets the same tint, and a grid of
// products reads as varied without any stored colour.

export type TileColors = {
  background: string
  color: string
}

export function initialsFor(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  return words
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
}

function hueFor(name: string): number {
  let hue = 7
  for (let i = 0; i < name.length; i++) {
    hue = (hue * 31 + name.charCodeAt(i)) % 360
  }
  return hue
}

// `muted` is the quantity-zero treatment: the tile drops its hue entirely so the
// removable state survives a greyscale screenshot.
export function tileColors(
  name: string,
  { muted = false }: { muted?: boolean } = {},
): TileColors {
  if (muted) return { background: '#e9ebf0', color: '#9aa0ae' }
  const hue = hueFor(name)
  return {
    background: `oklch(0.905 0.035 ${hue})`,
    color: `oklch(0.5 0.055 ${hue})`,
  }
}
