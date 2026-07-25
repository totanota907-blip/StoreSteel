export type Language = 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';
export type UserRole = 'customer' | 'seller' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  address?: string;
  city?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  image: string;
  itemCount: number;
}

export interface Product {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  stock: number;
  sellerId: string;
  sellerName: string;
  isFeatured?: boolean;
  isFlashSale?: boolean;
  steelMaterialAr?: string;
  steelMaterialEn?: string;
  dimensions?: string;
  colors?: string[];
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  descriptionAr: string;
  descriptionEn: string;
  validUntil: string;
  isActive: boolean;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  titleAr: string;
  titleEn: string;
  price: number;
  quantity: number;
  image: string;
  color?: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userAddress: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: 'cod' | 'card' | 'applepay';
  status: OrderStatus;
  trackingNumber: string;
  currentCoordinates?: { lat: number; lng: number };
  createdAt: string;
  estimatedDelivery: string;
}

export interface NotificationItem {
  id: string;
  titleAr: string;
  titleEn: string;
  messageAr: string;
  messageEn: string;
  timestamp: string;
  isRead: boolean;
  type: 'order' | 'promo' | 'system';
  link?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'seller' | 'ai';
  senderName: string;
  text: string;
  timestamp: string;
  productId?: string;
}

export interface ExternalLink {
  id: string;
  titleAr: string;
  titleEn: string;
  url: string;
  type: 'wordpress' | 'tiktok' | 'facebook' | 'temu' | 'custom';
  badgeAr?: string;
  badgeEn?: string;
  iconName: string;
}

export interface StoreSettings {
  announcementAr: string;
  announcementEn: string;
  supportPhone: string;
  freeShippingMin: number;
  storeNameAr: string;
  storeNameEn: string;
}
