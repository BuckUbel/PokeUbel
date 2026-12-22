

import { hash } from 'node:crypto';

export function quickHash(obj) {
  const str = JSON.stringify(obj) ?? '';
  return hash('sha256', str).slice(0, 16); // oder ganz weglassen für vollen SHA-256
}

export function quickHash2(obj) {
  const str = JSON.stringify(obj) ?? '';
  let hash = 2166136261; // FNV-1a 32-bit offset basis
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36); // Kompakter String
}
