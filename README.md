# AquaFlow Industries — Pipe & Fittings Catalog Platform

A modern, production-ready catalog website for a Pipe & Fittings manufacturer/supplier that serves wholesale and industrial distribution buyers (plumbers, contractors, distributors, and factories).

Built with **React 18, Vite, Tailwind CSS, Framer Motion, GSAP, Google `<model-viewer>`, Node.js, Express, and MongoDB**.

---

## 🌊 Brand & Visual Identity
- **Palette**: Deep Navy (`#0B2545`), Aqua / Water Blue (`#13A8E0`), Steel Grey (`#8D99AE`), Copper / Brass (`#C77D3A`), Clean White.
- **Typography**: Geometric Sans (Sora) for strong industrial headings and Inter for high-legibility body.
- **Visual Motif**: Water fluid dynamics, animated pipes, hydrostatic pressure gauges, and leak-proof fitting seals.

---

## 📁 Project Structure

```
PipeIndustry/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.jsx    # Tabbed admin dashboard (Products, Categories, Settings)
│   │   │   │   ├── AdminLogin.jsx        # JWT-protected login form with Zod validation
│   │   │   │   ├── CategoryManager.jsx   # Add, edit, and delete product categories
│   │   │   │   ├── ProductForm.jsx       # Add/edit product, specs, colors, image dropzone & .glb
│   │   │   │   ├── ProductList.jsx       # Table/cards, quick price edit, stock toggle, delete modal
│   │   │   │   └── SettingsPanel.jsx     # Edit WhatsApp number, phone, email & brand name
│   │   │   ├── contact/
│   │   │   ├── home/
│   │   │   │   ├── HeroSection.jsx       # Headline, CTA buttons, and interactive SVG tap
│   │   │   │   ├── HowOrderingWorks.jsx  # 3-step wholesale workflow (Browse → Enquire → Deliver)
│   │   │   │   ├── WaterAnimation.jsx    # Interactive SVG pipe & tap with water flow physics
│   │   │   │   ├── WaterBackground.jsx   # Lightweight Canvas water bubbles and ripples
│   │   │   │   ├── WhatWeMake.jsx        # 6 product category cards with pipe-fill animation
│   │   │   │   └── WhyChooseUs.jsx       # 4 pillars, animated counters & ISO/BIS badges
│   │   │   ├── layout/
│   │   │   │   ├── FloatingButtons.jsx   # Persistent WhatsApp button & mobile sticky call bar
│   │   │   │   ├── Footer.jsx            # Industrial footer with shortcuts, standards & copyright
│   │   │   │   ├── Layout.jsx            # Skip links, sticky navbar, and main content container
│   │   │   │   └── Navbar.jsx            # Sticky navbar with exactly 3 links & mobile drawer
│   │   │   └── products/
│   │   │       ├── ModelViewer.jsx       # Google <model-viewer>, AR WebXR/QuickLook & desktop QR
│   │   │       ├── ProductCard.jsx       # Card with image, category, price, swatches & AR badge
│   │   │       ├── ProductFilters.jsx    # Search input, category pills, and stock status filters
│   │   │       ├── ProductGrid.jsx       # Responsive staggered grid (1 to 4 columns)
│   │   │       └── ProductSkeleton.jsx   # Skeleton loading card with pulse animation
│   │   ├── data/
│   │   │   └── seedData.js               # 10 realistic sample products, categories, default contact
│   │   ├── hooks/
│   │   │   └── index.js                  # useInView, useCounter, useReducedMotion, useARSupport, useIsMobile
│   │   ├── pages/
│   │   │   ├── AdminPage.jsx             # Admin route container (/admin)
│   │   │   ├── ContactPage.jsx           # Exactly 3 contact options (WhatsApp, Phone, Gmail)
│   │   │   ├── HomePage.jsx              # Hero, What We Make, Why Choose Us, Ordering Works
│   │   │   ├── ProductDetailPage.jsx     # Detail view, gallery, 3D viewer, AR, and WhatsApp enquiry
│   │   │   └── ProductsPage.jsx          # Public catalog grid with real-time filters
│   │   ├── store/
│   │   │   └── index.js                  # Zustand store (Auth, Products, Settings with dual-mode fallback)
│   │   ├── utils/
│   │   │   └── index.js                  # Currency format (INR), WhatsApp URL generator, JSON-LD
│   │   ├── App.jsx                       # React Router configuration (3 public pages + admin)
│   │   ├── index.css                     # Tailwind layers, button styles, custom animations
│   │   └── main.jsx                      # App root with HelmetProvider & BrowserRouter
│   ├── index.html                        # SEO meta tags, Google Fonts, and Open Graph
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── backend/
    ├── public/
    │   └── uploads/
    │       ├── models/                   # Uploaded .glb & .usdz 3D models
    │       └── products/                 # Processed & optimized WebP product pictures
    ├── src/
    │   ├── controllers/
    │   │   ├── authController.js         # Admin authentication & JWT token generation
    │   │   ├── categoryController.js     # Category CRUD endpoints
    │   │   ├── productController.js      # Product CRUD, Sharp image optimization, stock/price patch
    │   │   └── settingsController.js     # Public read & protected update for contact info
    │   ├── middleware/
    │   │   ├── auth.js                   # JWT verification & admin role verification
    │   │   └── upload.js                 # Multer diskStorage for images and 3D models (.glb/.usdz)
    │   ├── models/
    │   │   ├── Category.js               # Category schema
    │   │   ├── Product.js                # Full Product schema (colors, specs, model3D, stockStatus)
    │   │   ├── Settings.js               # Business settings (WhatsApp, phone, Gmail, businessName)
    │   │   └── User.js                   # Admin user schema with bcrypt password hashing
    │   ├── routes/
    │   │   ├── auth.js                   # /api/auth/login, /api/auth/me
    │   │   ├── categories.js             # /api/categories
    │   │   ├── products.js               # /api/products
    │   │   └── settings.js               # /api/settings
    │   ├── utils/
    │   │   └── model3dAdapter.js         # Swappable 3D generation adapter (Meshy, Tripo3D, Luma)
    │   ├── seed.js                       # Database seeding script for admin & sample catalog
    │   └── server.js                     # Express server setup, CORS, static uploads, healthcheck
    ├── .env.example
    └── package.json
```

---

## 🚀 Quick Start & Setup

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v22)
- **MongoDB** (optional — running without MongoDB automatically activates resilient dual-mode with sample products and mock admin authentication)

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend will start at **http://localhost:3000** (or Vite port).

To build for production:
```bash
npm run build
```

### 3. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm start
```
The backend API will start on **http://localhost:5000**.

To seed initial categories, products, and admin credentials into MongoDB:
```bash
npm run seed
```

---

## 🔐 Admin Authentication & Dashboard

- **Admin URL**: Navigate to `/admin` (intentionally hidden from navbar).
- **Default Credentials**:
  - **Email**: `admin@aquaflow.com`
  - **Password**: `Admin@123456`
- **Features**:
  - Add / edit / delete any product in the catalog.
  - Multi-image upload with live drag-and-drop preview and Sharp image compression.
  - Upload 3D model files (`.glb`).
  - Inline quick toggle between **In Stock** and **Sold Out**.
  - Inline quick price editing directly from the product table.
  - Category manager (create, rename, delete).
  - Settings panel to update company **WhatsApp number**, **Phone number**, and **Gmail address**. Updates reflect across all public pages immediately.

---

## 🔍 3D & Augmented Reality (AR) Implementation

### How It Works:
1. Powered by Google's `<model-viewer>` web component for maximum performance, PBR lighting, and auto-rotation.
2. **AR Support**:
   - On supported mobile devices (Android WebXR / Scene Viewer and iOS Quick Look), users tap **"View in your space"** to place the pipe or fitting in their actual environment at 1:1 scale.
   - On desktop browsers, an interactive **QR Code** is automatically generated so users can scan with their phone camera and launch AR immediately.
3. **Working View Toggle**:
   - For complex fittings and valves, users can toggle between **"Product View"** (3D mesh inspection) and **"Working View"** (fluid flow and mechanical action demo).

### Swapping the 3D Generation Provider (Meshy / Tripo3D / Luma):
The backend includes a swappable adapter at `backend/src/utils/model3dAdapter.js`.
To change the provider, simply update `MODEL3D_PROVIDER` in your `backend/.env`:
```env
# Choose: meshy | tripo3d | luma
MODEL3D_PROVIDER=meshy
MESHY_API_KEY=your_key_here
```
When product photos are uploaded via the admin panel, the adapter submits images to the provider's API, polls generation status, and links the resulting `.glb` file to the product record.

---

## 📱 Page Scope & Navigation Rules

1. **Home (`/`)**:
   - Hero section with interactive pipe-and-tap illustration. Hovering the tap rotates the handle and halts the water stream smoothly; hovering away or tapping restarts the flow.
   - What We Make (6 cards with pipe-fill animation).
   - Why Choose Us (4 pillars, animated counters, certification badges).
   - How Wholesale Ordering Works (3-step strip).
2. **Products (`/products` and `/products/:id`)**:
   - Filter by search keyword, category, and stock status.
   - Product cards show price per unit, color swatches, stock badges, and 3D badge.
   - Product detail displays full specifications, usage guide, 3D model viewer, and direct WhatsApp enquiry prefilled with the product title.
3. **Contact Us (`/contact`)**:
   - **Exactly three direct contact methods**:
     1. **WhatsApp**: Opens `https://wa.me/<number>?text=...` with auto-filled product message.
     2. **Phone**: Tap-to-call `tel:<number>`.
     3. **Gmail**: Direct compose link in Gmail web or native email client.
   - Floating WhatsApp button on all pages.
   - Sticky call bar on mobile screens.

---

## 🌐 Deployment Guidelines

### Frontend (Vercel / Netlify):
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_URL`: `https://your-backend-api.onrender.com/api`

### Backend (Render / Railway):
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  - `PORT`: `5000`
  - `MONGODB_URI`: `mongodb+srv://<user>:<password>@cluster.mongodb.net/pipeindustry`
  - `JWT_SECRET`: Secure random string
  - `CLIENT_URL`: `https://your-frontend.vercel.app`

