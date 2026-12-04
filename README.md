# Multi-Vendor E-Commerce & Inventory Management System

A full-stack marketplace where multiple vendors sell products, customers browse and order, and admins manage the platform.

---

## Features

**Authentication**
- JWT-based login and registration
- BCrypt password hashing
- Role-based access: ADMIN, VENDOR, CUSTOMER

**Customer**
- Browse and search products by name and category
- Add to cart, update quantities, remove items
- Simulated checkout (no real payment)
- Order history and order detail view

**Vendor**
- Add, edit, delete own products
- View inventory stock levels
- View orders containing their products
- Update order status

**Admin**
- Dashboard with platform statistics
- View all users, vendors, products, orders
- Manage product categories (CRUD)

---

## Technology Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 19, Vite 8, React Router DOM 7, Axios |
| Backend   | Java 21, Spring Boot 3.2, Maven         |
| Security  | Spring Security, JWT (jjwt 0.11.5), BCrypt |
| Database  | MySQL 8, Spring Data JPA, Hibernate     |
| Testing   | JUnit 5, Spring Boot Test, H2 (in-memory) |

---

## Project Structure

```
marketplace/
  backend/          Spring Boot application
  frontend/         React + Vite application
  database/         SQL init script
README.md
.gitignore
```

### Backend package layout

```
com.marketplace/
  config/       SecurityConfig, DataSeeder
  controller/   REST controllers
  service/      Business logic
  repository/   Spring Data JPA interfaces
  entity/       JPA entities
  dto/          Request/response objects
  security/     JwtUtil, JwtAuthFilter, UserDetailsServiceImpl
  exception/    GlobalExceptionHandler, custom exceptions
```

---

## Database Schema

| Table        | Key columns                                              |
|--------------|----------------------------------------------------------|
| users        | id, name, email (unique), password, role, created_at     |
| categories   | id, name (unique), description                           |
| products     | id, name, price, stock, vendor_id, category_id           |
| carts        | id, customer_id (unique)                                 |
| cart_items   | id, cart_id, product_id, quantity                        |
| orders       | id, customer_id, total_amount, status, created_at        |
| order_items  | id, order_id, product_id, vendor_id, quantity, unit_price|

---

## Prerequisites

- Java 21+
- Maven 3.9+
- MySQL 8
- Node.js 18+

---

## Setup & Run

### 1. MySQL

```sql
CREATE DATABASE marketplace_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend

```bash
cd marketplace/backend

# Set environment variables (or edit application.properties directly for dev)
set DB_USERNAME=root
set DB_PASSWORD=your_password
set JWT_SECRET=your-secret-at-least-32-chars-long

mvn spring-boot:run
```

Backend starts on **http://localhost:8080**

On first startup, `DataSeeder` automatically creates seed users, categories, and 10 products.

### 3. Frontend

```bash
cd marketplace/frontend
npm install
npm run dev
```

Frontend starts on **http://localhost:5173**

---

## Environment Variables

| Variable      | Default (dev only)                                    | Required in prod |
|---------------|-------------------------------------------------------|------------------|
| `DB_USERNAME` | `root`                                                | Yes              |
| `DB_PASSWORD` | *(empty)*                                             | Yes              |
| `JWT_SECRET`  | `ThisIsAVeryLongSecretKeyForJWTThatMustBeAtLeast256BitsLong!` | Yes |

Copy `backend/src/main/resources/application.properties.example` to `application.properties` and fill in values.

---

## Development Login Credentials

> These are seeded automatically on first startup. **Never use in production.**

| Role     | Email                        | Password      |
|----------|------------------------------|---------------|
| Admin    | admin@marketplace.com        | admin123      |
| Vendor 1 | vendor1@marketplace.com      | vendor123     |
| Vendor 2 | vendor2@marketplace.com      | vendor123     |
| Customer | alice@example.com            | customer123   |
| Customer | bob@example.com              | customer123   |

---

## API Endpoints

### Auth
| Method | Path                  | Access  |
|--------|-----------------------|---------|
| POST   | /api/auth/register    | Public  |
| POST   | /api/auth/login       | Public  |

### Products
| Method | Path                  | Access         |
|--------|-----------------------|----------------|
| GET    | /api/products         | Public         |
| GET    | /api/products/{id}    | Public         |
| POST   | /api/products         | VENDOR         |
| PUT    | /api/products/{id}    | VENDOR (owner) |
| DELETE | /api/products/{id}    | VENDOR (owner) |

### Categories
| Method | Path                        | Access  |
|--------|-----------------------------|---------|
| GET    | /api/categories             | Public  |
| POST   | /api/admin/categories       | ADMIN   |
| PUT    | /api/admin/categories/{id}  | ADMIN   |
| DELETE | /api/admin/categories/{id}  | ADMIN   |

### Cart
| Method | Path                  | Access   |
|--------|-----------------------|----------|
| GET    | /api/cart             | CUSTOMER |
| POST   | /api/cart/items       | CUSTOMER |
| PUT    | /api/cart/items/{id}  | CUSTOMER |
| DELETE | /api/cart/items/{id}  | CUSTOMER |

### Orders
| Method | Path                  | Access          |
|--------|-----------------------|-----------------|
| POST   | /api/orders/checkout  | CUSTOMER        |
| GET    | /api/orders/my-orders | CUSTOMER        |
| GET    | /api/orders/{id}      | CUSTOMER, ADMIN |

### Vendor
| Method | Path                          | Access |
|--------|-------------------------------|--------|
| GET    | /api/vendor/products          | VENDOR |
| GET    | /api/vendor/orders            | VENDOR |
| PUT    | /api/vendor/orders/{id}/status| VENDOR |

### Admin
| Method | Path                  | Access |
|--------|-----------------------|--------|
| GET    | /api/admin/dashboard  | ADMIN  |
| GET    | /api/admin/users      | ADMIN  |
| GET    | /api/admin/vendors    | ADMIN  |
| GET    | /api/admin/orders     | ADMIN  |

---

## Test Results

```
Tests run: 15, Failures: 0, Errors: 0, Skipped: 0
```

Covered:
- User registration with BCrypt hashing
- Duplicate email rejection
- Login with correct/wrong credentials
- Role always set to CUSTOMER on public registration
- Vendor product creation and ownership enforcement
- Cart add/update/remove
- Checkout stock reduction
- Empty cart checkout rejection
- Insufficient stock checkout rejection

---

## Known Limitations

- No real payment processing (simulated checkout only)
- No email verification
- No image upload (image URLs only)
- Vendor accounts must be created by an admin or via seed data
- No pagination on product/order lists

---

## Implementation Checklist

### Backend
- [x] Spring Boot project with Maven
- [x] MySQL datasource configuration
- [x] JPA entities: User, Category, Product, Cart, CartItem, Order, OrderItem
- [x] All repositories with custom queries
- [x] JWT authentication (register, login, token validation)
- [x] BCrypt password hashing
- [x] Spring Security with role-based endpoint protection
- [x] CORS configured for React dev server
- [x] AuthService, ProductService, CartService, OrderService, CategoryService, AdminService
- [x] Global exception handler with JSON error responses
- [x] Transactional checkout with stock reduction and cart clearing
- [x] Vendor ownership validation on product operations
- [x] Admin dashboard statistics
- [x] Seed data (1 admin, 2 vendors, 2 customers, 5 categories, 10 products)
- [x] H2 in-memory database for tests
- [x] 15 unit/integration tests passing

### Frontend
- [x] Vite + React project
- [x] Axios API client with JWT interceptor
- [x] AuthContext with localStorage persistence
- [x] Protected routes by role
- [x] Navbar with role-aware links
- [x] Home page
- [x] Login page
- [x] Register page
- [x] Product listing with search and category filter
- [x] Product detail with add-to-cart
- [x] Customer dashboard
- [x] Shopping cart (add, update, remove)
- [x] Checkout page
- [x] Order history
- [x] Order detail
- [x] Vendor dashboard
- [x] Vendor product management (add, edit, delete)
- [x] Vendor orders with status update
- [x] Admin dashboard with stats
- [x] Admin users list
- [x] Admin vendors list
- [x] Admin products list
- [x] Admin categories CRUD
- [x] Admin orders list
- [x] Toast notifications
- [x] Loading spinners
- [x] Empty state messages
- [x] Responsive CSS

### Infrastructure
- [x] application.properties with env variable support
- [x] application.properties.example
- [x] Test application.properties (H2)
- [x] database/init.sql
- [x] .gitignore
- [x] README.md
