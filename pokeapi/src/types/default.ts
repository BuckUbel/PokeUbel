

export type AnyObject<T = any> = { [key: string]: T };

export interface ClassInterface<T, Prop extends any[] = any[]> {
  new(...arg: Prop): T;
}

export type ConstructorParam<T> = T extends new (...args: infer P) => any ? P : never;
