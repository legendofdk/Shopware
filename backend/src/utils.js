export function publicUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export function buildCart(db, userId) {
  const cart = db.carts.find((item) => item.userId === userId);
  const items = cart?.items ?? [];

  return {
    userId,
    items: items
      .map((item) => {
        const product = db.products.find((productItem) => productItem.id === item.productId);
        if (!product) {
          return null;
        }

        return {
          ...product,
          productId: product.id,
          size: item.size,
          quantity: item.quantity,
        };
      })
      .filter(Boolean),
  };
}

export function getOrderTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal > 1000000 || subtotal === 0 ? 0 : 30000;

  return {
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
  };
}

export function normalizeProduct(input) {
  const image = String(input.image ?? "").trim();
  const images = Array.isArray(input.images)
    ? input.images.map(String).map((item) => item.trim()).filter(Boolean)
    : String(input.images ?? "")
        .split(/\n|,/)
        .map((item) => item.trim())
        .filter(Boolean);
  const normalizedImages = images.length > 0 ? images : image ? [image] : [];

  return {
    name: String(input.name ?? "").trim(),
    category: String(input.category ?? "Khác").trim(),
    gender: String(input.gender ?? "Unisex").trim(),
    color: String(input.color ?? "").trim(),
    price: Number(input.price ?? 0),
    oldPrice: input.oldPrice ? Number(input.oldPrice) : undefined,
    image: normalizedImages[0] ?? image,
    images: normalizedImages,
    badge: String(input.badge ?? "Mới").trim(),
    stock: Number(input.stock ?? 0),
    sizes: Array.isArray(input.sizes)
      ? input.sizes.map(String)
      : String(input.sizes ?? "M").split(",").map((item) => item.trim()).filter(Boolean),
    status: String(input.status ?? "active"),
  };
}
