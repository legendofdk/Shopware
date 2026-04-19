import type { Address, CartItem, Order, Product, User } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";
const TOKEN_KEY = "shop_token";

type AuthResponse = {
  user: User;
  token: string;
};

type ProductInput = Omit<Product, "id">;

export type AdminDashboard = {
  revenue: number;
  totalOrders: number;
  pendingOrders: number;
  totalProducts: number;
  totalUsers: number;
  lowStockProducts: Array<{ id: number; name: string; stock: number }>;
  bestSellers: Array<{ productId: number; name: string; sold: number }>;
};

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function storeToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message ?? "Có lỗi xảy ra.");
  }

  return data;
}

export const api = {
  async register(input: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) {
    return request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async login(input: { email: string; password: string }) {
    return request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async me() {
    return request<{ user: User }>("/auth/me");
  },

  async updateProfile(input: { fullName: string; phone: string }) {
    return request<{ user: User }>("/users/me", {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  async changePassword(input: { currentPassword: string; newPassword: string }) {
    return request<{ message: string }>("/users/me/password", {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  async getAddresses() {
    return request<{ addresses: Address[] }>("/addresses");
  },

  async createAddress(input: Omit<Address, "id" | "userId" | "createdAt">) {
    return request<{ address: Address }>("/addresses", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async updateAddress(id: number, input: Omit<Address, "id" | "userId" | "createdAt">) {
    return request<{ address: Address }>(`/addresses/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  async deleteAddress(id: number) {
    return request<{ ok: true }>(`/addresses/${id}`, {
      method: "DELETE",
    });
  },

  async getProducts() {
    return request<{ products: Product[] }>("/products");
  },

  async createProduct(input: ProductInput) {
    return request<{ product: Product }>("/admin/products", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async updateProduct(id: number, input: ProductInput) {
    return request<{ product: Product }>(`/admin/products/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  async deleteProduct(id: number) {
    return request<{ product: Product }>(`/admin/products/${id}`, {
      method: "DELETE",
    });
  },

  async uploadProductImage(file: File) {
    const formData = new FormData();
    formData.append("image", file);
    return request<{ url: string }>("/admin/uploads", {
      method: "POST",
      body: formData,
    });
  },

  async getAdminDashboard() {
    return request<{ dashboard: AdminDashboard }>("/admin/dashboard");
  },

  async getAdminUsers() {
    return request<{ users: User[] }>("/admin/users");
  },

  async updateOrderStatus(
    id: number,
    input: { orderStatus: string; paymentStatus: string },
  ) {
    return request<{ order: Order }>(`/admin/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  async getCart() {
    return request<{ cart: { items: CartItem[] } }>("/cart");
  },

  async addCartItem(productId: number, size: string, quantity = 1) {
    return request<{ cart: { items: CartItem[] } }>("/cart/items", {
      method: "POST",
      body: JSON.stringify({ productId, size, quantity }),
    });
  },

  async updateCartItem(productId: number, size: string, quantity: number) {
    return request<{ cart: { items: CartItem[] } }>(`/cart/items/${productId}`, {
      method: "PATCH",
      body: JSON.stringify({ size, quantity }),
    });
  },

  async removeCartItem(productId: number, size: string) {
    return request<{ cart: { items: CartItem[] } }>(
      `/cart/items/${productId}?size=${encodeURIComponent(size)}`,
      {
        method: "DELETE",
      },
    );
  },

  async createOrder(input: {
    receiverName: string;
    receiverPhone: string;
    shippingAddress: string;
    paymentMethod: string;
  }) {
    return request<{ order: Order }>("/orders", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async getOrders() {
    return request<{ orders: Order[] }>("/orders");
  },

  async getOrder(id: number) {
    return request<{ order: Order }>(`/orders/${id}`);
  },

  async cancelOrder(id: number) {
    return request<{ order: Order }>(`/orders/${id}/cancel`, {
      method: "PATCH",
    });
  },
};
