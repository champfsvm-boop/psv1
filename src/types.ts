
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  imageUrl: string;
  category: string;
  rating: number;
  reviewCount: number;
  tag_type?: 'new' | 'hot' | 'sale';
  tag_str?: string;
  dateAdded: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Processing' | 'Cancelled';
  total: number;
  items: CartItem[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Campaign {
  slug: string;
  title: string;
  description: string;
  heroImageUrl: string;
  productIds: string[];
}

export interface ShippingAddress {
  id: string;
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  isDefault?: boolean;
}