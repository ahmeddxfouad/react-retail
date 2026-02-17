import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProduct, productKeys } from "../../api/products";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";
import { formatCurrency } from "../utils/format";
import { useCart } from "../context/cart/useCart";

export default function ProductPage() {
  const { id } = useParams();
  const { addItem } = useCart();

  const { data: product, isLoading, isError, error } = useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => getProduct(id),
  });

  if (isLoading) return <Spinner label="Loading product..." />;

  if (isError) {
    const is404 = error?.status === 404;
    return (
      <div className="space-y-4">
        <Alert title={is404 ? "Product not found" : "Couldn't load product"}>
          {error?.message || "Please try again."}
        </Alert>
        <Link to="/" className="text-sm font-semibold text-gray-900 hover:underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="space-y-6">
      <Link to="/" className="text-sm font-semibold text-gray-900 hover:underline">
        Back to catalog
      </Link>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-xs text-gray-500">{product.category}</div>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">{product.title}</h1>
          <p className="mt-3 text-sm text-gray-700">{product.description}</p>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-lg font-semibold text-gray-900">
              {formatCurrency(product.price)}
            </div>
            <button
              type="button"
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
              onClick={() => addItem(product, 1)}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
