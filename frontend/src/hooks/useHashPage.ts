export type AppPage = "home" | "products" | "product-detail" | "cart" | "checkout" | "account" | "admin";

const validPages: AppPage[] = ["home", "products", "cart", "checkout", "account", "admin"];

export function getPageFromHash(): AppPage {
  const page = window.location.hash.replace("#/", "") || "home";
  if (page.startsWith("products/")) {
    return "product-detail";
  }

  return validPages.includes(page as AppPage) ? (page as AppPage) : "home";
}

export function getProductIdFromHash() {
  const [, id] = window.location.hash.replace("#/", "").split("/");
  return Number(id);
}
