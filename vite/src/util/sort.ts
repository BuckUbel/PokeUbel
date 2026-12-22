import {ExtractArrayKeysFromObject, ExtractNumberKeys, ExtractStringKeys, FilteredOnType} from "../types/util.ts";

// TODO falschherum
export function numberSort<Type>(array: Type[], key: ExtractNumberKeys<Type>, invert: boolean = false) {
  return array.toSorted((a: FilteredOnType<Type, number>, b: FilteredOnType<Type, number>) => {
    if (invert) return (b[key] as number) - (a[key] as number);
    return (a[key] as number) - (b[key] as number);
  });
}
export function stringSort<Type>(array: Type[], key: ExtractStringKeys<Type>, invert: boolean = false,
  locales?: Intl.LocalesArgument, options?: Intl.CollatorOptions) {
  return array.toSorted((a: FilteredOnType<Type, string>, b: FilteredOnType<Type, string>) => {
    const valueA = String(a[key]);
    const valueB = String(b[key]);
    const comparison = valueA.localeCompare(valueB, locales, options);
    return invert ? -comparison : comparison;
  });
}

export function conversionNumberSort<Type>(array: Type[], key:  keyof Type, invert: boolean = false) {
  return array.toSorted((a: any, b: any) => {
    if (invert) return (Number(b[key])) - (Number(a[key]));
    return Number(a[key]) - Number(b[key]);
  });
}
