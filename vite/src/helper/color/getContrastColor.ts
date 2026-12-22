import {parseToRgb} from "@/helper/color/parseToRgb.ts";

export function getContrastColor(bgColor: string): string {
  const rgb = parseToRgb(bgColor);
  if (!rgb) return '#000000';

  const [r, g, b] = rgb;
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;

  return yiq >= 140 ? '#000000' : '#ffffff';
}
