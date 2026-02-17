import { Link } from "react-router-dom";
import { useCart } from "../context/cart/useCart";
import QuantityInput from "../components/QuantityInputs";
import { formatCurrency } from "../utils/format";
import Alert from "../components/Alert";

export default function CartPage() {
  const { items, itemCount, subtotal, setQty, removeItem } = useCart();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Your cart</h1>
        <p className="mt-1 text-sm text-gray-600">Review items before checkout.</p>
      </div>

      {items.length === 0 ? (
        <Alert title="Your cart is empty" tone="neutral">
          <div className="mt-2">
            <Link to="/" className="text-sm font-semibold text-gray-900 hover:underline">
              Browse the catalog
            </Link>
          </div>
        </Alert>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-20 w-28 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <div className="text-xs text-gray-500">{item.category}</div>
                  <div className="mt-1 font-semibold text-gray-900">{item.title}</div>
                  <div className="mt-1 text-sm text-gray-700">
                    {formatCurrency(item.price)}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <QuantityInput value={item.quantity} onChange={(q) => setQty(item.id, q)} />
                    <button
                      type="button"
                      className="text-sm font-semibold text-red-700 hover:underline"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                    <div className="ml-auto text-sm font-semibold text-gray-900">
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="text-lg font-semibold text-gray-900">Order summary</div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Items</span>
                <span className="font-medium text-gray-900">{itemCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-5 block rounded-lg bg-gray-900 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-gray-800"
            >
              Proceed to checkout
            </Link>
            <Link
              to="/"
              className="mt-3 block text-center text-sm font-semibold text-gray-900 hover:underline"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
