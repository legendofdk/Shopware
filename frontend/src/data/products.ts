import type { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "Áo blazer linen dáng rộng",
    category: "Áo khoác",
    gender: "Nữ",
    color: "Xanh olive",
    price: 1290000,
    oldPrice: 1590000,
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    badge: "Bán chạy",
    stock: 18,
    sizes: ["S", "M", "L"],
  },
  {
    id: 2,
    name: "Áo thun cotton premium",
    category: "Áo thun",
    gender: "Nam",
    color: "Trắng",
    price: 390000,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    badge: "Mới",
    stock: 42,
    sizes: ["M", "L", "XL"],
  },
  {
    id: 3,
    name: "Đầm midi cổ vuông",
    category: "Đầm",
    gender: "Nữ",
    color: "Đỏ rượu",
    price: 890000,
    oldPrice: 1090000,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    badge: "Giảm 18%",
    stock: 9,
    sizes: ["S", "M"],
  },
  {
    id: 4,
    name: "Quần jean straight fit",
    category: "Quần",
    gender: "Unisex",
    color: "Indigo",
    price: 760000,
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    badge: "Core",
    stock: 25,
    sizes: ["28", "30", "32", "34"],
  },
  {
    id: 5,
    name: "Áo sơ mi poplin",
    category: "Sơ mi",
    gender: "Nam",
    color: "Xanh biển",
    price: 650000,
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80",
    badge: "Công sở",
    stock: 16,
    sizes: ["M", "L", "XL"],
  },
  {
    id: 6,
    name: "Chân váy xếp ly",
    category: "Váy",
    gender: "Nữ",
    color: "Đen",
    price: 540000,
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80",
    badge: "Dễ phối",
    stock: 31,
    sizes: ["S", "M", "L"],
  },
];

export const categories = ["Tất cả", ...Array.from(new Set(products.map((item) => item.category)))];
export const genders = ["Tất cả", "Nam", "Nữ", "Unisex"];
