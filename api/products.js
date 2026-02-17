import { fetchJson } from "./client";

export const productKeys = {
  all: ["products"],
  list: () => [...productKeys.all, "list"],
  detail: (id) => [...productKeys.all, "detail", Number(id)],
};

export function getProducts() {
  return fetchJson("/api/products");
}

export function getProduct(id) {
  return fetchJson(`/api/products/${id}`);
}

export function submitOrder(orderPayload) {
  return fetchJson("/api/orders", {
    method: "POST",
    body: JSON.stringify(orderPayload),
  });
}