import cors from "cors";
import express from "express";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import { config } from "./config.js";
import { getDb, nextId, saveDatabase } from "./database.js";
import { requireAdmin, requireAuth, signToken } from "./middleware.js";
import { buildCart, getOrderTotals, normalizeProduct, publicUser } from "./utils.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadPath = path.resolve(__dirname, `../${config.uploadDir}`);

const storage = multer.diskStorage({
  destination: uploadPath,
  filename: (_request, file, callback) => {
    const ext = path.extname(file.originalname);
    callback(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({ storage });

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin(origin, callback) {
        const allowedOrigins = new Set([
          config.frontendUrl,
          "http://localhost:5173",
          "http://localhost:5174",
          "http://localhost:5175",
          "http://127.0.0.1:5173",
          "http://127.0.0.1:5174",
          "http://127.0.0.1:5175",
        ]);

        if (!origin || allowedOrigins.has(origin)) {
          callback(null, true);
          return;
        }

        callback(new Error(`Origin ${origin} is not allowed by CORS`));
      },
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "2mb" }));
  app.use(`/${config.uploadDir}`, express.static(uploadPath));

  app.get("/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.post("/api/auth/register", async (request, response) => {
    const db = await getDb();
    const { fullName, email, phone, password } = request.body;

    if (!fullName || !email || !password) {
      response.status(400).json({ message: "Vui lòng nhập họ tên, email và mật khẩu." });
      return;
    }

    if (db.users.some((user) => user.email.toLowerCase() === String(email).toLowerCase())) {
      response.status(409).json({ message: "Email đã được sử dụng." });
      return;
    }

    const user = {
      id: nextId(db.users),
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone ?? "").trim(),
      passwordHash: await bcrypt.hash(String(password), 10),
      role: "customer",
      createdAt: new Date().toISOString(),
    };

    db.users.push(user);
    db.carts.push({ userId: user.id, items: [] });
    await saveDatabase();

    response.status(201).json({ user: publicUser(user), token: signToken(user) });
  });

  app.post("/api/auth/login", async (request, response) => {
    const db = await getDb();
    const { email, password } = request.body;
    const user = db.users.find((item) => item.email === String(email ?? "").toLowerCase());

    if (!user || !(await bcrypt.compare(String(password ?? ""), user.passwordHash))) {
      response.status(401).json({ message: "Email hoặc mật khẩu không đúng." });
      return;
    }

    response.json({ user: publicUser(user), token: signToken(user) });
  });

  app.get("/api/auth/me", requireAuth, (request, response) => {
    response.json({ user: publicUser(request.user) });
  });

  app.patch("/api/users/me", requireAuth, async (request, response) => {
    const db = await getDb();
    const user = db.users.find((item) => item.id === request.user.id);

    user.fullName = String(request.body.fullName ?? user.fullName).trim();
    user.phone = String(request.body.phone ?? user.phone).trim();
    user.updatedAt = new Date().toISOString();
    await saveDatabase();

    response.json({ user: publicUser(user) });
  });

  app.patch("/api/users/me/password", requireAuth, async (request, response) => {
    const db = await getDb();
    const user = db.users.find((item) => item.id === request.user.id);
    const currentPassword = String(request.body.currentPassword ?? "");
    const newPassword = String(request.body.newPassword ?? "");

    if (newPassword.length < 6) {
      response.status(400).json({ message: "Mật khẩu mới cần ít nhất 6 ký tự." });
      return;
    }

    if (!(await bcrypt.compare(currentPassword, user.passwordHash))) {
      response.status(400).json({ message: "Mật khẩu hiện tại không đúng." });
      return;
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    user.updatedAt = new Date().toISOString();
    await saveDatabase();

    response.json({ message: "Đã đổi mật khẩu." });
  });

  app.get("/api/addresses", requireAuth, async (request, response) => {
    const db = await getDb();
    response.json({
      addresses: (db.addresses ?? []).filter((address) => address.userId === request.user.id),
    });
  });

  app.post("/api/addresses", requireAuth, async (request, response) => {
    const db = await getDb();
    db.addresses ??= [];

    const address = {
      id: nextId(db.addresses),
      userId: request.user.id,
      receiverName: String(request.body.receiverName ?? "").trim(),
      phone: String(request.body.phone ?? "").trim(),
      province: String(request.body.province ?? "").trim(),
      district: String(request.body.district ?? "").trim(),
      ward: String(request.body.ward ?? "").trim(),
      detail: String(request.body.detail ?? "").trim(),
      isDefault: Boolean(request.body.isDefault),
      createdAt: new Date().toISOString(),
    };

    if (!address.receiverName || !address.phone || !address.detail) {
      response.status(400).json({ message: "Vui lòng nhập người nhận, số điện thoại và địa chỉ." });
      return;
    }

    if (address.isDefault) {
      db.addresses
        .filter((item) => item.userId === request.user.id)
        .forEach((item) => {
          item.isDefault = false;
        });
    }

    db.addresses.push(address);
    await saveDatabase();
    response.status(201).json({ address });
  });

  app.patch("/api/addresses/:id", requireAuth, async (request, response) => {
    const db = await getDb();
    const address = (db.addresses ?? []).find(
      (item) => item.id === Number(request.params.id) && item.userId === request.user.id,
    );

    if (!address) {
      response.status(404).json({ message: "Không tìm thấy địa chỉ." });
      return;
    }

    Object.assign(address, {
      receiverName: String(request.body.receiverName ?? address.receiverName).trim(),
      phone: String(request.body.phone ?? address.phone).trim(),
      province: String(request.body.province ?? address.province).trim(),
      district: String(request.body.district ?? address.district).trim(),
      ward: String(request.body.ward ?? address.ward).trim(),
      detail: String(request.body.detail ?? address.detail).trim(),
      isDefault: Boolean(request.body.isDefault),
      updatedAt: new Date().toISOString(),
    });

    if (address.isDefault) {
      db.addresses
        .filter((item) => item.userId === request.user.id && item.id !== address.id)
        .forEach((item) => {
          item.isDefault = false;
        });
    }

    await saveDatabase();
    response.json({ address });
  });

  app.delete("/api/addresses/:id", requireAuth, async (request, response) => {
    const db = await getDb();
    db.addresses ??= [];
    db.addresses = db.addresses.filter(
      (item) => !(item.id === Number(request.params.id) && item.userId === request.user.id),
    );
    await saveDatabase();
    response.json({ ok: true });
  });

  app.get("/api/products", async (request, response) => {
    const db = await getDb();
    const query = String(request.query.q ?? "").toLowerCase();
    const category = String(request.query.category ?? "Tất cả");
    const gender = String(request.query.gender ?? "Tất cả");

    const products = db.products.filter((product) => {
      const matchStatus = product.status !== "deleted";
      const matchQuery = !query || product.name.toLowerCase().includes(query);
      const matchCategory = category === "Tất cả" || product.category === category;
      const matchGender = gender === "Tất cả" || product.gender === gender;
      return matchStatus && matchQuery && matchCategory && matchGender;
    }).map((product) => ({
      ...product,
      images: Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : product.image
          ? [product.image]
          : [],
    }));

    response.json({ products });
  });

  app.post("/api/admin/products", requireAuth, requireAdmin, async (request, response) => {
    const db = await getDb();
    const product = {
      id: nextId(db.products),
      ...normalizeProduct(request.body),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.products.push(product);
    await saveDatabase();
    response.status(201).json({ product });
  });

  app.patch("/api/admin/products/:id", requireAuth, requireAdmin, async (request, response) => {
    const db = await getDb();
    const product = db.products.find((item) => item.id === Number(request.params.id));

    if (!product) {
      response.status(404).json({ message: "Không tìm thấy sản phẩm." });
      return;
    }

    Object.assign(product, normalizeProduct({ ...product, ...request.body }), {
      updatedAt: new Date().toISOString(),
    });
    await saveDatabase();
    response.json({ product });
  });

  app.delete("/api/admin/products/:id", requireAuth, requireAdmin, async (request, response) => {
    const db = await getDb();
    const product = db.products.find((item) => item.id === Number(request.params.id));

    if (!product) {
      response.status(404).json({ message: "Không tìm thấy sản phẩm." });
      return;
    }

    product.status = "deleted";
    product.updatedAt = new Date().toISOString();
    await saveDatabase();
    response.json({ product });
  });

  app.post("/api/admin/uploads", requireAuth, requireAdmin, upload.single("image"), (request, response) => {
    if (!request.file) {
      response.status(400).json({ message: "Vui lòng chọn file ảnh." });
      return;
    }

    response.status(201).json({
      url: `http://localhost:${config.port}/${config.uploadDir}/${request.file.filename}`,
    });
  });

  app.get("/api/admin/dashboard", requireAuth, requireAdmin, async (_request, response) => {
    const db = await getDb();
    const activeOrders = db.orders.filter((order) => order.orderStatus !== "cancelled");
    const revenue = activeOrders.reduce((sum, order) => sum + Number(order.total ?? 0), 0);
    const pendingOrders = db.orders.filter((order) => order.orderStatus === "pending").length;
    const lowStockProducts = db.products
      .filter((product) => product.status !== "deleted" && Number(product.stock) <= 10)
      .map((product) => ({
        id: product.id,
        name: product.name,
        stock: product.stock,
      }));
    const soldByProduct = new Map();

    for (const order of activeOrders) {
      for (const item of order.items ?? []) {
        soldByProduct.set(item.productId, (soldByProduct.get(item.productId) ?? 0) + item.quantity);
      }
    }

    const bestSellers = [...soldByProduct.entries()]
      .map(([productId, sold]) => {
        const product = db.products.find((item) => item.id === productId);
        return {
          productId,
          name: product?.name ?? "Sản phẩm đã xóa",
          sold,
        };
      })
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 5);

    response.json({
      dashboard: {
        revenue,
        totalOrders: db.orders.length,
        pendingOrders,
        totalProducts: db.products.filter((product) => product.status !== "deleted").length,
        totalUsers: db.users.length,
        lowStockProducts,
        bestSellers,
      },
    });
  });

  app.get("/api/admin/users", requireAuth, requireAdmin, async (_request, response) => {
    const db = await getDb();
    response.json({
      users: db.users.map((user) => {
        const orders = db.orders.filter((order) => order.userId === user.id);
        return {
          ...publicUser(user),
          orderCount: orders.length,
          totalSpent: orders
            .filter((order) => order.orderStatus !== "cancelled")
            .reduce((sum, order) => sum + Number(order.total ?? 0), 0),
        };
      }),
    });
  });

  app.get("/api/cart", requireAuth, async (request, response) => {
    const db = await getDb();
    response.json({ cart: buildCart(db, request.user.id) });
  });

  app.post("/api/cart/items", requireAuth, async (request, response) => {
    const db = await getDb();
    const productId = Number(request.body.productId);
    const quantity = Math.max(1, Number(request.body.quantity ?? 1));
    const size = String(request.body.size ?? "M");
    const product = db.products.find((item) => item.id === productId && item.status !== "deleted");

    if (!product) {
      response.status(404).json({ message: "Không tìm thấy sản phẩm." });
      return;
    }

    if (quantity > product.stock) {
      response.status(400).json({ message: "Số lượng vượt quá tồn kho." });
      return;
    }

    let cart = db.carts.find((item) => item.userId === request.user.id);
    if (!cart) {
      cart = { userId: request.user.id, items: [] };
      db.carts.push(cart);
    }

    const existing = cart.items.find((item) => item.productId === productId && item.size === size);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock);
    } else {
      cart.items.push({ productId, size, quantity });
    }

    await saveDatabase();
    response.status(201).json({ cart: buildCart(db, request.user.id) });
  });

  app.patch("/api/cart/items/:productId", requireAuth, async (request, response) => {
    const db = await getDb();
    const productId = Number(request.params.productId);
    const size = String(request.body.size ?? "M");
    const quantity = Math.max(1, Number(request.body.quantity ?? 1));
    const cart = db.carts.find((item) => item.userId === request.user.id);
    const item = cart?.items.find((cartItem) => cartItem.productId === productId && cartItem.size === size);

    if (!item) {
      response.status(404).json({ message: "Không tìm thấy sản phẩm trong giỏ." });
      return;
    }

    item.quantity = quantity;
    await saveDatabase();
    response.json({ cart: buildCart(db, request.user.id) });
  });

  app.delete("/api/cart/items/:productId", requireAuth, async (request, response) => {
    const db = await getDb();
    const productId = Number(request.params.productId);
    const size = String(request.query.size ?? "M");
    const cart = db.carts.find((item) => item.userId === request.user.id);

    if (cart) {
      cart.items = cart.items.filter((item) => !(item.productId === productId && item.size === size));
      await saveDatabase();
    }

    response.json({ cart: buildCart(db, request.user.id) });
  });

  app.get("/api/orders", requireAuth, async (request, response) => {
    const db = await getDb();
    const orders =
      request.user.role === "admin"
        ? db.orders
        : db.orders.filter((order) => order.userId === request.user.id);

    response.json({ orders });
  });

  app.get("/api/orders/:id", requireAuth, async (request, response) => {
    const db = await getDb();
    const order = db.orders.find((item) => item.id === Number(request.params.id));

    if (!order || (request.user.role !== "admin" && order.userId !== request.user.id)) {
      response.status(404).json({ message: "Không tìm thấy đơn hàng." });
      return;
    }

    response.json({ order });
  });

  app.patch("/api/orders/:id/cancel", requireAuth, async (request, response) => {
    const db = await getDb();
    const order = db.orders.find((item) => item.id === Number(request.params.id));

    if (!order || order.userId !== request.user.id) {
      response.status(404).json({ message: "Không tìm thấy đơn hàng." });
      return;
    }

    if (order.orderStatus !== "pending") {
      response.status(400).json({ message: "Chỉ có thể hủy đơn khi đơn còn chờ xác nhận." });
      return;
    }

    order.orderStatus = "cancelled";
    order.updatedAt = new Date().toISOString();

    for (const item of order.items) {
      const product = db.products.find((productItem) => productItem.id === item.productId);
      if (product) {
        product.stock += item.quantity;
      }
    }

    await saveDatabase();
    response.json({ order });
  });

  app.post("/api/orders", requireAuth, async (request, response) => {
    const db = await getDb();
    const cart = buildCart(db, request.user.id);

    if (cart.items.length === 0) {
      response.status(400).json({ message: "Giỏ hàng đang trống." });
      return;
    }

    for (const item of cart.items) {
      const product = db.products.find((productItem) => productItem.id === item.productId);
      if (!product || item.quantity > product.stock) {
        response.status(400).json({ message: `Sản phẩm ${item.name} không đủ tồn kho.` });
        return;
      }
    }

    const totals = getOrderTotals(cart.items);
    const order = {
      id: nextId(db.orders),
      orderCode: `ORD-${Date.now()}`,
      userId: request.user.id,
      receiverName: String(request.body.receiverName ?? request.user.fullName),
      receiverPhone: String(request.body.receiverPhone ?? request.user.phone),
      shippingAddress: String(request.body.shippingAddress ?? ""),
      paymentMethod: String(request.body.paymentMethod ?? "cod"),
      paymentStatus: request.body.paymentMethod === "cod" ? "unpaid" : "pending",
      orderStatus: "pending",
      items: cart.items.map((item) => ({
        productId: item.productId,
        name: item.name,
        image: item.image,
        size: item.size,
        color: item.color,
        price: item.price,
        quantity: item.quantity,
      })),
      ...totals,
      createdAt: new Date().toISOString(),
    };

    for (const item of order.items) {
      const product = db.products.find((productItem) => productItem.id === item.productId);
      product.stock -= item.quantity;
    }

    db.orders.push(order);
    const savedCart = db.carts.find((item) => item.userId === request.user.id);
    if (savedCart) {
      savedCart.items = [];
    }

    await saveDatabase();
    response.status(201).json({ order });
  });

  app.patch("/api/admin/orders/:id/status", requireAuth, requireAdmin, async (request, response) => {
    const db = await getDb();
    const order = db.orders.find((item) => item.id === Number(request.params.id));

    if (!order) {
      response.status(404).json({ message: "Không tìm thấy đơn hàng." });
      return;
    }

    order.orderStatus = String(request.body.orderStatus ?? order.orderStatus);
    order.paymentStatus = String(request.body.paymentStatus ?? order.paymentStatus);
    order.updatedAt = new Date().toISOString();
    await saveDatabase();
    response.json({ order });
  });

  app.post("/api/payments/create", requireAuth, async (request, response) => {
    const db = await getDb();
    const order = db.orders.find((item) => item.id === Number(request.body.orderId));

    if (!order || order.userId !== request.user.id) {
      response.status(404).json({ message: "Không tìm thấy đơn hàng." });
      return;
    }

    const payment = {
      id: nextId(db.payments),
      orderId: order.id,
      provider: String(request.body.provider ?? "mock"),
      amount: order.total,
      status: "pending",
      paymentUrl: `${config.frontendUrl}/?payment=mock-success&orderCode=${order.orderCode}`,
      createdAt: new Date().toISOString(),
    };

    db.payments.push(payment);
    await saveDatabase();
    response.status(201).json({ payment });
  });

  app.post("/api/shipping/quote", async (request, response) => {
    const province = String(request.body.province ?? "");
    const fee = province.toLowerCase().includes("hồ chí minh") ? 20000 : 30000;

    response.json({
      provider: "mock-shipping",
      serviceName: "Giao hàng tiêu chuẩn",
      estimatedDays: province ? 3 : 5,
      fee,
    });
  });

  return app;
}
