# ShopSphere 🌐🛒

ShopSphere is a production-grade, full-stack E-Commerce Product Catalog application designed with clean architecture, robust state management, and an interactive, responsive modern UI. 

This application features a dual-database model: it integrates securely with a cloud-hosted **MongoDB Atlas** database in production, but gracefully falls back to a **persistent local JSON storage engine** if no database URI is detected, enabling instant out-of-the-box functionality in development and testing environments.

---

## 🎨 Design & Aesthetic Choice
- **Aesthetic**: Minimalist Swiss & Professional Modern High-Contrast.
- **Color Palette**: Pristine whites, rich slate darks, glowing blue accents, and subtle neutral grays.
- **Typography**: Paired display and body structures with **Inter** (sans-serif) and **JetBrains Mono** (for status keys, order IDs, and numeric readouts).
- **Animations**: Fluid CSS micro-interactions, responsive hover transitions, pulsing loading skeletons, and interactive state indicators.

---

## 🚀 Key Features

### 💻 Client Side (Vite + React)
- **Home Directory**: Implements a high-contrast Hero section, categorical quick-filters, dynamic featured trending products, customer reviews, and a responsive newsletter feed.
- **Catalog Directory**: Includes interactive keyword search, filter lists by categories (Electronics, Accessories, Furniture), sliding budget ranges, sorting, and full client-side page pagination.
- **Detailed Product View**: Features thumbnail photo gallery selectors, quantity control triggers, related item recommendations, and a certified customer reviews post board.
- **Active Shopping Cart**: Supports persistent item additions, removals, and real-time quantity adjustments. Computes tax thresholds (12% flat rate) and free shipping bounds (orders > $150).
- **Authentication**: Custom login and register forms with secure redirect handling. Includes **Capstone Seed Accounts** shortcuts to preview customer and administrator profiles immediately.
- **Dashboard Control Panel**: Secure dashboard for administrators with:
  - Metrics tracking: Gross Revenue, SKUs listed, Orders placed, and Member profiles.
  - CRUD SKU Managers: Register new products, update images (with Unsplash shortcuts), or delete listings.
  - Delivery Dispatch: View all placed client orders and toggle delivery dispatch tags.
  - Users catalog: Monitor registered accounts and permission tiers.

### 🔌 Server Side (Express + Node + Mongoose)
- **Secure JWT Auth**: Fully signed JSON Web Tokens using native `crypto` HMAC signatures. Excludes raw passwords from database logs with secure PBKDF2 salting.
- **Unified DB Repository**: Seamlessly routes actions to Mongoose schemas if `MONGODB_URI` is provided, but handles reads and writes via a local structured JSON store otherwise.
- **REST Endpoints**:
  - `POST /api/register` & `POST /api/login` (Authentication)
  - `GET /api/products` (Filters, sorting, searching, pagination) & `GET /api/products/:id` (Details)
  - `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id` (Admin CRUD)
  - `POST /api/products/:id/reviews` (Submit rating feedback)
  - `GET /api/cart`, `POST /api/cart`, `DELETE /api/cart/:id` (Session cart synchronization)
  - `POST /api/orders`, `GET /api/orders` (Order dispatch and retrieval)
  - `PUT /api/orders/:id/deliver` (Deliver orders)
  - `GET /api/users` (Users catalog list)

---

## 📁 Project Folder Structure

```
ShopSphere/
├── data/                    # Local JSON persistent storage directory
│   └── db.json              # Persistent JSON mock database
├── server/                  # Backend REST API directory
│   ├── auth.ts              # Salted PBKDF2 Hashing & pure JWT engine
│   ├── db.ts                # Unified Database Controller (MongoDB vs Local JSON)
│   ├── middleware.ts        # Route protection & Admin checking filters
│   └── routes.ts            # REST API Router
├── src/                     # Frontend Client application
│   ├── assets/              # Static vector and image assets
│   ├── components/          # Reusable shared React elements
│   │   ├── Navbar.tsx       # Desktop and mobile responsive drawers
│   │   ├── Footer.tsx       # Dynamic year, categorization lists
│   │   ├── ProductCard.tsx  # Interactive stars, tags, hover indicators
│   │   └── SkeletonLoader.tsx # Pulse loader for catalog grids
│   ├── context/             # React Context API global state
│   │   └── ShopContext.tsx  # Central State Engine (User, Cart, Orders, API proxies)
│   ├── pages/               # High-fidelity view layouts
│   │   ├── Home.tsx         # Hero layout, categories, newsletter
│   │   ├── Products.tsx     # Full catalog, search, filter sidebar, pages
│   │   ├── ProductDetails.tsx # Thumb galleries, reviews, related suggestions
│   │   ├── Cart.tsx         # Quantities list, receipt calculation, Checkout form
│   │   ├── Login.tsx        # Centered card, pre-seeded credential loaders
│   │   ├── Register.tsx     # Account generation panel
│   │   ├── Dashboard.tsx    # Sales stats, SKU CRUD, dispatch controls, members
│   │   └── NotFound.tsx     # Elegant 404 page redirect route
│   ├── types.ts             # Core interface declarations (Product, User, Order)
│   ├── App.tsx              # Primary routing mapping
│   ├── index.css            # Styles, tailwind configuration, custom fonts
│   └── main.tsx             # DOM entry point
├── server.ts                # Primary full-stack server setup entry
├── package.json             # NPM package dependencies and launch scripts
└── vite.config.ts           # Frontend bundler configuration
```

---

## 💻 Local Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/shopsphere.git
   cd shopsphere
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (using `.env.example` as a template):
   ```env
   PORT=3000
   JWT_SECRET=any_strong_signing_key_here
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/shopsphere?retryWrites=true&w=majority
   ```
   *Note: If `MONGODB_URI` is omitted, the application will operate flawlessly on local JSON.*

4. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` to preview the full-stack application.

---

## 🚀 Certified Production Deployment Guide

### 1. MongoDB Atlas Setup (Database)
1. Register for a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a Shared Cluster and choose a cloud provider (e.g., AWS, GCP) and region.
3. Go to **Database Access** and create a database user with Read/Write privileges.
4. Go to **Network Access** and select "Allow Access From Anywhere" (`0.0.0.0/0`) or whitelist your Render server IP range.
5. In **Clusters**, click **Connect**, select **Connect your application**, and copy the Connection String URI. Replace `<password>` with your user's password.

### 2. Render Deployment (Backend Server)
1. Create an account on [Render](https://render.com).
2. Click **New +** and choose **Web Service**. Connect your GitHub repository.
3. Configure the service settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
4. Add the following **Environment Variables** in Render's configuration dashboard:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `<any-secure-signing-key>`
   - `MONGODB_URI` = `<your-mongodb-atlas-uri-string>`
5. Click **Deploy Web Service** and copy your active Service URL (e.g. `https://shopsphere-api.onrender.com`).

### 3. Vercel Deployment (Frontend Client)
1. Sign in to [Vercel](https://vercel.com) and click **Add New** -> **Project**.
2. Select your GitHub repository.
3. Set the **Framework Preset** to `Vite` or select Other.
4. Set the build parameters:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. In the **Environment Variables** panel, proxy any API targets by defining:
   - `VITE_API_URL` = `<your-render-web-service-url>` *(Our context API functions are structured to hit absolute paths if specified, or default to relative endpoints under Express)*
6. Click **Deploy**. Vercel will bundle the static build and host it.

---

## 🛠️ API Documentation

### Auth
- `POST /api/register`
  - Body: `{ "name": "John", "email": "john@example.com", "password": "password" }`
  - Returns: User JSON with signed JWT `token`.
- `POST /api/login`
  - Body: `{ "email": "john@example.com", "password": "password" }`
  - Returns: Authenticated User JSON with `token`.

### Products
- `GET /api/products` - Returns paginated list of catalog items matching queries (e.g. `?search=watch&category=Accessories&sort=priceAsc&page=1&limit=8`).
- `GET /api/products/:id` - Details of a single SKU.
- `POST /api/products` (Admin Only) - Creates new catalog SKU.
- `PUT /api/products/:id` (Admin Only) - Edits SKU.
- `DELETE /api/products/:id` (Admin Only) - Deletes SKU.
- `POST /api/products/:id/reviews` (User Only) - Appends certified feedback.

### Cart
- `GET /api/cart` (User Only) - Fetches the authenticated persistent cart.
- `POST /api/cart` (User Only) - Adds/updates an item quantity.
- `DELETE /api/cart/:id` (User Only) - Deletes item from cart.

### Orders
- `POST /api/orders` (User Only) - Registers checkout. Clears the customer's cart.
- `GET /api/orders` - Fetches the customer's orders, or all system orders if admin.
- `PUT /api/orders/:id/deliver` (Admin Only) - Flags order as delivered.

---

## 🔮 Future Enhancements
- **Acoustic Sound Previews**: Integrate interactive sound samples on product detailed pages.
- **Dynamic Stripe Gateway Integration**: Upgrade checkouts with Stripe popups.
- **Advanced Inventory Warnings**: Set up automated low-stock warnings.
