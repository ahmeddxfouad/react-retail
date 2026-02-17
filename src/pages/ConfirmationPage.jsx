import { Link, useLocation } from "react-router-dom";
import Alert from "../components/Alert";
import { formatCurrency } from "../utils/format";
import { readLastOrderFromSession } from "./orderSession";

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export default function ConfirmationPage() {
  const location = useLocation();
  const order = location.state?.order || readLastOrderFromSession();

  if (!order) {
    return (
      <Alert title="No order found" tone="neutral">
        <div className="mt-2">
          <Link to="/" className="text-sm font-semibold text-gray-900 hover:underline">
            Back to catalog
          </Link>
        </div>
      </Alert>
    );
  }

  const total = Array.isArray(order.items)
    ? order.items.reduce(
        (sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 0),
        0
      )
    : 0;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="text-xs text-gray-500">Order confirmed</div>
        <h1 className="mt-2 text-2xl font-bold text-gray-900">Thank you!</h1>
        <p className="mt-2 text-sm text-gray-700">
          Your order <span className="font-semibold">#{order.id}</span> is{" "}
          <span className="font-semibold">{order.status}</span>.
        </p>
        <p className="mt-1 text-sm text-gray-600">Placed: {formatDate(order.createdAt)}</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="text-lg font-semibold text-gray-900">Order summary</div>
        <div className="mt-4 space-y-3">
          {order.items?.map((i) => (
            <div key={`${i.id}-${i.title}`} className="flex justify-between text-sm">
              <div className="text-gray-700">
                {i.title} <span className="text-gray-500">x {i.quantity}</span>
              </div>
              <div className="font-medium text-gray-900">
                {formatCurrency((Number(i.price) || 0) * (Number(i.quantity) || 0))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 border-t border-gray-200 pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Total</span>
            <span className="font-semibold text-gray-900">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <Link
          to="/"
          className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
