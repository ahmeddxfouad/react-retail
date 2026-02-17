# React Retail

A React e-commerce frontend built with Vite, React Router, React Query, Context + reducers, and Tailwind CSS.

This app includes:
- Product catalog and product detail pages
- Cart management (add, update quantity, remove, subtotal/item count)
- Mock authentication with protected checkout route
- Checkout flow with order submission to a mock API
- Order confirmation page
- Unit and integration tests with Vitest + React Testing Library

## Tech Stack

- React 19
- Vite (rolldown-vite)
- React Router
- TanStack React Query
- Context + reducers (cart/auth)
- Tailwind CSS
- Express mock API
- Vitest + React Testing Library

## Prerequisites

- Node.js 18+
- npm

Check versions:

```bash
node -v
npm -v
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the mock API server (terminal 1):

```bash
npm run dev:api
```

API runs on `http://localhost:5174` by default.

3. Start the frontend app (terminal 2):

```bash
npm run dev
```

App runs on `http://localhost:5173` by default.

## Available Scripts

- `npm run dev` - start Vite dev server
- `npm run dev:api` - start Express mock API server
- `npm run build` - production build
- `npm run preview` - preview production build
- `npm run lint` - run ESLint
- `npm test` - run Vitest (watch mode)
- `npm run test:run` - run Vitest once

## App Routes

- `/` - catalog page
- `/products/:id` - product detail page
- `/cart` - cart page
- `/login` - login page
- `/checkout` - protected checkout page
- `/confirmation` - order confirmation page

## Mock API

Mock API source: `api/server.js`

Endpoints:

- `GET /api/products` - list products
- `GET /api/products/:id` - product detail
- `POST /api/orders` - create order

Example order payload:

```json
{
  "items": [
    { "id": 1, "title": "React Retail T-Shirt", "price": 19.99, "quantity": 2 }
  ],
  "customer": {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "address": "123 Main St"
  }
}
```

Note: Orders are stored in memory and reset when the API server restarts.

## Testing

Run all tests once:

```bash
npm test -- --run
```

Current tests include:
- Unit test for cart reducer logic
- Integration test for add-to-cart flow

## Project Structure (Key Files)

- `src/App.jsx` - route definitions
- `src/main.jsx` - app bootstrap, providers
- `src/context/cart/*` - cart reducer/context/hook
- `src/context/auth/*` - auth reducer/context/hook
- `src/pages/*` - app pages
- `src/components/*` - reusable UI components
- `api/server.js` - mock backend

## Notes

- Cart and auth state are persisted via `localStorage`.
- Last successful order is cached in `sessionStorage` for confirmation fallback.
