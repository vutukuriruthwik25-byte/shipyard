export type Category = "Sneakers" | "Audio" | "Wearables" | "Gadgets";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  { id: "wave-runner", name: "Wave Runner", tagline: "Everyday running sneakers built for long miles.", price: 129, category: "Sneakers", image: "/products/wave-runner.svg", description: "A lightweight daily trainer with a springy foam midsole and breathable upper.", specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"] },
  { id: "trail-blazer", name: "Trail Blazer", tagline: "Grippy off-road shoes for rough terrain.", price: 149, category: "Sneakers", image: "/products/trail-blazer.svg", description: "A confident trail shoe for rocky climbs and muddy descents.", specs: ["Deep lugs", "Rock plate", "Water resistant", "Wide toe box"] },
  { id: "pulse-buds", name: "Pulse Buds", tagline: "Wireless earbuds with deep, clean bass.", price: 89, category: "Audio", image: "/products/pulse-buds.svg", description: "Compact earbuds with active noise cancellation and an eight-hour battery.", specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"] },
  { id: "echo-speaker", name: "Echo Speaker", tagline: "A pocket speaker that fills a room.", price: 59, category: "Audio", image: "/products/echo-speaker.svg", description: "A small, durable speaker tuned for clear sound everywhere.", specs: ["12h battery", "Stereo pairing", "IP67 rated", "USB-C charging"] },
  { id: "time-keeper", name: "Time Keeper", tagline: "A smartwatch that tracks everything.", price: 199, category: "Wearables", image: "/products/time-keeper.svg", description: "A calm, capable watch for movement, sleep, and everyday planning.", specs: ["AMOLED display", "7-day battery", "GPS", "Sleep tracking"] },
  { id: "focus-band", name: "Focus Band", tagline: "A minimalist fitness tracker.", price: 69, category: "Wearables", image: "/products/focus-band.svg", description: "A light tracker that keeps the important signals simple.", specs: ["14-day battery", "Heart rate", "Waterproof", "Silent alarm"] },
  { id: "power-brick", name: "Power Brick", tagline: "A fast charger for every device.", price: 49, category: "Gadgets", image: "/products/power-brick.svg", description: "One compact charger for your desk, bag, and travel days.", specs: ["65W USB-C", "GaN cooling", "3 ports", "Foldable plug"] },
  { id: "clip-cam", name: "Clip Cam", tagline: "A tiny action camera for any adventure.", price: 119, category: "Gadgets", image: "/products/clip-cam.svg", description: "A pocket camera that is ready when the moment happens.", specs: ["4K video", "Image stabilizer", "Magnetic clip", "128GB support"] },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}
