export function getSafeNumber(numberString: string): string {
  const num = Number(numberString);
  if (isNaN(num)) {
    return "";
  }
  return String(num);
}

export function defaultStringSort(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0;
}
export const capitalize = (str: string) => str.slice(0, 1).toUpperCase() + str.slice(1);
export const getPrevScore = (str: string) => str.replace(/-.*$/, '');
export const getPostScore = (str: string) => str.replace(/^[^-]*-/, '');
