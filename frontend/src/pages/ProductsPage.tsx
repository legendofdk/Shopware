import { ProductFilters } from "../components/products/ProductFilters";
import { ProductGrid } from "../components/products/ProductGrid";
import type { Product } from "../types";

type ProductsPageProps = {
  categories: string[];
  genders: string[];
  category: string;
  gender: string;
  query: string;
  products: Product[];
  onCategoryChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  onQueryChange: (value: string) => void;
};

export function ProductsPage({
  categories,
  genders,
  category,
  gender,
  query,
  products,
  onCategoryChange,
  onGenderChange,
  onQueryChange,
}: ProductsPageProps) {
  return (
    <>
      <ProductFilters
        categories={categories}
        genders={genders}
        category={category}
        gender={gender}
        query={query}
        onCategoryChange={onCategoryChange}
        onGenderChange={onGenderChange}
        onQueryChange={onQueryChange}
      />
      <ProductGrid products={products} />
    </>
  );
}
