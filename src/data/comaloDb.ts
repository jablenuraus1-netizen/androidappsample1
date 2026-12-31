export interface BrandConfig {
  presetName: string;
  primary: string; // hex
  secondary: string;
  tint: string;
  glowPercent: number;
  roundnessDp: number;
  headingFont: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: string;
  kcal: number;
  badge: string;
  description: string;
  imageKey: string;
  isPopular: boolean;
}

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
}

export interface BagLineItem {
  uid: string;
  itemId: string;
  name: string;
  unitPrice: number;
  qty: number;
  heat: string;
  extras: string[];
  leaveOut: string[];
  note: string;
}

export interface PromoCode {
  code: string;
  label: string;
  minSpend: number;
  type: 'percent' | 'fixed' | 'delivery';
  value: number;
  description: string;
}

export interface RewardItem {
  id: string;
  itemId: string;
  name: string;
  pointsCost: number;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  distance: string;
  hours: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  street: string;
  city: string;
  selected: boolean;
}

export interface SavedPayment {
  id: string;
  label: string;
  sub: string;
  isCard: boolean;
  selected: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface OrderRecord {
  id: string;
  date: string;
  store: string;
  fulfillment: string;
  total: number;
  items: BagLineItem[];
  rating?: number;
  isActive: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ComaloSeed = {
  app: {
    name: "Comalo",
    tagline: "Hot off the comal.",
    version: "1.0.0"
  },
  demoUser: {
    name: "Maya Torres",
    email: "maya@comalo.app",
    points: 640,
    selectedStoreId: "harbor",
    favourites: ["comal-crunch", "birria-tacos"]
  },
  brandPresets: [
    { presetName: "Agave", primary: "#0C4A4A", secondary: "#F0932B", tint: "#A08468", glowPercent: 20, roundnessDp: 20, headingFont: "Outfit" },
    { presetName: "Chili", primary: "#7A1C1C", secondary: "#F4A261", tint: "#A68272", glowPercent: 24, roundnessDp: 18, headingFont: "Outfit" },
    { presetName: "Cilantro", primary: "#1B5E3C", secondary: "#E89D2C", tint: "#8E8D6F", glowPercent: 18, roundnessDp: 22, headingFont: "Barlow" },
    { presetName: "Cobalt", primary: "#153C6B", secondary: "#F08A24", tint: "#7B8FA1", glowPercent: 22, roundnessDp: 16, headingFont: "Barlow" },
    { presetName: "Cocoa", primary: "#4A2E22", secondary: "#E59A38", tint: "#9E8570", glowPercent: 16, roundnessDp: 24, headingFont: "Fraunces" }
  ] as BrandConfig[],
  categories: ["All", "Tacos", "Burritos", "Specialties", "Nachos", "Drinks", "Desserts", "Combos"],
  menuItems: [
    { id: "crunchy-taco", name: "Crunchy Taco", category: "Tacos", price: 2.29, rating: 4.7, reviews: "8.2k", kcal: 190, badge: "", description: "Crispy corn shell with seasoned beef, lettuce, cheddar & diced tomato.", imageKey: "img_taco", isPopular: true },
    { id: "birria-tacos", name: "Birria Tacos", category: "Tacos", price: 6.99, rating: 4.9, reviews: "14.1k", kcal: 520, badge: "New", description: "Slow-braised beef, melted Oaxaca cheese & warm red consommé for dipping.", imageKey: "img_birria", isPopular: true },
    { id: "al-pastor-taco", name: "Al Pastor Taco", category: "Tacos", price: 3.49, rating: 4.8, reviews: "4.6k", kcal: 240, badge: "", description: "Charred citrus pork with roasted pineapple, white onion & cilantro.", imageKey: "img_taco", isPopular: false },
    { id: "baja-fish-taco", name: "Baja Fish Taco", category: "Tacos", price: 4.29, rating: 4.6, reviews: "3.1k", kcal: 280, badge: "", description: "Crisp battered white fish, cabbage slaw & tangy lime crema.", imageKey: "img_taco", isPopular: false },
    { id: "five-layer-burrito", name: "Five-Layer Burrito", category: "Burritos", price: 5.99, rating: 4.8, reviews: "9.4k", kcal: 610, badge: "Bestseller", description: "Seasoned beef, warm queso, black beans, rice & sour cream pressed crisp.", imageKey: "img_burrito", isPopular: true },
    { id: "verde-burrito", name: "Chicken Verde Burrito", category: "Burritos", price: 6.49, rating: 4.7, reviews: "3.8k", kcal: 560, badge: "", description: "Grilled chicken bathed in roasted tomatillo salsa verde & jack cheese.", imageKey: "img_burrito", isPopular: false },
    { id: "steak-burrito", name: "Carne Asada Burrito", category: "Burritos", price: 7.49, rating: 4.8, reviews: "5.2k", kcal: 640, badge: "", description: "Char-grilled steak, cilantro-lime rice, pico de gallo & crema.", imageKey: "img_burrito", isPopular: false },
    { id: "comal-crunch", name: "Comal Crunch", category: "Specialties", price: 5.49, rating: 4.8, reviews: "12.5k", kcal: 540, badge: "Bestseller", description: "Hex-folded toasted tortilla with crispy tostada core, beef, queso & lettuce.", imageKey: "img_crunch", isPopular: true },
    { id: "burrito-bowl", name: "Comal Power Bowl", category: "Specialties", price: 8.29, rating: 4.7, reviews: "2.9k", kcal: 510, badge: "", description: "Lime rice, black beans, grilled protein, corn salsa & smashed avocado.", imageKey: "img_nachos_banner", isPopular: false },
    { id: "quesadilla", name: "Toasted Quesadilla", category: "Specialties", price: 5.79, rating: 4.8, reviews: "6.3k", kcal: 490, badge: "", description: "Griddled flour tortilla stuffed with double melted cheese & smoky chili sauce.", imageKey: "img_crunch", isPopular: false },
    { id: "elote", name: "Street Corn Elote", category: "Specialties", price: 3.99, rating: 4.6, reviews: "2.4k", kcal: 310, badge: "", description: "Charred sweet corn tossed in lime mayo, cotija cheese & mild chili dust.", imageKey: "img_nachos", isPopular: false },
    { id: "nachos-grande", name: "Nachos Grande", category: "Nachos", price: 6.49, rating: 4.8, reviews: "7.1k", kcal: 680, badge: "Bestseller", description: "Stone-ground tortilla chips layered with warm queso, guac & jalapeños.", imageKey: "img_nachos", isPopular: true },
    { id: "chips-guac", name: "Chips & Guacamole", category: "Nachos", price: 3.79, rating: 4.7, reviews: "4.1k", kcal: 340, badge: "", description: "Warm salted corn chips paired with fresh hand-mashed avocado & lime.", imageKey: "img_nachos", isPopular: false },
    { id: "queso-fries", name: "Loaded Queso Fries", category: "Nachos", price: 4.99, rating: 4.6, reviews: "3.5k", kcal: 520, badge: "", description: "Spiced crisp potatoes drenched in nacho queso, pico & pickled chili.", imageKey: "img_nachos_banner", isPopular: false },
    { id: "agave-cooler", name: "Agave Lime Cooler", category: "Drinks", price: 2.79, rating: 4.9, reviews: "6.0k", kcal: 110, badge: "New", description: "Sparkling pressed lime, organic agave nectar & fresh garden mint.", imageKey: "img_cooler", isPopular: true },
    { id: "hibiscus-cooler", name: "Hibiscus Agua Fresca", category: "Drinks", price: 2.99, rating: 4.7, reviews: "2.2k", kcal: 95, badge: "", description: "Chilled jamaica flower infusion with subtle orange peel & lime.", imageKey: "img_cooler", isPopular: false },
    { id: "horchata", name: "Iced Cinnamon Horchata", category: "Drinks", price: 3.29, rating: 4.8, reviews: "3.7k", kcal: 180, badge: "", description: "Silky sweet rice milk spiced with toasted cinnamon & vanilla bean.", imageKey: "img_cooler", isPopular: false },
    { id: "churros", name: "Cinnamon Churros", category: "Desserts", price: 3.49, rating: 4.9, reviews: "5.5k", kcal: 390, badge: "", description: "Crisp fluted dough rolled in cinnamon sugar with warm dark chocolate dip.", imageKey: "img_churros", isPopular: false },
    { id: "tres-leches", name: "Tres Leches Cup", category: "Desserts", price: 4.29, rating: 4.7, reviews: "1.8k", kcal: 360, badge: "", description: "Velvety sponge soaked in three milks with whipped cream & nutmeg.", imageKey: "img_churros", isPopular: false },
    { id: "choco-taco", name: "Choco Crisp Taco", category: "Desserts", price: 3.79, rating: 4.6, reviews: "1.4k", kcal: 330, badge: "", description: "Sweet waffle shell filled with vanilla crema & dipped in dark cacao.", imageKey: "img_taco", isPopular: false },
    { id: "fiesta-combo", name: "Fiesta Combo", category: "Combos", price: 6.74, originalPrice: 7.93, rating: 4.8, reviews: "4.4k", kcal: 790, badge: "Save 15%", description: "Comal Crunch, Crunchy Taco & Agave Lime Cooler together for less.", imageKey: "img_pickup", isPopular: false },
    { id: "birria-night", name: "Birria Night", category: "Combos", price: 10.39, originalPrice: 12.99, rating: 4.9, reviews: "3.2k", kcal: 940, badge: "Save 20%", description: "Two orders of Birria Tacos with consommé, chips & hibiscus cooler.", imageKey: "img_birria", isPopular: false },
    { id: "share-box", name: "Share Box for Two", category: "Combos", price: 15.99, originalPrice: 21.32, rating: 4.9, reviews: "5.8k", kcal: 1620, badge: "Save 25%", description: "2 Five-Layer Burritos, Nachos Grande, 2 Tacos & Cinnamon Churros.", imageKey: "img_comal", isPopular: false },
    { id: "garden-combo", name: "Garden Combo", category: "Combos", price: 8.49, originalPrice: 9.99, rating: 4.7, reviews: "1.9k", kcal: 680, badge: "Save 15%", description: "Power Bowl with beans, chips & guacamole plus Agave Lime Cooler.", imageKey: "img_nachos_banner", isPopular: false }
  ] as MenuItem[],
  extras: [
    { id: "guac", name: "Guacamole", price: 1.20 },
    { id: "queso", name: "Warm queso", price: 0.80 },
    { id: "crema", name: "Lime crema", price: 0.60 },
    { id: "jalapenos", name: "Pickled jalapeños", price: 0.50 }
  ] as ExtraOption[],
  leaveOutOptions: ["Onion", "Cilantro", "Cheese", "Tomato"],
  promoCodes: [
    { code: "TACO20", label: "20% off your bag", minSpend: 10.0, type: "percent", value: 20.0, description: "Orders of $10 or more" },
    { code: "FIVEOFF", label: "$5 off your order", minSpend: 25.0, type: "fixed", value: 5.0, description: "Orders of $25 or more" },
    { code: "FREERIDE", label: "Free delivery", minSpend: 8.0, type: "delivery", value: 0.0, description: "Orders of $8 or more" }
  ] as PromoCode[],
  rewards: [
    { id: "r1", itemId: "agave-cooler", name: "Agave Lime Cooler", pointsCost: 250 },
    { id: "r2", itemId: "churros", name: "Cinnamon Churros", pointsCost: 400 },
    { id: "r3", itemId: "five-layer-burrito", name: "Five-Layer Burrito", pointsCost: 600 },
    { id: "r4", itemId: "birria-tacos", name: "Birria Tacos", pointsCost: 900 }
  ] as RewardItem[],
  stores: [
    { id: "harbor", name: "Harbor Street", address: "142 Harbor St, Downtown", distance: "800 m", hours: "Open until 11:00 PM" },
    { id: "mission", name: "Mission Yard", address: "810 Mission Ave", distance: "2.1 km", hours: "Open until 10:30 PM" },
    { id: "union", name: "Union Station", address: "22 Union Plaza, Hall B", distance: "3.4 km", hours: "Open until 10:00 PM" },
    { id: "lakeside", name: "Lakeside", address: "405 Lakeview Blvd", "distance": "5.6 km", hours: "Open until 9:30 PM" }
  ] as StoreLocation[],
  faqs: [
    { question: "How long does pickup take?", answer: "Most orders are pressed fresh and ready in 8–12 minutes." },
    { question: "Can I customize spice levels and ingredients?", answer: "Tap any dish to select Mild, Medium, or Hot, add extras, and leave out toppings." },
    { question: "How do Comalo points work?", answer: "Earn 10 points per $1 spent. Swap points in Rewards for free items." },
    { question: "Do promo codes stack?", answer: "One promo code applies per order. Combos already include up to 25% off." },
    { question: "What if something is missing from my bag?", answer: "Write to us above with your order ID and we will credit the item right away." }
  ] as FaqItem[]
};

export function getItemImage(imageKey: string): string {
  // Map to Unsplash high-res Mexican food imagery
  switch (imageKey) {
    case 'img_birria':
      return 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80';
    case 'img_burrito':
      return 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80';
    case 'img_crunch':
      return 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80';
    case 'img_nachos':
      return 'https://images.unsplash.com/photo-1582169514992-4c48a5e0d366?auto=format&fit=crop&w=800&q=80';
    case 'img_nachos_banner':
      return 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=800&q=80';
    case 'img_cooler':
      return 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80';
    case 'img_churros':
      return 'https://images.unsplash.com/photo-1624371414361-e670ffed2dcb?auto=format&fit=crop&w=800&q=80';
    case 'img_pickup':
      return 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80';
    case 'img_comal':
      return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80';
    default:
      return 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80';
  }
}
