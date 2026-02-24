# ShopLite — E-Commerce Assessment

A full-stack e-commerce application with a **Laravel 12 REST API** backend and a **React 18 + Vite** frontend as two fully independent projects.

---

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Backend  | PHP 8.2 · Laravel 12 · MySQL            |
| Frontend | React 18 · React Router 6 · Vite · Axios|
| Database | MySQL 8.x (via XAMPP or native install) |

---

## Project Structure

```
Assessment/
├── backend/    → Laravel REST API     (http://localhost:8000)
└── frontend/   → React + Vite SPA    (http://localhost:5173)
```

---

## Prerequisites

Make sure the following are installed and available on your `PATH`:

| Tool       | Version  | Check command      |
|------------|----------|--------------------|
| PHP        | ≥ 8.2    | `php --version`    |
| Composer   | ≥ 2.x    | `composer --version`|
| Node.js    | ≥ 18.x   | `node --version`   |
| npm        | ≥ 9.x    | `npm --version`    |
| MySQL      | ≥ 8.0    | via XAMPP or native|

> **Using XAMPP?** Start the **MySQL** module from the XAMPP Control Panel before continuing.

---

## 1 — Database Setup

Open your MySQL client (phpMyAdmin, MySQL Workbench, or CLI) and create the database:

```sql
CREATE DATABASE ecommerce_assessment CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or via CLI:

```bash
mysql -u root -p -e "CREATE DATABASE ecommerce_assessment CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

> If your MySQL `root` user has a password, set it in `backend/.env` (see step 2).

---

## 2 — Backend Setup (Laravel)

```bash
cd backend
```

### 2.1 Install PHP dependencies

```bash
composer install
```

### 2.2 Configure environment

```bash
cp .env.example .env
```

Open `backend/.env` and verify / update these values:

```env
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ecommerce_assessment
DB_USERNAME=root
DB_PASSWORD=               # ← add your MySQL password if required
```

### 2.3 Generate application key

```bash
php artisan key:generate
```

### 2.4 Run migrations and seed sample data

```bash
php artisan migrate:fresh --seed
```

This will:
- Create all tables: `products`, `orders`, `order_items` (plus Laravel system tables)
- Seed **8 sample products** across 4 categories (Electronics, Furniture, Kitchen, Footwear)

### 2.5 Start the API server

```bash
php artisan serve --port=8000
```

The API is now available at **http://localhost:8000/api/v1**

---

## 3 — Frontend Setup (React)

Open a **new terminal tab/window**:

```bash
cd frontend
```

### 3.1 Install JS dependencies

```bash
npm install
```

### 3.2 Configure environment

```bash
cp .env.example .env
```

`frontend/.env` should contain:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

> No changes needed unless your backend runs on a different port.

### 3.3 Start the development server

```bash
npm run dev
```

The React app is now available at **http://localhost:5173**

---

## Running (Quick Reference)

Once set up, you only need two commands (in separate terminals):

```bash
# Terminal 1 — backend
cd backend && php artisan serve --port=8000

# Terminal 2 — frontend
cd frontend && npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## API Endpoints

Base URL: `http://localhost:8000/api/v1`

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | `/products`           | Paginated product list (`?search=`, `?category=`, `?page=`) |
| GET    | `/products/{id}`      | Single product detail              |
| POST   | `/orders`             | Place a new order                  |
| GET    | `/orders/{id}`        | Retrieve order with line items     |

### POST `/orders` — Request Body

```json
{
  "customer_name":    "Jane Doe",
  "customer_email":   "jane@example.com",
  "customer_phone":   "+1 555 000 0000",
  "shipping_address": "123 Main St, Springfield",
  "notes":            "Leave at door",
  "items": [
    { "product_id": 1, "quantity": 2 },
    { "product_id": 3, "quantity": 1 }
  ]
}
```

---

## Database Schema

```
products        — id, name, description, price, stock, image_url, category, timestamps
orders          — id, customer_name, customer_email, customer_phone,
                  shipping_address, total_amount, status, notes, timestamps
order_items     — id, order_id (FK), product_id (FK),
                  quantity, unit_price (price snapshot), subtotal, timestamps
```

---

## Environment Variables

### `backend/.env`

| Variable        | Default                  | Description                     |
|-----------------|--------------------------|---------------------------------|
| `APP_KEY`       | *(generated)*            | Laravel encryption key          |
| `APP_URL`       | `http://localhost:8000`  | Backend base URL                |
| `DB_CONNECTION` | `mysql`                  | Database driver                 |
| `DB_HOST`       | `127.0.0.1`              | Database host                   |
| `DB_PORT`       | `3306`                   | Database port                   |
| `DB_DATABASE`   | `ecommerce_assessment`   | Database name                   |
| `DB_USERNAME`   | `root`                   | Database username               |
| `DB_PASSWORD`   | *(empty)*                | Database password               |

### `frontend/.env`

| Variable             | Default                          | Description         |
|----------------------|----------------------------------|---------------------|
| `VITE_API_BASE_URL`  | `http://localhost:8000/api/v1`   | Backend API URL     |

---

## Assumptions

1. **No authentication** — the API is fully public. A production system would require auth on order creation/retrieval.
2. **No payment gateway** — orders are created with `status: pending` immediately.
3. **Cart is ephemeral** — cart state lives in React context and resets on page refresh (no persistence required by spec).
4. **Stock is decremented on order placement** — no reservation/payment confirmation step.
5. **MySQL root with no password** — default XAMPP setup. Add your password to `backend/.env` if needed.
6. **Images are Unsplash CDN URLs** — seeded for demo purposes. A production system would use file uploads.

---

## Running Tests (Backend)

```bash
cd backend
php artisan test
```

Tests use an **in-memory SQLite database** (configured in `phpunit.xml`) — no MySQL required.
