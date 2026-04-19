export type Product = {
  id: number;
  name: string;
  category: string;
  gender: string;
  color: string;
  price: number;
  oldPrice?: number;
  image: string;
  images?: string[];
  badge: string;
  stock: number;
  sizes: string[];
  status?: string;
};

export type CartItem = Product & {
  productId?: number;
  quantity: number;
  size: string;
};

export type OrderTotals = {
  subtotal: number;
  shippingFee: number;
  total: number;
};

export type User = {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  role: "customer" | "admin";
  orderCount?: number;
  totalSpent?: number;
  createdAt?: string;
};

export type Order = {
  id: number;
  orderCode: string;
  userId: number;
  receiverName: string;
  receiverPhone: string;
  shippingAddress: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
};

export type Address = {
  id: number;
  userId: number;
  receiverName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  detail: string;
  isDefault: boolean;
  createdAt: string;
};
