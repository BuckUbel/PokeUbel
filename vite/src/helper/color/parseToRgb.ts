import {AnyObject} from "@/types/default.ts";

export const NamedColorsArray: AnyObject<[number, number, number]> = {
  red: [255, 0, 0],
  blue: [0, 0, 255],
  yellow: [255, 255, 0],
  gold: [255, 215, 0],
  silver: [192, 192, 192],
  lightskyblue: [135, 206, 250],
  darkred: [139, 0, 0],
  darkblue: [0, 0, 139],
  darkgreen: [0, 100, 0],
  green: [0, 128, 0],
  steelblue: [70, 130, 180],
  hotpink: [255, 105, 180],
  grey: [128, 128, 128],
  black: [0, 0, 0],
  white: [255, 255, 255],
  deepskyblue: [0, 191, 255],
  crimson: [220, 20, 60],
  orange: [255, 165, 0],
  midnightblue: [25, 25, 112],
  brown: [165, 42, 42],
  cornflowerblue: [100, 149, 237],
  pink: [255, 192, 203],
  darkviolet: [148, 0, 211],
  lightgreen: [144, 238, 144]
};

export function parseToRgb(color: string): [number, number, number] {
  if (typeof color !== 'string') return [0, 0, 0];
  const value = color.trim().toLowerCase();

  if (NamedColorsArray[value]) return NamedColorsArray[value];


  // rgb(255, 255, 0) oder rgba(255, 255, 0, 1)
  const rgbMatch = value.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);
  if (rgbMatch) {
    return [
      Number(rgbMatch[1]),
      Number(rgbMatch[2]),
      Number(rgbMatch[3]),
    ];
  }

  // Hex: #rgb, #rrggbb, #rrggbbaa
  let hex = value.replace(/^#/, '');
  if (hex.length === 3 || hex.length === 4) {
    hex = hex.slice(0, 3).split('').map(ch => ch + ch).join('');
  } else if (hex.length === 6 || hex.length === 8) {
    hex = hex.slice(0, 6);
  } else {
    return [0, 0, 0];
  }

  return [
    parseInt(hex.slice(0, 2), 16),
    parseInt(hex.slice(2, 4), 16),
    parseInt(hex.slice(4, 6), 16),
  ];
}
