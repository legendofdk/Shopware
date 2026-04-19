import type { FormEvent } from "react";
import type { Product, User } from "../../types";
import { formatPrice } from "../../utils/currency";
import { getPrimaryProductImage } from "../../utils/productImages";

type AdminProductManagerProps = {
  user: User | null;
  products: Product[];
  onCreateProduct: (input: Omit<Product, "id">, imageFiles: File[]) => Promise<void>;
  onDeleteProduct: (id: number) => Promise<void>;
};

export function AdminProductManager({
  user,
  products,
  onCreateProduct,
  onDeleteProduct,
}: AdminProductManagerProps) {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const imageFiles = form
      .getAll("imageFiles")
      .filter((file): file is File => file instanceof File && file.size > 0);

    await onCreateProduct(
      {
        name: String(form.get("name") ?? ""),
        category: String(form.get("category") ?? "Áo thun"),
        gender: String(form.get("gender") ?? "Unisex"),
        color: String(form.get("color") ?? ""),
        price: Number(form.get("price") ?? 0),
        oldPrice: Number(form.get("oldPrice") || 0) || undefined,
        image: "",
        images: [],
        badge: String(form.get("badge") ?? "Mới"),
        stock: Number(form.get("stock") ?? 0),
        sizes: String(form.get("sizes") ?? "M")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        status: "active",
      },
      imageFiles,
    );

    formElement.reset();
  }

  if (user?.role !== "admin") {
    return (
      <section className="admin-manager" aria-labelledby="admin-manager-title">
        <div>
          <p className="eyebrow">Admin</p>
          <h2 id="admin-manager-title">Quản lý sản phẩm</h2>
          <p>Đăng nhập bằng tài khoản admin mẫu để thêm, upload ảnh và xóa sản phẩm.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-manager" aria-labelledby="admin-manager-title">
      <div>
        <p className="eyebrow">Admin</p>
        <h2 id="admin-manager-title">Quản lý sản phẩm thật qua API</h2>
      </div>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          Tên sản phẩm
          <input name="name" required placeholder="Áo khoác denim" />
        </label>
        <label>
          Danh mục
          <input name="category" required placeholder="Áo khoác" />
        </label>
        <label>
          Giới tính
          <select name="gender" defaultValue="Unisex">
            <option>Nam</option>
            <option>Nữ</option>
            <option>Unisex</option>
          </select>
        </label>
        <label>
          Màu
          <input name="color" required placeholder="Đen" />
        </label>
        <label>
          Giá
          <input name="price" required type="number" min="0" placeholder="690000" />
        </label>
        <label>
          Giá cũ
          <input name="oldPrice" type="number" min="0" placeholder="790000" />
        </label>
        <label>
          Upload ảnh
          <input name="imageFiles" type="file" accept="image/*" multiple />
        </label>
        <label>
          Badge
          <input name="badge" placeholder="Mới" />
        </label>
        <label>
          Tồn kho
          <input name="stock" required type="number" min="0" placeholder="20" />
        </label>
        <label>
          Size
          <input name="sizes" required placeholder="S,M,L" />
        </label>
        <button type="submit">Thêm sản phẩm</button>
      </form>

      <div className="admin-product-list">
        {products.map((product) => (
          <div key={product.id}>
            <img src={getPrimaryProductImage(product)} alt={product.name} />
            <span>{product.name}</span>
            <strong>{formatPrice(product.price)}</strong>
            <button onClick={() => onDeleteProduct(product.id)}>Xóa</button>
          </div>
        ))}
      </div>
    </section>
  );
}
