import type { StaticImageData } from "next/image";

import heroLatte from "../assets/Images/1_ab18649fcb.webp";
import heroSpoonBeans from "../assets/Images/2_30814e758c.webp";
import heroSackBeans from "../assets/Images/3_014644cb0e.webp";
import heroPortafilter from "../assets/Images/4_29a2542df5.webp";
import heroOverhead from "../assets/Images/5_977ddd7375.webp";

import storyBarista from "../assets/Images/s1_ff49aa0279.webp";
import storyHandsBeans from "../assets/Images/6_9390b12993.webp";

import specialMorning from "../assets/Images/1_84b46fbad8.webp";
import specialIcedTrio from "../assets/Images/2_52a30c3236.webp";
import specialHappyHour from "../assets/Images/3_231d398380.webp";

import galleryEspresso from "../assets/Images/1_d6fbcbd64c.webp";
import galleryFilter from "../assets/Images/2_6dc2b69031.webp";
import galleryMorning from "../assets/Images/3_6f571a4335.webp";
import galleryPour from "../assets/Images/4_ac88b9d160.webp";
import galleryPatio from "../assets/Images/5_c22f8b81df.webp";

import avatar1 from "../assets/Images/1_abc41facf2.webp";
import avatar2 from "../assets/Images/2_dc663ada3b.webp";
import avatar3 from "../assets/Images/3_8dafa3b273.webp";
import avatar4 from "../assets/Images/4_cb4f8faf77.webp";
import avatar5 from "../assets/Images/5_8331681ba2.webp";

import menuCortado from "../assets/Images/1_a356872847.webp";
import menuDalgona from "../assets/Images/2_897ed0c422.webp";
import menuDirtyMatcha from "../assets/Images/3_6ed8426a86.webp";
import menuMochaCap from "../assets/Images/4_e7163d76d1.webp";
import menuMacchiato from "../assets/Images/5_949d905adc.webp";
import menuBrownSugar from "../assets/Images/6_b0a28f07c1.webp";
import menuHoneyLatte from "../assets/Images/7_75301bbbbf.webp";
import menuStrawberryFizz from "../assets/Images/8_be7c2d0f12.webp";
import menuColdBrew from "../assets/Images/9_5d4227ce29.webp";
import menuOatFlatWhite from "../assets/Images/10_d2e7d306ee.webp";
import menuMochaFrappe from "../assets/Images/11_d92095d233.webp";
import menuChaiLatte from "../assets/Images/12_a8302fb00c.webp";
import menuMangoSmoothie from "../assets/Images/13_869503e2f5.webp";
import menuHotChoc from "../assets/Images/14_175752a601.webp";
import menuCitrusCooler from "../assets/Images/15_b331bc51a8.webp";
import menuPineappleTea from "../assets/Images/16_76bc05c02d.webp";
import menuButterCroissant from "../assets/Images/17_a59b9edd58.webp";
import menuChocCroissant from "../assets/Images/18_147b2e555e.webp";
import menuBlueberryMuffin from "../assets/Images/19_552dd3fee6.webp";
import menuMorningBun from "../assets/Images/20_def448d016.webp";
import menuAvocadoToast from "../assets/Images/21_9548813083.webp";
import menuSourdoughMelt from "../assets/Images/22_7aa63b9546.webp";
import menuCheesecake from "../assets/Images/23_2063572b3a.webp";
import menuTiramisu from "../assets/Images/24_2615b82216.webp";

export const MENU_CATEGORIES = [
  "All",
  "Espresso & Hot",
  "Iced & Cold Brew",
  "Refreshers",
  "Bakery & Savory",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  note: string;
  price: number;
  category: Exclude<MenuCategory, "All">;
  image: StaticImageData;
  badge?: string;
}

export const HERO_SLIDES = [
  {
    id: "latte-art",
    image: heroLatte,
    eyebrow: "SMALL-BATCH ROASTERY & CAFÉ",
    script: "Slow Mornings",
    titleTop: "Crafted with",
    titleEm: "velvet crema.",
    copy: "Single-origin Ethiopian and Colombian beans roasted in-house every Tuesday, pulled at 9 bars for a syrupy, aromatic cup.",
    pouringName: "House Oat Flat White",
    pouringNotes: "Toasted hazelnut · Cocoa nibs · Silky microfoam",
    pouringTemp: "64°C · Double Ristretto",
  },
  {
    id: "portafilter",
    image: heroPortafilter,
    eyebrow: "PRECISION EXTRACTION",
    script: "Dialed Daily",
    titleTop: "Freshly ground",
    titleEm: "to order.",
    copy: "Every shot is weighed to the tenth of a gram and paired with local organic dairy or barista-grade oat milk.",
    pouringName: "Signature Espresso",
    pouringNotes: "Bergamot · Dark cherry · Brown sugar finish",
    pouringTemp: "93°C · 28s Pull",
  },
  {
    id: "roasted-beans",
    image: heroSpoonBeans,
    eyebrow: "DIRECT-TRADE ORIGINS",
    script: "From Farm to Cup",
    titleTop: "Roasted in",
    titleEm: "small batches.",
    copy: "We partner directly with high-altitude growers to highlight floral, caramel, and stone-fruit sweetness in every roast.",
    pouringName: "Yirgacheffe Pour-Over",
    pouringNotes: "Jasmine · Honeycrisp · Bright citrus",
    pouringTemp: "V60 · 3m 10s Brew",
  },
  {
    id: "origin-sack",
    image: heroSackBeans,
    eyebrow: "WHOLE BEAN PANTRY",
    script: "Take It Home",
    titleTop: "Warmth in",
    titleEm: "every bag.",
    copy: "Bring Cafe House home with freshly sealed 250g and 1kg roasts, ground to match your espresso machine, AeroPress, or French press.",
    pouringName: "Roaster's Reserve Blend",
    pouringNotes: "Milk chocolate · Roasted almond · Caramel",
    pouringTemp: "Medium-Dark · Whole Bean",
  },
  {
    id: "overhead-cup",
    image: heroOverhead,
    eyebrow: "ALL-DAY NEIGHBOURHOOD TABLE",
    script: "Stay Awhile",
    titleTop: "Good coffee.",
    titleEm: "Better company.",
    copy: "Settle into a sunlit corner with warm croissants, slow-steeped cold brew, and unhurried conversation.",
    pouringName: "Single-Origin Americano",
    pouringNotes: "Roasted cacao · Sweet cedar · Clean finish",
    pouringTemp: "Long Black · 8 oz",
  },
];

export const SPECIALS = [
  {
    tag: "MORNING RITUAL · 7 AM – 11 AM",
    title: "Morning Coffee Deal",
    description: "Pair any handcrafted espresso or filter coffee with a warm flaky almond croissant for one easy morning price.",
    priceLabel: "$10.50 Combo",
    image: specialMorning,
    targetCategory: "Bakery & Savory" as MenuCategory,
  },
  {
    tag: "CHILLED OVER CRYSTAL ICE",
    title: "Signature Iced Trio",
    description: "18-hour cold brew, velvety iced caramel latte, and ceremonial Kyoto matcha whisked over oat milk.",
    priceLabel: "From $5.75",
    image: specialIcedTrio,
    targetCategory: "Iced & Cold Brew" as MenuCategory,
  },
  {
    tag: "WEEKDAYS · 2 PM – 5 PM",
    title: "Happy Hour Specials",
    description: "20% off blended mocha frappes, iced lattes, and botanical berry spritzers every weekday afternoon.",
    priceLabel: "20% Off Afternoon",
    image: specialHappyHour,
    targetCategory: "Refreshers" as MenuCategory,
  },
];

export const COFFEE_MENU: CoffeeItem[] = [
  {
    id: "cortado",
    name: "Fluted Glass Cortado",
    description: "Equal parts double ristretto and lightly textured whole milk in a warm fluted glass.",
    note: "Bold · Balanced",
    price: 4.5,
    category: "Espresso & Hot",
    image: menuCortado,
    badge: "Barista Pick",
  },
  {
    id: "oat-flat-white",
    name: "Velvet Oat Flat White",
    description: "Silky microfoam poured over our sweet house espresso blend with notes of cocoa.",
    note: "Plant-Based",
    price: 5.25,
    category: "Espresso & Hot",
    image: menuOatFlatWhite,
    badge: "House Favorite",
  },
  {
    id: "mocha-cap",
    name: "Cocoa Stencil Cappuccino",
    description: "Rich espresso crowned with dense steamed foam and dusted with Valrhona dark cocoa.",
    note: "Rich · Creamy",
    price: 5.0,
    category: "Espresso & Hot",
    image: menuMochaCap,
  },
  {
    id: "honey-latte",
    name: "Spiced Honey Cinnamon Latte",
    description: "Wildflower honey, Ceylon cinnamon, and double espresso steamed to comforting perfection.",
    note: "Warm Spice",
    price: 5.75,
    category: "Espresso & Hot",
    image: menuHoneyLatte,
  },
  {
    id: "latte-macchiato",
    name: "Layered Latte Macchiato",
    description: "Steamed milk stained with a slow-poured espresso heart in tall café glassware.",
    note: "Smooth · Sweet",
    price: 5.25,
    category: "Espresso & Hot",
    image: menuMacchiato,
  },
  {
    id: "chai-latte",
    name: "Cardamom & Clove Chai",
    description: "Whole green cardamom, ginger, and Assam black tea simmered with velvety milk.",
    note: "Caffeine-Light",
    price: 5.5,
    category: "Espresso & Hot",
    image: menuChaiLatte,
  },
  {
    id: "hot-chocolate",
    name: "Belgian Hot Chocolate",
    description: "Melted 70% dark chocolate whisked into steamed milk and topped with soft marshmallows.",
    note: "Kid-Friendly",
    price: 5.25,
    category: "Espresso & Hot",
    image: menuHotChoc,
  },
  {
    id: "dalgona",
    name: "Whipped Dalgona Iced Coffee",
    description: "Aerate-whipped espresso crema floated over chilled milk and dark caramel drizzle.",
    note: "Velvety Foam",
    price: 6.0,
    category: "Iced & Cold Brew",
    image: menuDalgona,
    badge: "Trending",
  },
  {
    id: "dirty-matcha",
    name: "Dirty Iced Matcha",
    description: "Ceremonial Uji matcha layered with cold oat milk and a bold shot of espresso.",
    note: "Earthy · Energizing",
    price: 6.5,
    category: "Iced & Cold Brew",
    image: menuDirtyMatcha,
    badge: "Signature",
  },
  {
    id: "brown-sugar-iced",
    name: "Iced Brown Sugar Espresso",
    description: "Shaken espresso with muscovado brown sugar syrup and a cloud of cold sweet cream.",
    note: "Shaken · Sweet",
    price: 5.75,
    category: "Iced & Cold Brew",
    image: menuBrownSugar,
  },
  {
    id: "cold-brew",
    name: "18-Hour Single-Origin Cold Brew",
    description: "Slow-steeped Ethiopian beans served over crystal ice for chocolatey smoothness.",
    note: "Low Acidity",
    price: 4.95,
    category: "Iced & Cold Brew",
    image: menuColdBrew,
  },
  {
    id: "mocha-frappe",
    name: "Dark Chocolate Mocha Frappe",
    description: "Double espresso blended with dark chocolate ganache, whipped cream, and cacao nibs.",
    note: "Indulgent",
    price: 6.5,
    category: "Iced & Cold Brew",
    image: menuMochaFrappe,
  },
  {
    id: "strawberry-fizz",
    name: "Strawberry Mint Botanical Fizz",
    description: "Macerated garden strawberries, fresh mint, and sparkling spring water over ice.",
    note: "Zero-Proof",
    price: 5.5,
    category: "Refreshers",
    image: menuStrawberryFizz,
    badge: "Seasonal",
  },
  {
    id: "mango-smoothie",
    name: "Golden Mango Velvet Smoothie",
    description: "Sun-ripened Alphonso mango blended with Greek yogurt and a hint of lime zest.",
    note: "Fresh Fruit",
    price: 6.25,
    category: "Refreshers",
    image: menuMangoSmoothie,
  },
  {
    id: "citrus-cooler",
    name: "Blood Orange & Mint Cooler",
    description: "Freshly pressed Valencia oranges shaken with crushed ice and garden mint.",
    note: "Vitamin C",
    price: 5.25,
    category: "Refreshers",
    image: menuCitrusCooler,
  },
  {
    id: "pineapple-tea",
    name: "Pineapple Jasmine Iced Tea",
    description: "Cold-brewed jasmine green tea infused with charred pineapple and lemon peel.",
    note: "Crisp · Floral",
    price: 5.0,
    category: "Refreshers",
    image: menuPineappleTea,
  },
  {
    id: "butter-croissant",
    name: "French Butter Croissant",
    description: "27-layer laminated pastry baked golden every morning with cultured Normandy butter.",
    note: "Baked Fresh",
    price: 4.25,
    category: "Bakery & Savory",
    image: menuButterCroissant,
    badge: "Morning Bake",
  },
  {
    id: "choc-croissant",
    name: "Dark Chocolate Hazelnut Croissant",
    description: "Flaky croissant filled with gianduja cream and finished with dark chocolate curls.",
    note: "Warm & Gooey",
    price: 5.0,
    category: "Bakery & Savory",
    image: menuChocCroissant,
  },
  {
    id: "blueberry-muffin",
    name: "Wild Blueberry Buttermilk Muffin",
    description: "Tender buttermilk crumb bursting with wild blueberries and a sugar-crisp dome.",
    note: "House Baked",
    price: 4.0,
    category: "Bakery & Savory",
    image: menuBlueberryMuffin,
  },
  {
    id: "morning-bun",
    name: "Glazed Cardamom Morning Bun",
    description: "Swirled brioche dough brushed with vanilla bean glaze and freshly cracked cardamom.",
    note: "Spiced Sweet",
    price: 4.75,
    category: "Bakery & Savory",
    image: menuMorningBun,
  },
  {
    id: "avocado-toast",
    name: "Multigrain Avocado Toast",
    description: "Thick-cut seeded sourdough topped with fanned Haas avocado, sea salt, and lemon.",
    note: "Vegan",
    price: 9.5,
    category: "Bakery & Savory",
    image: menuAvocadoToast,
  },
  {
    id: "sourdough-melt",
    name: "Prosciutto & Gruyère Sourdough",
    description: "Artisan country loaf layered with aged Gruyère, prosciutto, tomato, and baby greens.",
    note: "Lunch Favorite",
    price: 12.5,
    category: "Bakery & Savory",
    image: menuSourdoughMelt,
  },
  {
    id: "cheesecake",
    name: "Salted Caramel Cheesecake",
    description: "Velvety baked cheesecake on a spiced biscuit crust finished with warm salted caramel.",
    note: "Afternoon Treat",
    price: 7.25,
    category: "Bakery & Savory",
    image: menuCheesecake,
  },
  {
    id: "tiramisu",
    name: "Espresso Mascarpone Tiramisu",
    description: "Savoiardi soaked in our house espresso, layered with whipped mascarpone and cocoa.",
    note: "Classic Italian",
    price: 7.5,
    category: "Bakery & Savory",
    image: menuTiramisu,
    badge: "Chef's Sweet",
  },
];

export const GALLERY_TILES = [
  {
    image: galleryEspresso,
    title: "Precision Dialed Espresso",
    subtitle: "Freshly roasted beans & calibrated grind",
    wide: true,
  },
  {
    image: galleryPour,
    title: "Microfoam Artistry",
    subtitle: "Hand-poured in speckled stoneware",
    wide: false,
  },
  {
    image: galleryFilter,
    title: "Cedar & Cinnamon Pour-Over",
    subtitle: "Slow filter brews for quiet afternoons",
    wide: false,
  },
  {
    image: galleryMorning,
    title: "Unhurried Rituals",
    subtitle: "Your daily pause at the corner bar",
    wide: false,
  },
  {
    image: galleryPatio,
    title: "Cobblestone Terrace",
    subtitle: "Sunlit marble tables & warm cushions",
    wide: true,
  },
];

export const REGULARS = [
  {
    quote: "The Velvet Oat Flat White and warm almond croissant have been my 8 AM ritual for two years straight.",
    name: "Liam Bennett",
    role: "Architect & Daily Regular",
    avatar: avatar1,
  },
  {
    quote: "Best Dirty Iced Matcha in the city. You can actually taste the quality of the Uji matcha and espresso.",
    name: "Clara Lindqvist",
    role: "Ceramicist",
    avatar: avatar2,
  },
  {
    quote: "The cobblestone patio feels like a quiet pocket of Europe. Their 18-hour cold brew is unbeatable.",
    name: "Mateo Alvarez",
    role: "Product Designer",
    avatar: avatar3,
  },
  {
    quote: "Every pastry comes out of the oven flaky and fragrant. The cardamom morning bun is pure magic.",
    name: "Hannah Novak",
    role: "Bookshop Owner",
    avatar: avatar4,
  },
  {
    quote: "Friendly baristas who remember your grind size and roast preference. It truly feels like a second home.",
    name: "Devon Brooks",
    role: "Music Producer",
    avatar: avatar5,
  },
];

export { storyBarista, storyHandsBeans };
