let context: CanvasRenderingContext2D | null = null;

// How wide a text is in our bold type, in ems. Capitals and Hindi need more room
// than the number of letters suggests. Only works in the browser
export function textWidth(text: string) {
  context ??= document.createElement("canvas").getContext("2d")!;
  const fonts = getComputedStyle(document.documentElement);
  const family = ["--font-gabarito", "--font-mukta"].map((name) => fonts.getPropertyValue(name));
  context.font = `700 100px ${family.join(", ")}, Arial, sans-serif`;
  return context.measureText(text).width / 100;
}
