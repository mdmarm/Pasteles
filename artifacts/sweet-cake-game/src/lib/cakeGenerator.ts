import type { CakeDesign, Flavor, Filling, Frosting, CakeColor, GeneratedCake } from "../types/cake";

const namesByFlavor: Record<Flavor, string[]> = {
  chocolate: ["Choco Dream", "Dark Fantasy", "Cocoa Bliss", "Fudge Paradise"],
  vanilla: ["Vanilla Cloud", "Sweet Whisper", "Cream Angel", "Sugar Puff"],
  strawberry: ["Strawberry Princess", "Berry Fairy", "Pink Blossom", "Berry Dream"],
  redvelvet: ["Velvet Rose", "Ruby Heart", "Crimson Love", "Red Duchess"],
};

const fillingAdjectives: Record<Filling, string> = {
  arequipe: "Dorada",
  strawberry: "Frutal",
  chocolate: "Oscura",
  cream: "Suave",
};

const frostingAdjectives: Record<Frosting, string> = {
  pinkCream: "Rosada",
  chocolate: "de Cacao",
  glaze: "Mágica",
};

const colorAdjectives: Record<CakeColor, string> = {
  blushPink: "💕",
  lavender: "💜",
  peach: "🍑",
  mintCream: "🌿",
  lilac: "🪻",
};

const funDescriptions = [
  "Un pastel tan dulce que te hará creer que vives en un cuento de hadas ✨",
  "Cada mordida es un abrazo para tu alma 💕 ¡Perfecto para momentos especiales!",
  "Una creación mágica digna de una princesa kawaii 🎀 ¡No podrás resistirte!",
  "Suave como las nubes y dulce como el amor de verano 🌸",
  "El pastel de tus sueños hecho realidad 🌟 ¡Compártelo con quien más quieras!",
  "Una obra de arte comestible que robará todos los corazones 💖",
  "Tan bonito que da pena comerlo... pero tan rico que no puedes parar 🍓",
  "Hecho con magia, amor y mucho azúcar glaseado ✨💕",
];

function getDecorationsPrice(decorations: string[]): number {
  const baseDecorPrice = 5000;
  return decorations.length * baseDecorPrice;
}

export function generateCakeName(design: CakeDesign): string {
  if (!design.flavor || !design.filling || !design.frosting || !design.color) {
    return "Mi Pastel Especial 🎂";
  }

  const flavorNames = namesByFlavor[design.flavor];
  const randomFlavorName = flavorNames[Math.floor(Math.random() * flavorNames.length)];
  const colorEmoji = colorAdjectives[design.color];
  const fillingAdj = fillingAdjectives[design.filling];
  const frostingAdj = frostingAdjectives[design.frosting];

  const templates = [
    `${randomFlavorName} ${colorEmoji}`,
    `Princess ${randomFlavorName} ${colorEmoji}`,
    `${fillingAdj} ${randomFlavorName} Dream ${colorEmoji}`,
    `Sweet ${randomFlavorName} ${frostingAdj} ${colorEmoji}`,
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

export function generateDescription(): string {
  return funDescriptions[Math.floor(Math.random() * funDescriptions.length)];
}

export function generatePrice(design: CakeDesign): number {
  let basePrice = 35000;

  if (design.flavor === "redvelvet") basePrice += 10000;
  if (design.flavor === "chocolate") basePrice += 5000;

  if (design.filling === "arequipe") basePrice += 8000;
  if (design.filling === "chocolate") basePrice += 6000;

  if (design.frosting === "pinkCream") basePrice += 7000;
  if (design.frosting === "glaze") basePrice += 10000;

  basePrice += getDecorationsPrice(design.decorations);

  return Math.min(basePrice, 120000);
}

export function generateCake(design: CakeDesign): GeneratedCake {
  return {
    name: generateCakeName(design),
    description: generateDescription(),
    price: generatePrice(design),
    design,
    createdAt: new Date().toISOString(),
  };
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

const STORAGE_KEY = "sweet-cake-game-saved-cakes";

export function saveCakeToStorage(cake: GeneratedCake): void {
  try {
    const existing = getSavedCakes();
    const updated = [cake, ...existing].slice(0, 10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
  }
}

export function getSavedCakes(): GeneratedCake[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}
