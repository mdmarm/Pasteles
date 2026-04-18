export type Flavor = "chocolate" | "vanilla" | "strawberry" | "redvelvet";
export type Filling = "arequipe" | "strawberry" | "chocolate" | "cream";
export type Frosting = "pinkCream" | "chocolate" | "glaze";
export type Decoration = "sprinkles" | "hearts" | "flowers" | "candles";
export type CakeColor = "blushPink" | "lavender" | "peach" | "mintCream" | "lilac";

export interface CakeDesign {
  flavor: Flavor | null;
  filling: Filling | null;
  frosting: Frosting | null;
  decorations: Decoration[];
  color: CakeColor | null;
}

export interface GeneratedCake {
  name: string;
  description: string;
  price: number;
  design: CakeDesign;
  createdAt: string;
}

export const FLAVOR_OPTIONS: { value: Flavor; label: string; emoji: string; color: string }[] = [
  { value: "chocolate", label: "Chocolate", emoji: "🍫", color: "#8B4513" },
  { value: "vanilla", label: "Vainilla", emoji: "🍦", color: "#FFF8DC" },
  { value: "strawberry", label: "Fresa", emoji: "🍓", color: "#FF6B8A" },
  { value: "redvelvet", label: "Red Velvet", emoji: "🌹", color: "#C0392B" },
];

export const FILLING_OPTIONS: { value: Filling; label: string; emoji: string; color: string }[] = [
  { value: "arequipe", label: "Arequipe", emoji: "🍯", color: "#D2691E" },
  { value: "strawberry", label: "Fresa", emoji: "🍓", color: "#FF6B8A" },
  { value: "chocolate", label: "Chocolate", emoji: "🍫", color: "#5C3317" },
  { value: "cream", label: "Crema", emoji: "🥛", color: "#FFFDD0" },
];

export const FROSTING_OPTIONS: { value: Frosting; label: string; emoji: string; color: string }[] = [
  { value: "pinkCream", label: "Crema Rosada", emoji: "🌸", color: "#FFB6C1" },
  { value: "chocolate", label: "Chocolate", emoji: "🍫", color: "#5C3317" },
  { value: "glaze", label: "Glaseado", emoji: "✨", color: "#E8D5E8" },
];

export const DECORATION_OPTIONS: { value: Decoration; label: string; emoji: string }[] = [
  { value: "sprinkles", label: "Sprinkles", emoji: "🎊" },
  { value: "hearts", label: "Corazones", emoji: "💕" },
  { value: "flowers", label: "Flores", emoji: "🌸" },
  { value: "candles", label: "Velas", emoji: "🕯️" },
];

export const COLOR_OPTIONS: { value: CakeColor; label: string; hex: string }[] = [
  { value: "blushPink", label: "Rosa Blush", hex: "#FFB6C1" },
  { value: "lavender", label: "Lavanda", hex: "#E6D5F5" },
  { value: "peach", label: "Melocotón", hex: "#FFCBA4" },
  { value: "mintCream", label: "Menta", hex: "#C8F5E8" },
  { value: "lilac", label: "Lila", hex: "#D5B8F5" },
];

export const STEPS = [
  { key: "flavor", label: "Sabor", emoji: "🎂" },
  { key: "filling", label: "Relleno", emoji: "🍯" },
  { key: "frosting", label: "Cobertura", emoji: "🌸" },
  { key: "decorations", label: "Decoración", emoji: "✨" },
  { key: "color", label: "Color", emoji: "🎨" },
] as const;

export type StepKey = typeof STEPS[number]["key"];
