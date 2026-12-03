export interface MenuCategory {
  id: string;
  title: string;
  tagline: string;
  image: string;
  sampleItems: {
    name: string;
    note: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interiors' | 'Rooftop' | 'Food' | 'Mocktails' | 'VIP Lounge' | 'Live Kitchen';
  image: string;
  aspect: 'tall' | 'wide' | 'square';
}

export const BRAND_CONFIG = {
  name: 'FTT Cafe & Restaurants',
  shortName: 'FTT',
  tagline: 'Experience More Than Just Dining',
  city: 'Bhubaneswar, Odisha, India',
  logoPath: 'images/logo.png',
  contact: {
    address:
      'Plot No, GA, 321/2107, Neeladri Vihar, Chandrasekharpur, Bhubaneswar, Odisha 751021',
    phoneDisplay: '092373 81596',
    phoneHref: '09237381596',
    whatsappNumber: '919237381596',
    email: 'contact@fttcaferestaurants.example',
    hours: 'Opening Hours — To Be Updated',
    mapsQuery:
      'Plot No GA 321/2107, Neeladri Vihar, Chandrasekharpur, Bhubaneswar, Odisha 751021',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

export const FULL_MENU_IMAGES = [
  { id: 'menu-01', title: 'Menu Page 1', src: 'images/menu/menu-01.png' },
  { id: 'menu-02', title: 'Menu Page 2', src: 'images/menu/menu-02.png' },
  { id: 'menu-03', title: 'Menu Page 3', src: 'images/menu/menu-03.png' },
  { id: 'menu-04', title: 'Menu Page 4', src: 'images/menu/menu-04.png' },
  { id: 'menu-05', title: 'Menu Page 5', src: 'images/menu/menu-05.png' },
  { id: 'menu-06', title: 'Menu Page 6', src: 'images/menu/menu-06.png' },
  { id: 'menu-07', title: 'Menu Page 7', src: 'images/menu/menu-07.png' },
  { id: 'menu-08', title: 'Menu Page 8', src: 'images/menu/menu-08.png' },
  { id: 'menu-09', title: 'Menu Page 9', src: 'images/menu/menu-09.png' },
  { id: 'menu-10', title: 'Menu Page 10', src: 'images/menu/menu-10.png' },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    title: 'Starters',
    tagline: 'Crisp, aromatic small plates to awaken the palate.',
    image: 'images/food-burgers-starters.jpg',
    sampleItems: [
      { name: 'Sample Starter Selection A', note: 'Editable placeholder — add official starter name & description' },
      { name: 'Sample Starter Selection B', note: 'Editable placeholder — add official starter name & description' },
      { name: 'Sample Starter Selection C', note: 'Editable placeholder — add official starter name & description' },
    ],
  },
  {
    id: 'main-course',
    title: 'Main Course',
    tagline: 'Signature entrées crafted with precision and warmth.',
    image: 'images/hero-dish.jpg',
    sampleItems: [
      { name: 'Sample Main Course A', note: 'Editable placeholder — add official entrée details' },
      { name: 'Sample Main Course B', note: 'Editable placeholder — add official entrée details' },
      { name: 'Sample Main Course C', note: 'Editable placeholder — add official entrée details' },
    ],
  },
  {
    id: 'continental',
    title: 'Continental',
    tagline: 'Contemporary European-inspired plates and café classics.',
    image: 'images/hero-dish.jpg',
    sampleItems: [
      { name: 'Sample Continental Dish A', note: 'Editable placeholder — add official continental dish' },
      { name: 'Sample Continental Dish B', note: 'Editable placeholder — add official continental dish' },
      { name: 'Sample Continental Dish C', note: 'Editable placeholder — add official continental dish' },
    ],
  },
  {
    id: 'indian-cuisine',
    title: 'Indian Cuisine',
    tagline: 'Rich regional spices, slow-simmered gravies, and tandoor craft.',
    image: 'images/food-indian.jpg',
    sampleItems: [
      { name: 'Sample Indian Specialty A', note: 'Editable placeholder — add official Indian dish' },
      { name: 'Sample Indian Specialty B', note: 'Editable placeholder — add official Indian dish' },
      { name: 'Sample Indian Specialty C', note: 'Editable placeholder — add official Indian dish' },
    ],
  },
  {
    id: 'pizza-pasta',
    title: 'Pizza & Pasta',
    tagline: 'Hand-stretched crusts and al dente artisanal pastas.',
    image: 'images/food-pizza-pasta.jpg',
    sampleItems: [
      { name: 'Sample Pizza / Pasta A', note: 'Editable placeholder — add official pizza or pasta' },
      { name: 'Sample Pizza / Pasta B', note: 'Editable placeholder — add official pizza or pasta' },
      { name: 'Sample Pizza / Pasta C', note: 'Editable placeholder — add official pizza or pasta' },
    ],
  },
  {
    id: 'burgers-sandwiches',
    title: 'Burgers & Sandwiches',
    tagline: 'Gourmet stacked brioche burgers and café-style toasted creations.',
    image: 'images/food-burgers-starters.jpg',
    sampleItems: [
      { name: 'Sample Burger / Sandwich A', note: 'Editable placeholder — add official burger or sandwich' },
      { name: 'Sample Burger / Sandwich B', note: 'Editable placeholder — add official burger or sandwich' },
      { name: 'Sample Burger / Sandwich C', note: 'Editable placeholder — add official burger or sandwich' },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    tagline: 'Indulgent patisserie finishes to sweeten the evening.',
    image: 'images/food-desserts.jpg',
    sampleItems: [
      { name: 'Sample Dessert A', note: 'Editable placeholder — add official dessert' },
      { name: 'Sample Dessert B', note: 'Editable placeholder — add official dessert' },
      { name: 'Sample Dessert C', note: 'Editable placeholder — add official dessert' },
    ],
  },
  {
    id: 'signature-mocktails',
    title: 'Signature Mocktails',
    tagline: 'Handcrafted botanical, citrus, and spiced zero-proof elixirs.',
    image: 'images/signature-mocktails.jpg',
    sampleItems: [
      { name: 'Sample Mocktail A', note: 'Editable placeholder — add official mocktail' },
      { name: 'Sample Mocktail B', note: 'Editable placeholder — add official mocktail' },
      { name: 'Sample Mocktail C', note: 'Editable placeholder — add official mocktail' },
    ],
  },
];

export const SPECIAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'premium-dining',
    title: 'Premium Dining',
    subtitle: 'Refined Culinary Craft',
    description:
      'An intimate dining room bathed in warm amber light, tailored for unhurried conversations and elevated courses.',
    image: 'images/raw/ftt-dining-hall.png',
  },
  {
    id: 'rooftop-vibes',
    title: 'Rooftop Vibes',
    subtitle: 'Open-Air Evening Escape',
    description:
      'Dine beneath the Bhubaneswar sky amidst lantern-lit greenery, gentle breezes, and curated evening ambiance.',
    image: 'images/raw/ftt-rooftop.png',
  },
  {
    id: 'mocktail-bar',
    title: 'Mocktail Bar',
    subtitle: 'Botanical & Citrus Alchemy',
    description:
      'Artisanal zero-proof creations shaken fresh with house infusions, aromatic herbs, and crisp garnishes.',
    image: 'images/signature-mocktails.jpg',
  },
  {
    id: 'vip-lounge',
    title: 'Exclusive VIP Lounge',
    subtitle: 'Private Comfort & Discretion',
    description:
      'Plush seating, vibrant artful decor, and bespoke hospitality for celebrations and executive gatherings.',
    image: 'images/raw/ftt-lounge.png',
  },
  {
    id: 'live-kitchen',
    title: 'Live Kitchen',
    subtitle: 'Culinary Theatre Up Close',
    description:
      'Watch our chefs sear, plate, and finish dishes to order behind our glass-walled live kitchen & bar pass.',
    image: 'images/raw/ftt-bar-kitchen.png',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'FTT Main Dining Sanctuary',
    category: 'Interiors',
    image: 'images/raw/ftt-interior.png',
    aspect: 'tall',
  },
  {
    id: 'g2',
    title: 'FTT Twilight Rooftop Lounge',
    category: 'Rooftop',
    image: 'images/raw/ftt-rooftop.png',
    aspect: 'wide',
  },
  {
    id: 'g3',
    title: 'Biryani & Wood-Fired Pizza Spread',
    category: 'Food',
    image: 'images/raw/ftt-food.png',
    aspect: 'square',
  },
  {
    id: 'g4',
    title: 'Handcrafted Botanical Mocktails',
    category: 'Mocktails',
    image: 'images/signature-mocktails.jpg',
    aspect: 'tall',
  },
  {
    id: 'g5',
    title: 'Artistic Lounge & Chandeliers',
    category: 'VIP Lounge',
    image: 'images/raw/ftt-lounge.png',
    aspect: 'wide',
  },
  {
    id: 'g6',
    title: 'Mocktail Bar & Glass Live Kitchen',
    category: 'Live Kitchen',
    image: 'images/raw/ftt-bar-kitchen.png',
    aspect: 'square',
  },
  {
    id: 'g7',
    title: 'Patio & Courtyard Seating',
    category: 'Interiors',
    image: 'images/raw/ftt-courtyard.png',
    aspect: 'wide',
  },
  {
    id: 'g8',
    title: 'Chandelier Dining Hall',
    category: 'Interiors',
    image: 'images/raw/ftt-dining-hall.png',
    aspect: 'square',
  },
  {
    id: 'g9',
    title: 'Artisanal Patisserie Finish',
    category: 'Food',
    image: 'images/food-desserts.jpg',
    aspect: 'tall',
  },
];
