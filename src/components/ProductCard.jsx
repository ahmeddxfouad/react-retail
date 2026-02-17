import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/format";
import { useCart } from "../context/cart/useCart";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <Link to={`/products/${product.id}`} className="block">
        <img
          src={product.image}
          alt={product.title}
          className="h-44 w-full object-cover"
          loading="lazy"
        />
      </Link>
      <div className="p-4">
        <div className="text-xs text-gray-500">{product.category}</div>
        <Link
          to={`/products/${product.id}`}
          className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900 hover:underline"
        >
          {product.title}
        </Link>
        <div className="mt-2 flex items-center justify-between">
          <div className="text-sm font-medium text-gray-900">
            {formatCurrency(product.price)}
          </div>
          <button
            type="button"
            className="rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-800"
            onClick={() => addItem(product, 1)}
            aria-label={`Add ${product.title} to cart`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
