# Lava Suchi - Restaurant Ordering System

A modern restaurant ordering interface for **Lava Suchi**, built with React and Vite. The project includes public browsing pages and protected customer features such as login, cart, checkout, and orders.

## Screenshots

### Home

<p align="center">
  <img src="docs/screenshots/home.png" alt="Lava Suchi home page" width="900">
</p>

### Menu

<p align="center">
  <img src="docs/screenshots/menu.png" alt="Lava Suchi menu page" width="900">
</p>

### Login

<p align="center">
  <img src="docs/screenshots/login.png" alt="Lava Suchi login page" width="900">
</p>

### About

<p align="center">
  <img src="docs/screenshots/about.png" alt="Lava Suchi about page" width="900">
</p>

## Features

- Responsive restaurant home page.
- Public menu preview and category browsing.
- User registration and login.
- Shopping cart and checkout.
- Order history.
- Admin dashboard for authorized users.
- About and contact pages.
- JWT authentication through the REST API.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React 19, Vite, React Router |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| API requests | Axios |
| Backend | Node.js, Express |
| Database | MySQL, Sequelize |
| Authentication | JWT |

## Main Pages

| Page | Route |
|---|---|
| Home | `/` |
| Menu | `/menu` |
| Menu item details | `/menu/:id` |
| About | `/about` |
| Contact | `/contact` |
| Login | `/login` |
| Register | `/register` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| Orders | `/orders` |
| Admin dashboard | `/admin` |

## Prerequisites

Before running the project, install:

- [Node.js](https://nodejs.org/) 18 or newer
- npm
- [MySQL](https://www.mysql.com/)

## Installation

The repository contains separate backend and frontend applications.

### 1. Clone the repository

```bash
git clone https://github.com/EslamSameh2003/Restaurant-Ordering-System.git
cd Restaurant-Ordering-System
```

### 2. Install backend dependencies

Run this command from the repository root:

```bash
npm install
```

### 3. Configure the backend database

Create a `.env` file in the repository root:

```env
PORT=3000

DB_NAME=restaurant_ordering
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_PORT=3306
DB_HOST=127.0.0.1
DB_DIALECT=mysql

JWT_SECRET=your_jwt_secret
```

Create the database in MySQL:

```sql
CREATE DATABASE restaurant_ordering;
```

### 4. Start the backend

From the repository root:

```bash
npm run dev
```

The API will run at:

```text
http://127.0.0.1:3000
```

The backend uses `/api` endpoints. For example:

```text
http://127.0.0.1:3000/api/auth
http://127.0.0.1:3000/api/food
http://127.0.0.1:3000/api/categories
```

### 5. Install frontend dependencies

Open a second terminal and run:

```bash
cd view
npm install
```

### 6. Start the frontend

From the `view` folder:

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

The Vite development server proxies `/api` requests to `http://localhost:3000`.

## Build for Production

From the `view` folder:

```bash
npm run build
```

The production files are generated in:

```text
view/dist
```

To preview the production build:

```bash
npm run preview
```

## Frontend Structure

```text
view/
├── docs/screenshots/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── food/
│   │   └── layout/
│   ├── context/
│   ├── data/
│   ├── pages/
│   │   ├── Admin/
│   │   ├── Auth/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── FoodDetails/
│   │   ├── Home/
│   │   ├── Menu/
│   │   ├── Orders/
│   │   └── Contact/
│   ├── routes/
│   ├── services/
│   └── utils/
└── package.json
```

## API Configuration

The frontend reads `VITE_API_BASE_URL` from `view/.env`. The default configuration is:

```env
VITE_API_BASE_URL=/api
```

In development, Vite forwards API requests to the backend through `vite.config.js`.

## Security Notes

- Do not commit `.env` files or database credentials.
- Use a strong random value for `JWT_SECRET`.
- Change any example database passwords before deployment.
- Use HTTPS and secure environment variables in production.

## Author

**Eslam Sameh**

[GitHub](https://github.com/EslamSameh2003)
