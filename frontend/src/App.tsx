import { useEffect, useMemo, useState } from "react";
import { CartDrawer } from "./components/cart/CartDrawer";
import { FloatingCartButton } from "./components/cart/FloatingCartButton";
import { Toast } from "./components/feedback/Toast";
import { SiteHeader } from "./components/layout/SiteHeader";
import { products as fallbackProducts } from "./data/products";
import { getPageFromHash, getProductIdFromHash, type AppPage } from "./hooks/useHashPage";
import { AccountPage } from "./pages/AccountPage";
import { AdminPage } from "./pages/AdminPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { HomePage } from "./pages/HomePage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ProductsPage } from "./pages/ProductsPage";
import { api, clearStoredToken, getStoredToken, storeToken } from "./services/api";
import type { CartItem, Product, User } from "./types";
import { getCartItemCount, getOrderTotals } from "./utils/cart";

export function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(getPageFromHash);
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [category, setCategory] = useState("Tất cả");
  const [gender, setGender] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) {
      return;
    }

    const timeoutId = window.setTimeout(() => setMessage(""), 3200);
    return () => window.clearTimeout(timeoutId);
  }, [message]);

  const categories = useMemo(
    () => ["Tất cả", ...Array.from(new Set(products.map((item) => item.category)))],
    [products],
  );
  const genders = useMemo(
    () => ["Tất cả", ...Array.from(new Set(products.map((item) => item.gender)))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = category === "Tất cả" || product.category === category;
      const matchGender = gender === "Tất cả" || product.gender === gender;
      const matchQuery = product.name.toLowerCase().includes(query.toLowerCase());
      return matchCategory && matchGender && matchQuery;
    });
  }, [category, gender, query]);

  const totals = useMemo(() => getOrderTotals(cart), [cart]);
  const cartItemCount = useMemo(() => getCartItemCount(cart), [cart]);

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getPageFromHash());
    }

    window.addEventListener("hashchange", handleHashChange);
    void loadProducts();

    if (getStoredToken()) {
      void restoreSession();
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  async function loadProducts() {
    try {
      const data = await api.getProducts();
      setProducts(data.products);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không tải được sản phẩm từ API.");
    }
  }

  async function restoreSession() {
    try {
      const data = await api.me();
      setUser(data.user);
      const cartData = await api.getCart();
      setCart(cartData.cart.items);
    } catch {
      clearStoredToken();
      setUser(null);
    }
  }

  async function handleLogin(input: { email: string; password: string }) {
    const data = await api.login(input);
    storeToken(data.token);
    setUser(data.user);
    const cartData = await api.getCart();
    setCart(cartData.cart.items);
    setMessage("Đăng nhập thành công.");
  }

  async function handleRegister(input: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) {
    const data = await api.register(input);
    storeToken(data.token);
    setUser(data.user);
    setCart([]);
    setMessage("Đăng ký thành công.");
  }

  function handleLogout() {
    clearStoredToken();
    setUser(null);
    setCart([]);
    setMessage("Đã đăng xuất.");
  }

  async function addToCart(product: Product, size = product.sizes[0], quantity = 1) {
    const safeQuantity = Math.max(1, Math.min(quantity, product.stock));

    if (user) {
      const data = await api.addCartItem(product.id, size, safeQuantity);
      setCart(data.cart.items);
      setIsCartOpen(true);
      return;
    }

    setCart((current) => {
      const existing = current.find((item) => item.id === product.id && item.size === size);
      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: Math.min(item.quantity + safeQuantity, product.stock) }
            : item,
        );
      }
      return [...current, { ...product, quantity: safeQuantity, size }];
    });
    setIsCartOpen(true);
  }

  async function updateQuantity(id: number, size: string, quantity: number) {
    if (user) {
      const data = await api.updateCartItem(id, size, quantity);
      setCart(data.cart.items);
      return;
    }

    setCart((current) =>
      current.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
          : item,
      ),
    );
  }

  async function removeItem(id: number, size: string) {
    if (user) {
      const data = await api.removeCartItem(id, size);
      setCart(data.cart.items);
      return;
    }

    setCart((current) => current.filter((item) => !(item.id === id && item.size === size)));
  }

  async function createOrder(input: {
    receiverName: string;
    receiverPhone: string;
    shippingAddress: string;
    paymentMethod: string;
  }) {
    if (!user) {
      setMessage("Vui lòng đăng nhập để đặt hàng.");
      return;
    }

    try {
      const data = await api.createOrder(input);
      setCart([]);
      setMessage(`Đã tạo đơn hàng ${data.order.orderCode}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không tạo được đơn hàng.");
    }
  }

  async function createProduct(input: Omit<Product, "id">, imageFiles: File[]) {
    input.images = await resolveProductImages(input.images ?? [], imageFiles);
    input.image = input.images[0] ?? input.image;

    if (!input.image) {
      input.image =
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80";
    }
    input.images = input.images && input.images.length > 0 ? input.images : [input.image];

    await api.createProduct(input);
    await loadProducts();
    setMessage("Đã thêm sản phẩm.");
  }

  async function updateProduct(id: number, input: Omit<Product, "id">, imageFiles: File[]) {
    input.images = await resolveProductImages(input.images ?? [], imageFiles);
    input.image = input.images[0] ?? input.image;
    input.images = input.images && input.images.length > 0 ? input.images : [input.image];

    await api.updateProduct(id, input);
    await loadProducts();
    setMessage("Đã cập nhật sản phẩm.");
  }

  async function resolveProductImages(images: string[], imageFiles: File[]) {
    if (imageFiles.length === 0) {
      return images.filter((image) => image && !image.startsWith("blob:"));
    }

    const uploadedImages = await Promise.all(imageFiles.map((file) => api.uploadProductImage(file)));
    const uploadedUrls = uploadedImages.map((item) => item.url);
    let uploadIndex = 0;

    const resolvedImages = images
      .map((image) => {
        if (!image.startsWith("blob:")) {
          return image;
        }

        const uploadedUrl = uploadedUrls[uploadIndex];
        uploadIndex += 1;
        return uploadedUrl;
      })
      .filter(Boolean);

    return [...resolvedImages, ...uploadedUrls.slice(uploadIndex)];
  }

  async function deleteProduct(id: number) {
    await api.deleteProduct(id);
    await loadProducts();
    setMessage("Đã xóa sản phẩm.");
  }

  function renderPage() {
    switch (currentPage) {
      case "products":
        return (
          <ProductsPage
            categories={categories}
            genders={genders}
            category={category}
            gender={gender}
            query={query}
            products={filteredProducts}
            onCategoryChange={setCategory}
            onGenderChange={setGender}
            onQueryChange={setQuery}
          />
        );
      case "product-detail": {
        const productId = getProductIdFromHash();
        const product = products.find((item) => item.id === productId);
        const relatedProducts = product
          ? products
              .filter((item) => item.category === product.category && item.id !== product.id)
              .slice(0, 3)
          : [];

        return (
          <ProductDetailPage
            key={product?.id ?? "not-found"}
            product={product}
            relatedProducts={relatedProducts}
            onAddToCart={addToCart}
          />
        );
      }
      case "cart":
        return (
          <CartPage
            cart={cart}
            totals={totals}
            onRemoveItem={removeItem}
            onUpdateQuantity={updateQuantity}
          />
        );
      case "checkout":
        return (
          <CheckoutPage
            hasCartItems={cart.length > 0}
            totals={totals}
            onCreateOrder={createOrder}
          />
        );
      case "account":
        return (
          <AccountPage
            user={user}
            authMode={authMode}
            onAuthModeChange={setAuthMode}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onLogout={handleLogout}
            onUserUpdate={setUser}
            onNotify={setMessage}
          />
        );
      case "admin":
        return (
          <AdminPage
            user={user}
            products={products}
            onCreateProduct={createProduct}
            onUpdateProduct={updateProduct}
            onDeleteProduct={deleteProduct}
            onNotify={setMessage}
          />
        );
      case "home":
      default:
        return <HomePage products={products} />;
    }
  }

  return (
    <>
      <SiteHeader
        userName={user?.fullName}
        currentPage={currentPage}
      />
      <main id="top">{renderPage()}</main>
      <FloatingCartButton cartItemCount={cartItemCount} onOpenCart={() => setIsCartOpen(true)} />
      <Toast message={message} onClose={() => setMessage("")} />
      <CartDrawer
        cart={cart}
        isOpen={isCartOpen}
        total={totals.total}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={removeItem}
        onUpdateQuantity={updateQuantity}
      />
      {isCartOpen ? (
        <button
          className="backdrop"
          aria-label="Đóng giỏ hàng"
          onClick={() => setIsCartOpen(false)}
        />
      ) : null}
    </>
  );
}
