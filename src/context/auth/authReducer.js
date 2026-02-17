export const AUTH_STORAGE_KEY = "rr_auth";

export const authInitialState = {
  isAuthenticated: false,
  user: null,
};

export function authReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return action.payload || authInitialState;

    case "LOGIN":
      return { isAuthenticated: true, user: action.payload };

    case "LOGOUT":
      return authInitialState;

    default:
      return state;
  }
}

export function readAuthFromStorage() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.isAuthenticated !== "boolean") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeAuthToStorage(state) {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}
