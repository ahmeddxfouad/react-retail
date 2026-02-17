import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import Spinner from "../components/Spinner";
import { submitOrder } from "../../api/products";
import { useCart } from "../context/cart/useCart";
import { formatCurrency } from "../utils/format";
import { saveLastOrderToSession } from "./orderSession";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [formError, setFormError] = useState("");

  const orderItems = useMemo(
    () =>
      items.map((i) => ({
        id: i.id,
        title: i.title,
        price: i.price,
        quantity: i.quantity,
      })),
    [items]
  );

  const mutation = useMutation({
    mutationFn: submitOrder,
    onSuccess: (order) => {
      saveLastOrderToSession(order);
      clear();
      navigate("/confirmation", { replace: true, state: { order } });
    },
  });

  if (items.length === 0) {
    return (
      <Alert title="Nothing to checkout" tone="neutral">
        Your cart is empty.{" "}
        <Link className="font-semibold hover:underline" to="/">
          Browse products
        </Link>
        .
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
        <p className="mt-1 text-sm text-gray-600">
          Enter customer details and place your order.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-4 lg:col-span-2">
          <form
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            onSubmit={(e) => {
              e.preventDefault();
              setFormError("");

              const trimmedName = name.trim();
              const trimmedEmail = email.trim();
              const trimmedAddress = address.trim();

              if (!trimmedName) return setFormError("Name is required.");
              if (!trimmedEmail || !trimmedEmail.includes("@"))
                return setFormError("A valid email is required.");
              if (!trimmedAddress) return setFormError("Address is required.");

              mutation.mutate({
                items: orderItems,
                customer: { name: trimmedName, email: trimmedEmail, address: trimmedAddress },
              });
            }}
          >
            <div className="text-lg font-semibold text-gray-900">Customer details</div>

            {formError ? (
              <div className="mt-4">
                <Alert title="Check the form">{formError}</Alert>
              </div>
            ) : null}

            {mutation.isError ? (
              <div className="mt-4">
                <Alert title="Order failed">
                  {mutation.error?.message || "Please try again."}
                </Alert>
              </div>
            ) : null}

            <div className="mt-5 grid gap-4">
              <label className="block">
                <span className="text-sm font-medium text-gray-700">Name</span>
                <input
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">Email</span>
                <input
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">Address</span>
                <textarea
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  autoComplete="street-address"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutation.isPending ? <Spinner label="Placing order..." /> : "Place order"}
            </button>

            <div className="mt-3 text-center">
              <Link to="/cart" className="text-sm font-semibold text-gray-900 hover:underline">
                Back to cart
              </Link>
            </div>
          </form>
        </section>

        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="text-lg font-semibold text-gray-900">Order summary</div>
          <div className="mt-4 space-y-3">
            {items.map((i) => (
              <div key={i.id} className="flex items-start justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <div className="truncate font-medium text-gray-900">{i.title}</div>
                  <div className="text-gray-600">Qty {i.quantity}</div>
                </div>
                <div className="font-medium text-gray-900">
                  {formatCurrency(i.price * i.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-gray-200 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold text-gray-900">{formatCurrency(subtotal)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
