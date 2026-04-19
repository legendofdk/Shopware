type ProductFiltersProps = {
  categories: string[];
  genders: string[];
  category: string;
  gender: string;
  query: string;
  onCategoryChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  onQueryChange: (value: string) => void;
};

export function ProductFilters({
  categories,
  genders,
  category,
  gender,
  query,
  onCategoryChange,
  onGenderChange,
  onQueryChange,
}: ProductFiltersProps) {
  return (
    <section className="filters" id="shop" aria-label="Bộ lọc sản phẩm">
      <div>
        <p className="eyebrow">Catalog</p>
        <h2>Sản phẩm nổi bật</h2>
      </div>
      <label>
        Tìm kiếm
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Tên sản phẩm"
        />
      </label>
      <label>
        Danh mục
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        Giới tính
        <select value={gender} onChange={(event) => onGenderChange(event.target.value)}>
          {genders.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
    </section>
  );
}
