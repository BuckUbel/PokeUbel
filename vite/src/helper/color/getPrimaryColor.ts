import {parseToRgb} from "@/helper/color/parseToRgb.ts";
import {rgbToHsl} from "@/helper/color/rgbToHsl.ts";
import {hslToRgb} from "@/helper/color/hslToRgb.ts";
import {rgbToHex} from "@/helper/color/rgbToHex.ts";

export function getPrimaryColor(bgColor: string, step = 0.25) {
  const rgb = parseToRgb(bgColor);
  if (!rgb) return bgColor;

  const [r, g, b] = rgb;
  const [h, s, l] = rgbToHsl(rgb);

  // console.log("ole", bgColor, rgb, h * 360 + "deg", h, s, l)
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;

  let newH = h;
  let newS = s;
  let newL = l;
  // yellow to red
  if (h < 0.11) newL = 1;
  if (h > 0.11 && h < 0.175) newH = 0.0;
  // blue to cyan
  if (h > 0.6 && h < 0.75) newH = 0.5;
  if (h > 0.50 && h < 0.55) newL = 1;

  // light green to dark
  if (h > 0.27 && l > 0.5 && h+l < 1.5) {
    newS = 1;
    newL = 0.3;
  }

  // black white handling
  if (h === 0 && l < 0.6) newL = 0;
  if (h === 0 && l > 0.6) newL = 1;
  if (h === 0 && (l < 0.2 || l > 0.8)) newL = 0.5;

  if (newH === h && newL === l) {
    // if too dark than go lighter
    const isLightBg = r > 200 || g > 200 || b > 200 || yiq >= 140;
    const lStep = l > 0.5 ? step * 2 : step;
    newL = isLightBg ? Math.max(0, l - lStep) : Math.min(1, l + lStep);
  }

  const newRgb = hslToRgb([newH, newS, newL]);
  // console.log("new", bgColor, newRgb, newH * 360 + "deg", newH, newS, newL)
  return rgbToHex(newRgb);
}
