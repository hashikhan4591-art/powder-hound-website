export type Product = {
  id: number;
  slug: string;
  name: string;
  category: "tshirts" | "longsleeve" | "hoodies";
  price: number;
  compareAt?: number | null;
  description: string;
  image: string;
  altImage?: string | null;
  colors: string[];
  sizes: string[];
  badge?: string | null;
  stock: number;
  featured: boolean;
};

const IMG = {
  tee1: "https://images.pexels.com/photos/8148577/pexels-photo-8148577.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee2: "https://images.pexels.com/photos/20669538/pexels-photo-20669538.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee3: "https://images.pexels.com/photos/36392069/pexels-photo-36392069.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee4: "https://images.pexels.com/photos/9594692/pexels-photo-9594692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee5: "https://images.pexels.com/photos/37704838/pexels-photo-37704838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee6: "https://images.pexels.com/photos/37704850/pexels-photo-37704850.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee7: "https://images.pexels.com/photos/9558766/pexels-photo-9558766.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee8: "https://images.pexels.com/photos/8217291/pexels-photo-8217291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee9: "https://images.pexels.com/photos/18186107/pexels-photo-18186107.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tee10: "https://images.pexels.com/photos/9558699/pexels-photo-9558699.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood1: "https://images.pexels.com/photos/7455689/pexels-photo-7455689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood2: "https://images.pexels.com/photos/18097719/pexels-photo-18097719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood3: "https://images.pexels.com/photos/14417531/pexels-photo-14417531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood4: "https://images.pexels.com/photos/3353471/pexels-photo-3353471.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood5: "https://images.pexels.com/photos/3253490/pexels-photo-3253490.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood6: "https://images.pexels.com/photos/19225018/pexels-photo-19225018.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood7: "https://images.pexels.com/photos/19982386/pexels-photo-19982386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood8: "https://images.pexels.com/photos/33340357/pexels-photo-33340357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood9: "https://images.pexels.com/photos/40106570/pexels-photo-40106570.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hood10: "https://images.pexels.com/photos/38043616/pexels-photo-38043616.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
};

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLORS = ["Chalk White", "Aubergine", "Coral", "Acid Lime", "Lavender", "Charcoal"];

export const FALLBACK_PRODUCTS: Product[] = [
  { id: 1, slug: "deep-line-tee", name: "Deep Line Tee", category: "tshirts", price: 42, compareAt: 52, description: "Heavyweight 240gsm organic cotton with a boxy streetwear cut. Chest hit in acid lime, back print of a hand-drawn fall line. Pre-shrunk, garment-dyed for that lived-in feel.", image: IMG.tee1, altImage: IMG.tee2, colors: ["Chalk White", "Aubergine", "Charcoal"], sizes: SIZES, badge: "BESTSELLER", stock: 34, featured: true },
  { id: 2, slug: "powder-hound-tee", name: "Powder Hound Tee", category: "tshirts", price: 38, description: "Our signature hound graphic, screen-printed in coral on chalk. Soft-hand print, ribbed collar that keeps its shape wash after wash.", image: IMG.tee2, altImage: IMG.tee5, colors: ["Chalk White", "Lavender", "Acid Lime"], sizes: SIZES, badge: "NEW", stock: 48, featured: true },
  { id: 3, slug: "coral-drop-tee", name: "Coral Drop Tee", category: "tshirts", price: 40, description: "Sun-faded coral dye with a tonal mountain topo print. Relaxed drop shoulder, perfect for layering under a shell or over a thermal.", image: IMG.tee3, altImage: IMG.tee1, colors: ["Coral", "Chalk White"], sizes: SIZES, stock: 22, featured: false },
  { id: 4, slug: "alpine-ash-tee", name: "Alpine Ash Tee", category: "tshirts", price: 36, description: "Washed ash grey with a minimal peak outline. 220gsm combed cotton, side-seamed for a clean drape.", image: IMG.tee4, altImage: IMG.tee9, colors: ["Charcoal", "Chalk White"], sizes: SIZES, stock: 41, featured: false },
  { id: 5, slug: "chalk-flatlay-tee", name: "Chalk Flatlay Tee", category: "tshirts", price: 38, description: "Clean chalk white staple with a small embroidered hound on the chest. Garment-washed for zero shrinkage.", image: IMG.tee5, altImage: IMG.tee6, colors: ["Chalk White", "Aubergine"], sizes: SIZES, badge: "NEW", stock: 60, featured: true },
  { id: 6, slug: "wood-hanger-tee", name: "Wood Hanger Tee", category: "tshirts", price: 39, description: "Warm white heavy tee with a back yoke detail and woven label. Built to outlast trends — and seasons.", image: IMG.tee6, altImage: IMG.tee5, colors: ["Chalk White", "Lavender"], sizes: SIZES, stock: 27, featured: false },
  { id: 7, slug: "midnight-run-tee", name: "Midnight Run Tee", category: "tshirts", price: 44, compareAt: 54, description: "Blacked-out tee with reflective lavender print that pops under headlamp light. 240gsm, boxy fit.", image: IMG.tee7, altImage: IMG.tee8, colors: ["Charcoal", "Aubergine"], sizes: SIZES, badge: "LIMITED", stock: 12, featured: true },
  { id: 8, slug: "studio-white-tee", name: "Studio White Tee", category: "tshirts", price: 35, description: "The perfect white tee, cut slightly cropped with a dropped hem. Pre-washed for that broken-in softness from day one.", image: IMG.tee8, altImage: IMG.tee2, colors: ["Chalk White"], sizes: SIZES, stock: 55, featured: false },
  { id: 9, slug: "branch-hang-tee", name: "Branch Hang Tee", category: "tshirts", price: 37, description: "Stone-washed grey with a distressed powder-spray graphic. Each print is slightly unique — no two are identical.", image: IMG.tee9, altImage: IMG.tee4, colors: ["Charcoal", "Chalk White"], sizes: SIZES, stock: 19, featured: false },
  { id: 10, slug: "sunset-rack-tee", name: "Sunset Rack Tee", category: "tshirts", price: 41, description: "Faded sunset orange with a vintage wash. Puff print logo that you can feel. Limited dye batch.", image: IMG.tee10, altImage: IMG.tee3, colors: ["Coral", "Acid Lime"], sizes: SIZES, badge: "LIMITED", stock: 8, featured: false },
  { id: 11, slug: "carve-long-sleeve", name: "Carve Long Sleeve", category: "longsleeve", price: 54, description: "Long-sleeve thermal-weight tee with a full fall-line graphic down the sleeve. Thumbhole cuffs for layering under a shell.", image: IMG.tee10, altImage: IMG.tee1, colors: ["Chalk White", "Charcoal", "Aubergine"], sizes: SIZES, badge: "BESTSELLER", stock: 30, featured: true },
  { id: 12, slug: "first-chair-long", name: "First Chair Long Sleeve", category: "longsleeve", price: 52, description: "Early-morning energy. Acid lime chest print on aubergine. Ribbed cuffs, 260gsm interlock cotton.", image: IMG.tee1, altImage: IMG.tee10, colors: ["Aubergine", "Chalk White"], sizes: SIZES, stock: 24, featured: false },
  { id: 13, slug: "tree-run-long", name: "Tree Run Long Sleeve", category: "longsleeve", price: 56, description: "Forest-inspired print with tonal lavender ink. Moisture-wicking blend keeps you dry from lift to après.", image: IMG.tee4, altImage: IMG.tee9, colors: ["Charcoal", "Lavender"], sizes: SIZES, badge: "NEW", stock: 18, featured: true },
  { id: 14, slug: "night-ski-long", name: "Night Ski Long Sleeve", category: "longsleeve", price: 58, compareAt: 68, description: "Reflective print that lights up at night. Black base with coral accents. Built for night sessions and city laps.", image: IMG.tee7, altImage: IMG.tee3, colors: ["Charcoal", "Aubergine"], sizes: SIZES, stock: 15, featured: false },
  { id: 15, slug: "corduroy-long", name: "Corduroy Long Sleeve", category: "longsleeve", price: 55, description: "Named for fresh corduroy at dawn. Brushed fleece interior, tonal embroidery, relaxed fit.", image: IMG.tee3, altImage: IMG.tee10, colors: ["Coral", "Chalk White"], sizes: SIZES, stock: 26, featured: false },
  { id: 16, slug: "summit-push-long", name: "Summit Push Long Sleeve", category: "longsleeve", price: 53, description: "Summit elevation print down the back. 240gsm heavyweight with reinforced shoulders.", image: IMG.tee2, altImage: IMG.tee6, colors: ["Chalk White", "Acid Lime"], sizes: SIZES, stock: 33, featured: false },
  { id: 17, slug: "powder-stash-long", name: "Powder Stash Long Sleeve", category: "longsleeve", price: 57, description: "Hidden stash pocket on the sleeve for lift pass or cards. Lavender print on chalk. Functional streetwear.", image: IMG.tee5, altImage: IMG.tee8, colors: ["Chalk White", "Lavender"], sizes: SIZES, badge: "NEW", stock: 21, featured: true },
  { id: 18, slug: "backcountry-long", name: "Backcountry Long Sleeve", category: "longsleeve", price: 59, description: "Merino-blend long sleeve that regulates temperature on the skin track and looks clean in town.", image: IMG.tee9, altImage: IMG.tee4, colors: ["Charcoal", "Aubergine"], sizes: SIZES, stock: 14, featured: false },
  { id: 19, slug: "après-long", name: "Après Long Sleeve", category: "longsleeve", price: 51, description: "Post-ski comfort. Ultra-soft brushed cotton with a small après graphic. Your new fireside favorite.", image: IMG.tee6, altImage: IMG.tee5, colors: ["Chalk White", "Coral"], sizes: SIZES, stock: 38, featured: false },
  { id: 20, slug: "ridge-line-long", name: "Ridge Line Long Sleeve", category: "longsleeve", price: 54, description: "Ridge silhouette wrapping around the torso. Aubergine base with chalk print. Limited run.", image: IMG.tee1, altImage: IMG.tee7, colors: ["Aubergine", "Charcoal"], sizes: SIZES, badge: "LIMITED", stock: 9, featured: false },
  { id: 21, slug: "deep-powder-hoodie", name: "Deep Powder Hoodie", category: "hoodies", price: 88, compareAt: 108, description: "400gsm brushed fleece hoodie with a double-lined hood and kangaroo pocket. Oversized hound back print in coral. The one everyone asks about.", image: IMG.hood1, altImage: IMG.hood2, colors: ["Charcoal", "Aubergine", "Chalk White"], sizes: SIZES, badge: "BESTSELLER", stock: 28, featured: true },
  { id: 22, slug: "aubergine-hound-hoodie", name: "Aubergine Hound Hoodie", category: "hoodies", price: 84, description: "Deep aubergine fleece with acid lime drawcords and a tonal chest embroidery. Heavyweight, boxy, unisex.", image: IMG.hood2, altImage: IMG.hood1, colors: ["Aubergine", "Charcoal"], sizes: SIZES, badge: "NEW", stock: 36, featured: true },
  { id: 23, slug: "night-street-hoodie", name: "Night Street Hoodie", category: "hoodies", price: 82, description: "Blacked-out hoodie with reflective lavender print. Ribbed side gussets for mobility. 380gsm loopback fleece.", image: IMG.hood3, altImage: IMG.hood6, colors: ["Charcoal", "Aubergine"], sizes: SIZES, stock: 25, featured: false },
  { id: 24, slug: "williamsburg-hoodie", name: "Williamsburg Hoodie", category: "hoodies", price: 86, description: "Washed charcoal with a vintage mountain graphic. Garment-dyed for a faded, broken-in look from day one.", image: IMG.hood4, altImage: IMG.hood7, colors: ["Charcoal", "Chalk White"], sizes: SIZES, stock: 20, featured: false },
  { id: 25, slug: "orange-alert-hoodie", name: "Orange Alert Hoodie", category: "hoodies", price: 80, description: "Safety-orange fleece that pops against snow and city alike. Small chest logo, big back statement.", image: IMG.hood5, altImage: IMG.hood4, colors: ["Coral", "Charcoal"], sizes: SIZES, badge: "LIMITED", stock: 11, featured: false },
  { id: 26, slug: "fence-line-hoodie", name: "Fence Line Hoodie", category: "hoodies", price: 85, description: "Olive-charcoal hoodie with a tonal topographic print. Double-lined hood, hidden phone pocket.", image: IMG.hood6, altImage: IMG.hood3, colors: ["Charcoal", "Aubergine"], sizes: SIZES, stock: 17, featured: false },
  { id: 27, slug: "city-lap-hoodie", name: "City Lap Hoodie", category: "hoodies", price: 83, description: "Street-ready hoodie with a minimal peak logo. Brushed interior, ribbed cuffs, relaxed drop-shoulder fit.", image: IMG.hood7, altImage: IMG.hood4, colors: ["Charcoal", "Chalk White", "Lavender"], sizes: SIZES, badge: "NEW", stock: 42, featured: true },
  { id: 28, slug: "empty-street-hoodie", name: "Empty Street Hoodie", category: "hoodies", price: 81, description: "Stone-washed grey hoodie with a large back graphic. Pre-shrunk, side-seamed, unisex boxy cut.", image: IMG.hood8, altImage: IMG.hood7, colors: ["Charcoal", "Chalk White"], sizes: SIZES, stock: 23, featured: false },
  { id: 29, slug: "cap-and-hood-hoodie", name: "Cap & Hood Hoodie", category: "hoodies", price: 87, description: "Layer-ready hoodie designed to wear over a cap. Adjustable hood with metal eyelets, kangaroo pocket.", image: IMG.hood9, altImage: IMG.hood2, colors: ["Charcoal", "Aubergine", "Coral"], sizes: SIZES, stock: 19, featured: false },
  { id: 30, slug: "gold-pendant-hoodie", name: "Gold Pendant Hoodie", category: "hoodies", price: 89, compareAt: 99, description: "Premium heavyweight hoodie with a gold-foil hound emblem. Limited foil batch — when it's gone, it's gone.", image: IMG.hood10, altImage: IMG.hood1, colors: ["Charcoal", "Aubergine"], sizes: SIZES, badge: "LIMITED", stock: 7, featured: true },
  { id: 31, slug: "lavender-haze-tee", name: "Lavender Haze Tee", category: "tshirts", price: 40, description: "Soft lavender dye with a tonal haze graphic. 220gsm, relaxed fit, garment-dyed.", image: IMG.tee5, altImage: IMG.tee6, colors: ["Lavender", "Chalk White"], sizes: SIZES, stock: 29, featured: false },
  { id: 32, slug: "acid-wash-tee", name: "Acid Wash Tee", category: "tshirts", price: 43, description: "Acid lime wash with a cracked powder graphic. Each wash is unique. Heavyweight 240gsm.", image: IMG.tee3, altImage: IMG.tee1, colors: ["Acid Lime", "Chalk White"], sizes: SIZES, badge: "NEW", stock: 16, featured: false },
  { id: 33, slug: "summit-tee", name: "Summit Tee", category: "tshirts", price: 39, description: "Summit elevation list printed down the sleeve. Chalk white base, aubergine ink. Boxy streetwear cut.", image: IMG.tee2, altImage: IMG.tee5, colors: ["Chalk White", "Aubergine"], sizes: SIZES, stock: 31, featured: false },
  { id: 34, slug: "storm-chaser-hoodie", name: "Storm Chaser Hoodie", category: "hoodies", price: 92, description: "Storm-proof inspired hoodie with a water-resistant finish. Reflective storm graphic, 420gsm fleece.", image: IMG.hood3, altImage: IMG.hood6, colors: ["Charcoal", "Aubergine"], sizes: SIZES, badge: "BESTSELLER", stock: 13, featured: true },
  { id: 35, slug: "first-light-long", name: "First Light Long Sleeve", category: "longsleeve", price: 55, description: "Dawn gradient print on chalk. Thermal-weight 260gsm with a soft brushed interior.", image: IMG.tee6, altImage: IMG.tee5, colors: ["Chalk White", "Lavender", "Coral"], sizes: SIZES, stock: 22, featured: false },
  { id: 36, slug: "hound-legacy-hoodie", name: "Hound Legacy Hoodie", category: "hoodies", price: 95, description: "Our legacy piece. Chenille hound patch, double-lined hood, 420gsm. The hoodie that started it all.", image: IMG.hood10, altImage: IMG.hood9, colors: ["Aubergine", "Charcoal", "Chalk White"], sizes: SIZES, badge: "BESTSELLER", stock: 10, featured: true },
];

export const CATEGORY_LABELS: Record<string, string> = {
  tshirts: "T-Shirts",
  longsleeve: "Long Sleeves",
  hoodies: "Hoodies",
};

export const COLOR_HEX: Record<string, string> = {
  "Chalk White": "#F6F0E7",
  Aubergine: "#35152F",
  Coral: "#FF5263",
  "Acid Lime": "#D8ED55",
  Lavender: "#D9C8F2",
  Charcoal: "#2b2b2b",
};
