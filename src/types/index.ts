export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number | null;
  images: string[];
  category: { id: string; name: string; slug: string };
  categoryId: string;
  brand: string;
  featured: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  variants: ProductVariant[];
  reviews?: Review[];
  _count?: { reviews: number };
  avgRating?: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size?: string | null;
  color?: string | null;
  colorHex?: string | null;
  stock: number;
  sku?: string | null;
  price?: number | null;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  title?: string | null;
  body: string;
  verified: boolean;
  createdAt: Date;
  user: { name?: string | null; image?: string | null };
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string | null;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  createdAt: Date;
  items: OrderItem[];
  address?: OrderAddress | null;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size?: string | null;
  color?: string | null;
  image?: string | null;
}

export interface OrderAddress {
  name: string;
  email: string;
  phone: string;
  street: string;
  number: string;
  complement?: string | null;
  district: string;
  city: string;
  state: string;
  zipCode: string;
}

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED"
  | "CANCELLED";
