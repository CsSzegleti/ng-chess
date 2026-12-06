export enum Color {
  dark = 1,
  light = -1,
}

export namespace Color {
  export const invert = (color: Color) => color * -1;
}
