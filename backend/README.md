# Backend

Express API serving static product data for the luxury e-commerce UI clone.

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies with `npm install`
3. Start with `npm run dev`

## Environment Variables

- `PORT`
- `MONGODB_URI`
- `NODE_ENV`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CORS_ORIGIN`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLOUDINARY_FOLDER` (optional)

## Endpoints

- GET /api/health
- GET /api/products
- GET /api/products/:id
- POST /api/products (auth)
- PUT /api/products/:id (auth)
- DELETE /api/products/:id (auth)
- POST /api/products/:id/reviews (auth)
- POST /api/signup
- POST /api/login
- POST /api/resend-verification
- GET /api/verify-email/:token
- POST /api/forgot-password
- POST /api/reset-password/:token
- GET /api/users/me (auth)
- PUT /api/users/me (auth)
- DELETE /api/users/me (auth)
- GET /api/cart (auth)
- POST /api/cart/items (auth)
- PUT /api/cart/items (auth)
- DELETE /api/cart/items/:productId (auth)
- DELETE /api/cart (auth)
- GET /api/orders (auth)
- GET /api/orders/:id (auth)
- POST /api/orders (auth)
- GET /api/analytics
