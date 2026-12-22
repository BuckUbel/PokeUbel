interface SpritesProps {
  front: string | null;
  frontAnimated?: string | null;
  shiny?: string | null;
  shinyAnimated?: string | null;
  back?: string | null;

  [key: string]: string | null | undefined;
}

export default class Sprites implements SpritesProps {
  public front: string = "";
  public frontAnimated?: string;
  public shiny?: string;
  public shinyAnimated?: string;
  public back?: string;

  [key: string]: string | undefined

  constructor(props: SpritesProps) {
    const propKeys = Object.keys(props);
    propKeys.forEach((key) => {
      this[key] = props[key] ?? undefined;
      // if (!this[key] && (key === "front" || key === "shiny")) console.warn(key + " is missing...");
    })
  }
}
