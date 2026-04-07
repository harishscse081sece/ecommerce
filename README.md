# 🛍️ ShopZone — MERN E-Commerce Platform

A full-stack e-commerce web application built with MongoDB, Express.js, React.js, and Node.js.

## Features

- **JWT Authentication** — Secure login & registration
- **Role-Based Access** — Admin and Customer roles
- **Product Catalog** — Browse, search, and filter products
- **Shopping Cart** — Persistent cart with quantity controls
- **Order Management** — Place orders and track history
- **Admin Dashboard** — Full CRUD for products, orders, and users

## Project Structure

```
Ecommerce/
├── backend/
│   ├── controllers/     # Business logic
│   ├── middleware/      # JWT auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── seed.js          # Database seeder
│   ├── server.js        # Entry point
│   └── .env             # Environment variables
└── frontend/
    └── src/
        ├── api/         # Axios instance
        ├── components/  # Navbar, ProductCard, ProtectedRoute
        ├── context/     # Auth & Cart context
        └── pages/       # All page components
```

## Quick Start

### Prerequisites
- Node.js v16+
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Backend Setup
```bash
cd backend
npm install
# Edit .env with your MongoDB URI and JWT secret
npm run dev        # Starts on http://localhost:5000
```

### 2. Seed the Database (optional but recommended)
```bash
cd backend
node seed.js
```
This creates:
- **Admin**: `admin@shopzone.com` / `admin123`
- **User**: `john@example.com` / `user123`
- 8 sample products

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start          # Starts on http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/products` | Public |
| POST | `/api/products` | Admin |
| PUT | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |
| POST | `/api/orders` | User |
| GET | `/api/orders/my` | User |
| GET | `/api/orders` | Admin |
| PUT | `/api/orders/:id/status` | Admin |
| GET | `/api/users` | Admin |
| DELETE | `/api/users/:id` | Admin |

## Tech Stack

- **Frontend**: React.js, React Router, Axios, React Toastify
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **Auth**: JWT + bcryptjs
