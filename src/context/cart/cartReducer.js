export const CART_STORAGE_KEY = "rr_cart";

export const cartInitialState = { items: [] };

function clampQty(qty) {
  const n = Number(qty);
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(99, Math.floor(n)));
}

function normalizeItem(product, quantity) {
  return {
    id: Number(product.id),
    title: product.title,
    price: Number(product.price),
    image: product.image,
    category: product.category,
    quantity: clampQty(quantity),
  };
}

export function cartReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return action.payload || cartInitialState;

    case "ADD_ITEM": {
      const { product, quantity = 1 } = action.payload;
      const id = Number(product.id);
      const existing = state.items.find((i) => i.id === id);

      if (existing) {
        const nextQty = clampQty(existing.quantity + Number(quantity || 1));
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: nextQty } : i
          ),
        };
      }

      return { ...state, items: [...state.items, normalizeItem(product, quantity)] };
    }

    case "SET_QTY": {
      const { id, quantity } = action.payload;
      const nId = Number(id);
      const nextQty = clampQty(quantity);
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === nId ? { ...i, quantity: nextQty } : i
        ),
      };
    }

    case "REMOVE_ITEM": {
      const id = Number(action.payload.id);
      return { ...state, items: state.items.filter((i) => i.id !== id) };
    }

    case "CLEAR":
      return cartInitialState;

    default:
      return state;
  }
}

export function readCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.items)) return null;
    return {
      items: parsed.items
        .map((i) => ({
          ...i,
          id: Number(i.id),
          price: Number(i.price),
          quantity: clampQty(i.quantity),
        }))
        .filter((i) => Number.isFinite(i.id) && Number.isFinite(i.price)),
    };
  } catch {
    return null;
  }
}

export function writeCartToStorage(state) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function getCartItemCount(items) {
  return items.reduce((sum, i) => sum + (Number(i.quantity) || 0), 0);
}

export function getCartSubtotal(items) {
  return items.reduce(
    (sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 0),
    0
  );
}
