export function hasDefinedFirst(arr, n) {
  return Array.isArray(arr) && arr.length >= n && arr.slice(0, n).every((v) => v !== undefined);
}
