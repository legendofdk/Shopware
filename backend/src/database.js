import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import { seedProducts } from "./seed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../data");
const dbPath = path.join(dataDir, "database.json");

const initialData = {
  users: [],
  products: seedProducts,
  carts: [],
  orders: [],
  addresses: [],
  payments: [],
  shipments: [],
};

let state;

async function ensureDatabase() {
  await mkdir(dataDir, { recursive: true });

  try {
    const raw = await readFile(dbPath, "utf8");
    state = JSON.parse(raw);
    state.addresses ??= [];
    state.payments ??= [];
    state.shipments ??= [];
    state.products = (state.products ?? []).map((product) => ({
      ...product,
      images: Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : product.image
          ? [product.image]
          : [],
    }));
  } catch {
    const passwordHash = await bcrypt.hash("admin123", 10);
    state = {
      ...initialData,
      users: [
        {
          id: 1,
          fullName: "Admin",
          email: "admin@shop.local",
          phone: "0900000000",
          passwordHash,
          role: "admin",
          createdAt: new Date().toISOString(),
        },
      ],
    };
    await saveDatabase();
  }
}

export async function getDb() {
  if (!state) {
    await ensureDatabase();
  }
  return state;
}

export async function saveDatabase() {
  await mkdir(dataDir, { recursive: true });
  await writeFile(dbPath, JSON.stringify(state, null, 2));
}

export function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}
