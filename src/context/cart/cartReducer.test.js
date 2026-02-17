import { describe, expect, it } from "vitest";
import {
  cartInitialState,
  cartReducer,
  getCartItemCount,
  getCartSubtotal,
} from "./cartReducer";

describe("cartReducer", () => {
  it("adds items, updates quantities, and computes totals", () => {
    const tee = { id: 1, title: "Tee", price: 10, image: "x", category: "Apparel" };
    const mug = { id: 2, title: "Mug", price: 5, image: "y", category: "Accessories" };

    let state = cartInitialState;
    state = cartReducer(state, { type: "ADD_ITEM", payload: { product: tee, quantity: 2 } });
    state = cartReducer(state, { type: "ADD_ITEM", payload: { product: mug, quantity: 1 } });

    expect(state.items).toHaveLength(2);
    expect(getCartItemCount(state.items)).toBe(3);
    expect(getCartSubtotal(state.items)).toBe(25);

    state = cartReducer(state, { type: "SET_QTY", payload: { id: 2, quantity: 4 } });
    expect(getCartItemCount(state.items)).toBe(6);
    expect(getCartSubtotal(state.items)).toBe(40);

    state = cartReducer(state, { type: "REMOVE_ITEM", payload: { id: 1 } });
    expect(state.items).toHaveLength(1);
    expect(getCartItemCount(state.items)).toBe(4);
  });
});
