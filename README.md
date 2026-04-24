# ShopMVP — E-commerce Application

A production-ready full-stack e-commerce MVP built with React, Node.js, MongoDB, and Stripe.

## Tech Stack

- **Frontend**: React 18 + Vite, Tailwind CSS, Lucide React
- **Backend**: Node.js + Express (ES Modules)
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (jsonwebtoken + bcryptjs)
- **Payments**: Stripe Payment Intents API

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/your-username/ecommerce-mvp.git
cd ecommerce-mvp
npm run install:all
```

### 2. Configure Environment

Copy `server/.env.example` to `server/.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key
STRIPE_SECRET_KEY=sk_test_...
CLIENT_URL=http://localhost:5173
```

Add a `.env` file to `client/`:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### 3. Run Development Servers

```bash
# Terminal 1 — Backend
npm run dev:server

# Terminal 2 — Frontend
npm run dev:client
```

Frontend runs at `http://localhost:5173`, backend at `http://localhost:5000`.
