import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import { useAuth } from "../context/auth/useAuth";

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return (
      <Alert title="You're already logged in" tone="neutral">
        <div className="mt-2">
          <Link to={from} className="text-sm font-semibold text-gray-900 hover:underline">
            Continue
          </Link>
        </div>
      </Alert>
    );
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-2xl font-bold text-gray-900">Log in</h1>
      <p className="mt-1 text-sm text-gray-600">
        This is a mock login (no backend auth). You'll be redirected back to:{" "}
        <span className="font-medium">{from}</span>
      </p>

      <form
        className="mt-6 space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          setError("");
          const trimmed = email.trim();
          if (!trimmed || !trimmed.includes("@")) {
            setError("Please enter a valid email.");
            return;
          }
          login({ email: trimmed, name });
          navigate(from, { replace: true });
        }}
      >
        {error ? <Alert title="Login failed">{error}</Alert> : null}

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email</span>
          <input
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Name (optional)</span>
          <input
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            autoComplete="name"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Log in
        </button>

        <div className="text-center text-sm">
          <Link to="/" className="font-semibold text-gray-900 hover:underline">
            Back to catalog
          </Link>
        </div>
      </form>
    </div>
  );
}
