export function rgbToHex(rgb: [number, number, number]) {
  const [r, g, b] = rgb;
  const toHex = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
