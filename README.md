# Rimowa Clone

A full-stack luxury e-commerce website UI clone inspired by the RIMOWA website layout and user experience. This project focuses on UI/UX only, uses no brand assets, and serves dummy data from a simple Express API.

## Project Overview

- Premium-inspired layout with a hero section and featured collections
- Product listing with reusable cards
- Product details with dynamic routing
- Backend API serving static JSON data for easy future DB migration

## Tech Stack

**Frontend**
- React.js
- React Router
- JavaScript
- CSS / Bootstrap / Tailwind

**Backend**
- Node.js
- Express.js
- REST APIs

**Planned Database**
- MongoDB (planned)

## Features

**Frontend**
- Responsive home page with hero and featured collections
- Products grid using reusable `ProductCard` component
- Product details page with dynamic routing
- Shared layout components: navbar and footer
- API data fetch via `fetch` (proxy-enabled)

**Backend**
- REST endpoints serving static JSON / dummy data
- Controller and route separation for scalability
- CORS enabled for frontend integration

## Architecture

- React UI renders pages and calls the API through a local proxy
- Express API serves product data from a static JSON module
- Routes delegate to controllers to keep logic isolated and scalable
- Data layer is designed for a future swap to MongoDB

## Tech Decisions

- React Router keeps navigation client-side and mirrors real storefront flows
- Express with controller/route separation keeps API logic clean and scalable
- Static JSON data removes DB setup while preserving realistic API contracts
- Proxy setup keeps frontend API calls simple during local development

## Project Structure

```
Rimowa Clone/
  frontend/
    public/
      index.html
    src/
      components/
      pages/
      styles/
      App.js
      index.js
    package.json
  backend/
    src/
      controllers/
      data/
      routes/
      app.js
      server.js
    package.json
  README.md
```

## API Endpoints (Dummy Data)

Base URL: `http://localhost:5000/api`

- `GET /products` - List all products
- `GET /products/:id` - Get a single product by id

## Installation and Setup

1. Clone the repository.
2. Install dependencies:

   **Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

   **Frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. Open the app in your browser at `http://localhost:3000`.

> The frontend uses a `proxy` to `http://localhost:5000` for API requests.

## Future Enhancements

- Add MongoDB database integration
- Authentication and user profiles
- Shopping cart and checkout flow
- Admin dashboard for product management
- Payment gateway integration
- Product search and filtering

## Legal Disclaimer

This project is for educational purposes only. It is a UI/UX clone and does not include any copyrighted assets or proprietary brand content.

## Author

**E-Commerce**
- LinkedIn:
