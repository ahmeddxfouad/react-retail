import React, { createContext, useEffect, useMemo, useReducer } from "react";
import {
  cartInitialState,
  cartReducer,
  getCartItemCount,
  getCartSubtotal,
  readCartFromStorage,
  writeCartToStorage,
} from "./cartReducer";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, cartInitialState);

  useEffect(() => {
    const stored = readCartFromStorage();
    if (stored) dispatch({ type: "HYDRATE", payload: stored });
  }, []);

  useEffect(() => {
    writeCartToStorage(state);
  }, [state]);

  const value = useMemo(() => {
    const itemCount = getCartItemCount(state.items);
    const subtotal = getCartSubtotal(state.items);
    return {
      items: state.items,
      itemCount,
      subtotal,
      addItem: (product, quantity = 1) =>
        dispatch({ type: "ADD_ITEM", payload: { product, quantity } }),
      setQty: (id, quantity) =>
        dispatch({ type: "SET_QTY", payload: { id, quantity } }),
      removeItem: (id) => dispatch({ type: "REMOVE_ITEM", payload: { id } }),
      clear: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export { CartContext };
