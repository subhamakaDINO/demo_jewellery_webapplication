import type {
  Collection,
  Consultant,
  Product,
  StoreLocation,
  Testimonial,
} from "@/types";

export const BRAND = {
  name: "AURELIA",
  tagline: "Crafted for Forever.",
  description:
    "Experience handcrafted luxury jewellery designed to celebrate life's finest moments.",
  email: "atelier@aurelia.jewellery",
  phone: "+91 98765 43210",
  whatsapp: "+919876543210",
  url: "https://aurelia.jewellery",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/collections/engagement", label: "Engagement" },
  { href: "/collections/wedding", label: "Wedding" },
  { href: "/collections/necklaces", label: "Necklaces" },
  { href: "/collections/bracelets", label: "Bracelets" },
  { href: "/about", label: "About" },
  { href: "/custom", label: "Custom Jewellery" },
  { href: "/appointment", label: "Appointment" },
  { href: "/contact", label: "Contact" },
] as const;

export const COLLECTIONS: Collection[] = [
  {
    id: "1",
    slug: "diamond",
    name: "Diamond",
    description: "Exceptional brilliance, eternal fire.",
    image:
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=80",
    productCount: 48,
  },
  {
    id: "2",
    slug: "gold",
    name: "Gold",
    description: "Warm radiance in every curve.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80",
    productCount: 62,
  },
  {
    id: "3",
    slug: "wedding",
    name: "Wedding",
    description: "Vows sealed in precious metal.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80",
    productCount: 36,
  },
  {
    id: "4",
    slug: "engagement",
    name: "Engagement",
    description: "The beginning of forever.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=80",
    productCount: 41,
  },
  {
    id: "5",
    slug: "bracelets",
    name: "Bracelets",
    description: "Grace for the wrist.",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200&q=80",
    productCount: 33,
  },
  {
    id: "6",
    slug: "necklaces",
    name: "Necklaces",
    description: "Sculptural elegance at the décolleté.",
    image:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&q=80",
    productCount: 39,
  },
  {
    id: "7",
    slug: "rings",
    name: "Rings",
    description: "Circles of devotion.",
    image:
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=80",
    productCount: 55,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "eternelle-solitaire-ring",
    name: "Éternelle Solitaire Ring",
    description:
      "A flawless round brilliant diamond set in hand-polished platinum. The Éternelle solitaire embodies quiet grandeur — a single stone held by a claw of architectural precision, designed to catch light from every angle.",
    shortDescription: "Platinum solitaire with exceptional fire.",
    price: 485000,
    compareAtPrice: 520000,
    currency: "INR",
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80",
    ],
    category: "rings",
    collection: "engagement",
    metal: "platinum",
    purity: "950",
    weight: 4.2,
    weightUnit: "g",
    stone: "Natural Diamond",
    stoneCarat: 1.5,
    certificate: "IGI Certified",
    availability: "in_stock",
    dimensions: "Ring size 6–12",
    tags: ["solitaire", "engagement", "platinum"],
    featured: true,
    engravingAvailable: true,
    rating: 4.9,
    reviewCount: 128,
    sku: "AUR-RNG-001",
  },
  {
    id: "p2",
    slug: "lumiere-diamond-necklace",
    name: "Lumière Diamond Necklace",
    description:
      "Cascading diamonds set in 18K white gold, engineered to move with the body. Each stone is hand-selected for colour and clarity, creating a constellation of light along the collarbone.",
    shortDescription: "Cascading diamond necklace in white gold.",
    price: 875000,
    currency: "INR",
    images: [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=80",
    ],
    category: "necklaces",
    collection: "diamond",
    metal: "white_gold",
    purity: "18K",
    weight: 18.6,
    weightUnit: "g",
    stone: "Natural Diamonds",
    stoneCarat: 3.2,
    certificate: "GIA Certified",
    availability: "made_to_order",
    tags: ["necklace", "diamond", "bridal"],
    featured: true,
    limitedEdition: true,
    rating: 5,
    reviewCount: 42,
    sku: "AUR-NCK-002",
  },
  {
    id: "p3",
    slug: "or-royale-bracelet",
    name: "Or Royale Bracelet",
    description:
      "A sculptural cuff in 22K gold, inspired by classical Indian temple jewellery reinterpreted for the modern wardrobe. Soft hammered texture meets mirror-polished edges.",
    shortDescription: "22K sculptural gold cuff.",
    price: 245000,
    currency: "INR",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80",
    ],
    category: "bracelets",
    collection: "gold",
    metal: "gold",
    purity: "22K",
    weight: 32.4,
    weightUnit: "g",
    certificate: "BIS Hallmarked",
    availability: "in_stock",
    tags: ["bracelet", "gold", "cuff"],
    featured: true,
    rating: 4.8,
    reviewCount: 67,
    sku: "AUR-BRC-003",
  },
  {
    id: "p5",
    slug: "promesse-wedding-band",
    name: "Promesse Wedding Band",
    description:
      "A classic wedding band in 18K yellow gold with a subtle brushed finish. Comfort-fit interior. Available as a matched pair with complementary widths.",
    shortDescription: "Comfort-fit 18K wedding band.",
    price: 68500,
    currency: "INR",
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80",
    ],
    category: "rings",
    collection: "wedding",
    metal: "gold",
    purity: "18K",
    weight: 5.8,
    weightUnit: "g",
    certificate: "BIS Hallmarked",
    availability: "in_stock",
    tags: ["wedding", "band", "gold"],
    featured: true,
    engravingAvailable: true,
    rating: 4.7,
    reviewCount: 203,
    sku: "AUR-RNG-005",
  },
  {
    id: "p6",
    slug: "aurora-tennis-bracelet",
    name: "Aurora Tennis Bracelet",
    description:
      "A continuous line of brilliant-cut diamonds in 18K white gold. Secure box clasp with figure-eight safety. Designed for everyday elegance and evening radiance.",
    shortDescription: "Diamond tennis bracelet, white gold.",
    price: 625000,
    currency: "INR",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=80",
    ],
    category: "bracelets",
    collection: "diamond",
    metal: "white_gold",
    purity: "18K",
    weight: 14.2,
    weightUnit: "g",
    stone: "Natural Diamonds",
    stoneCarat: 5.0,
    certificate: "IGI Certified",
    availability: "in_stock",
    tags: ["tennis", "diamond", "bracelet"],
    featured: true,
    rating: 4.9,
    reviewCount: 88,
    sku: "AUR-BRC-006",
  },
  {
    id: "p7",
    slug: "velours-pearl-earrings",
    name: "Velours Pearl Earrings",
    description:
      "South Sea pearls suspended from diamond-set 18K gold posts. Soft lustre meets precise geometry — a study in quiet luxury.",
    shortDescription: "South Sea pearl drop earrings.",
    price: 185000,
    currency: "INR",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&q=80",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200&q=80",
    ],
    category: "earrings",
    collection: "diamond",
    metal: "gold",
    purity: "18K",
    weight: 6.4,
    weightUnit: "g",
    stone: "South Sea Pearl & Diamond",
    certificate: "GIA Pearl Report",
    availability: "in_stock",
    tags: ["earrings", "pearl", "diamond"],
    featured: false,
    rating: 4.8,
    reviewCount: 54,
    sku: "AUR-EAR-007",
  },
  {
    id: "p8",
    slug: "heritage-temple-necklace",
    name: "Heritage Temple Necklace",
    description:
      "A contemporary interpretation of South Indian temple jewellery in 22K gold. Intricate openwork, antique finish, and gemstone accents. Made to order by master karigars.",
    shortDescription: "22K heritage temple necklace.",
    price: 945000,
    currency: "INR",
    images: [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80",
    ],
    category: "necklaces",
    collection: "wedding",
    metal: "gold",
    purity: "22K",
    weight: 68.5,
    weightUnit: "g",
    stone: "Rubies & Emeralds",
    certificate: "BIS Hallmarked",
    availability: "made_to_order",
    tags: ["temple", "bridal", "heritage"],
    featured: true,
    rating: 5,
    reviewCount: 31,
    sku: "AUR-NCK-008",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ananya Mehta",
    location: "Mumbai",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
    quote:
      "The Éternelle ring was more than jewellery — it was the beginning of our forever. The atelier experience felt like Cartier, but deeply personal.",
  },
  {
    id: "t2",
    name: "Rahul & Priya Sharma",
    location: "Delhi",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
    quote:
      "From CAD to delivery, every step was cinematic. Our wedding set arrived in packaging so beautiful we almost didn't open it.",
  },
  {
    id: "t3",
    name: "Isabelle Laurent",
    location: "Paris",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    rating: 5,
    quote:
      "Aurelia understands restraint. The Lumière necklace is the most refined piece I own — quiet, luminous, unforgettable.",
  },
];

export const CRAFTSMANSHIP_STEPS = [
  {
    step: "01",
    title: "Design",
    description: "Hand sketches and mood studies that capture emotion before form.",
  },
  {
    step: "02",
    title: "CAD",
    description: "Precision modelling that translates vision into millimetric truth.",
  },
  {
    step: "03",
    title: "Crafting",
    description: "Master artisans shape metal with techniques refined over generations.",
  },
  {
    step: "04",
    title: "Stone Setting",
    description: "Each gem placed by hand for maximum light return and security.",
  },
  {
    step: "05",
    title: "Polishing",
    description: "Mirror finishes and soft satin textures applied with obsessive care.",
  },
  {
    step: "06",
    title: "Certification",
    description: "Independent grading and hallmarking for absolute assurance.",
  },
  {
    step: "07",
    title: "Delivery",
    description: "White-glove packaging and discreet worldwide shipping.",
  },
] as const;

export const WHY_CHOOSE = [
  {
    title: "Lifetime Warranty",
    description: "Craftsmanship guaranteed for life.",
  },
  {
    title: "Certified Diamonds",
    description: "IGI, GIA & SGL graded stones.",
  },
  {
    title: "Hallmarked Gold",
    description: "BIS hallmark on every gold piece.",
  },
  {
    title: "Worldwide Shipping",
    description: "Insured delivery to 40+ countries.",
  },
  {
    title: "Luxury Packaging",
    description: "Signature velvet & champagne box.",
  },
  {
    title: "Personal Consultation",
    description: "Private atelier appointments.",
  },
] as const;

export const STORES: StoreLocation[] = [
  {
    id: "s1",
    name: "Aurelia Flagship — South Mumbai",
    address: "14 Hughes Road, Breach Candy",
    city: "Mumbai",
    phone: "+91 22 4000 1200",
    hours: "Mon–Sat 11:00–20:00 · Sun by appointment",
  },
  {
    id: "s2",
    name: "Aurelia Maison — Mehrauli",
    address: "Chattarpur Farms Road",
    city: "New Delhi",
    phone: "+91 11 4100 8800",
    hours: "Tue–Sun 12:00–20:00",
  },
  {
    id: "s3",
    name: "Aurelia Atelier — UB City",
    address: "Level 1, UB City Mall, Vittal Mallya Road",
    city: "Bengaluru",
    phone: "+91 80 4200 5500",
    hours: "Daily 11:00–21:00",
  },
];

export const CONSULTANTS: Consultant[] = [
  {
    id: "c1",
    name: "Meera Kapoor",
    title: "Senior Jewellery Concierge",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    storeId: "s1",
  },
  {
    id: "c2",
    name: "Arjun Desai",
    title: "Bridal Specialist",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    storeId: "s1",
  },
  {
    id: "c3",
    name: "Sofia Rahman",
    title: "Haute Joaillerie Specialist",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    storeId: "s2",
  },
];

export const INSTAGRAM_FEED = [
  "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80",
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
  "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80",
  "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80",
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80",
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
];

export const AWARDS = [
  { label: "Years of Craft", value: 42 },
  { label: "Master Artisans", value: 120 },
  { label: "Pieces Created", value: 28000 },
  { label: "Countries Served", value: 40 },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Do you offer international shipping?",
    a: "Yes. We ship insured worldwide with white-glove delivery partners. Duties may apply depending on destination.",
  },
  {
    q: "Are your diamonds certified?",
    a: "Every diamond above 0.30ct carries IGI, GIA, or SGL certification. Certificates ship with your piece.",
  },
  {
    q: "Can I customise an existing design?",
    a: "Absolutely. Visit Custom Jewellery or book a private consultation to discuss metal, stone, and engraving options.",
  },
  {
    q: "What is your return policy?",
    a: "Unworn pieces may be returned within 14 days. Custom and engraved pieces are final sale.",
  },
] as const;
