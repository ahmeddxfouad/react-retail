import React from "react";
import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "../App";
import { AuthProvider } from "../context/auth/AuthContext";
import { CartProvider } from "../context/cart/CartContext";

function renderApp(route = "/") {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <MemoryRouter initialEntries={[route]}>
            <App />
          </MemoryRouter>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

const PRODUCTS = [
  {
    id: 1,
    title: "React Retail T-Shirt",
    price: 19.99,
    description: "A comfy tee for frontend devs.",
    image: "https://placehold.co/300x200?text=React+Retail+T-Shirt",
    category: "Apparel",
  },
];

describe("integration: add to cart flow", () => {
  const user = userEvent.setup();

  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url) => {
        const u = String(url);
        if (u.includes("/api/products") && !u.match(/\/api\/products\//)) {
          return { ok: true, status: 200, json: async () => PRODUCTS };
        }
        return { ok: false, status: 404, json: async () => ({ message: "Not found" }) };
      })
    );

    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("lets a user add an item from catalog and see it in the cart", async () => {
    renderApp("/");

    await screen.findByText("React Retail T-Shirt");

    await user.click(
      screen.getByRole("button", { name: /add react retail t-shirt to cart/i })
    );

    await user.click(screen.getByRole("link", { name: /cart \(1\)/i }));

    expect(await screen.findByText("Your cart")).toBeInTheDocument();
    expect(screen.getByText("React Retail T-Shirt")).toBeInTheDocument();
  });
});