import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts, productKeys } from "../../api/products";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";
import ProductCard from "../components/ProductCard";

export default function CatalogPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: productKeys.list(),
    queryFn: getProducts,
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const products = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = category === "all" ? true : p.category === category;
      const matchesSearch = q
        ? `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q)
        : true;
      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Catalog</h1>
          <p className="mt-1 text-sm text-gray-600">
            Browse products, add to cart, and check out.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="text-sm text-gray-700">
            <span className="sr-only">Search products</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900 sm:w-64"
            />
          </label>
          <label className="text-sm text-gray-700">
            <span className="sr-only">Filter by category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900 sm:w-52"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "all" ? "All categories" : c}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6">
        {isLoading ? (
          <Spinner label="Loading products..." />
        ) : isError ? (
          <Alert title="Couldn't load products">
            {error?.message || "Please try again."}
          </Alert>
        ) : products.length === 0 ? (
          <Alert title="No products" tone="neutral">
            The catalog is empty.
          </Alert>
        ) : filtered.length === 0 ? (
          <Alert title="No matches" tone="neutral">
            Try a different search or category.
          </Alert>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
