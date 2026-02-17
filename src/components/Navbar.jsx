import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/cart/useCart";
import { useAuth } from "../context/auth/useAuth";

function NavItem({ to, children, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-medium ${
          isActive ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { itemCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <NavItem to="/" end>
            React Retail
          </NavItem>
          <NavItem to="/cart">Cart ({itemCount})</NavItem>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="hidden text-sm text-gray-600 sm:block">
                Signed in as <span className="font-medium">{user?.email}</span>
              </div>
              <button
                type="button"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <NavItem to="/login">Log in</NavItem>
          )}
        </div>
      </div>
    </header>
  );
}
