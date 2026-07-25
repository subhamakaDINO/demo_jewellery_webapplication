export type ProductAvailability = "in_stock" | "made_to_order" | "sold_out" | "limited";

export type MetalType = "gold" | "white_gold" | "rose_gold" | "platinum" | "silver";
export type MetalPurity = "18K" | "22K" | "24K" | "950" | "925";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "crafting"
  | "quality_check"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "partial";
export type AppointmentType = "store_visit" | "video_consultation";
export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: string[];
  category: string;
  collection: string;
  metal: MetalType;
  purity: MetalPurity;
  weight: number;
  weightUnit: "g" | "ct";
  stone?: string;
  stoneCarat?: number;
  certificate?: string;
  availability: ProductAvailability;
  dimensions?: string;
  tags: string[];
  featured?: boolean;
  limitedEdition?: boolean;
  engravingAvailable?: boolean;
  rating?: number;
  reviewCount?: number;
  sku: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  engraving?: string;
  giftWrap?: boolean;
  giftMessage?: string;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  shippingAddress: Address;
  billingAddress: Address;
  trackingNumber?: string;
  notes?: string;
  couponCode?: string;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimelineEvent[];
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  note?: string;
  timestamp: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  storeId: string;
  consultantId?: string;
  type: AppointmentType;
  date: string;
  time: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface CustomJewelleryRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  budget: string;
  metal: MetalType | string;
  stone: string;
  occasion: string;
  description: string;
  referenceImages: string[];
  appointmentRequested: boolean;
  status: "new" | "reviewing" | "quoted" | "accepted" | "in_progress" | "completed" | "declined";
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  role: "customer" | "admin" | "consultant";
}

export interface Coupon {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder?: number;
  expiresAt?: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
}

export interface Consultant {
  id: string;
  name: string;
  title: string;
  avatar: string;
  storeId: string;
}
