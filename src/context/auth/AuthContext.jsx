import React, { createContext, useEffect, useMemo, useReducer } from "react";
import {
  authInitialState,
  authReducer,
  readAuthFromStorage,
  writeAuthToStorage,
} from "./authReducer";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, authInitialState);

  useEffect(() => {
    const stored = readAuthFromStorage();
    if (stored) dispatch({ type: "HYDRATE", payload: stored });
  }, []);

  useEffect(() => {
    writeAuthToStorage(state);
  }, [state]);

  const value = useMemo(() => {
    return {
      ...state,
      login: ({ email, name }) => {
        const user = {
          email: email?.trim() || "user@example.com",
          name: name?.trim() || "Guest",
        };
        dispatch({ type: "LOGIN", payload: user });
      },
      logout: () => dispatch({ type: "LOGOUT" }),
    };
  }, [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
