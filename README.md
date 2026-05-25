# LUXORA — Premium 3D E-Commerce

A portfolio-quality, fully responsive 3D e-commerce website built with React, Vite, Tailwind CSS, Framer Motion, and React Three Fiber.

![LUXORA](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat&logo=three.js)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat&logo=tailwind-css)

## Features

### Design
- Dark luxury theme with light mode toggle
- Glassmorphism UI effects
- Modern gradient accents
- Professional typography (Inter + Playfair Display)
- Mobile-first responsive layout

### 3D Experience (React Three Fiber)
- Rotating 3D shoe, headphones, and smartphone models
- Interactive mouse-controlled rotation
- Particle background effects
- Environment reflections and contact shadows
- OrbitControls for drag-to-rotate

### E-Commerce
- 12 products across 4 categories
- Search, category filter, price filter, sorting
- Shopping cart with sidebar and full page
- Wishlist with persistent storage
- Quick view modal
- Product detail pages with 3D viewer

### Marketing Sections
- Flash Sale with live countdown timer
- AI Personalized Deals recommendations
- Mega Campaign promotional cards
- Premium Membership plans
- Animated statistics counters
- Customer testimonials
- Newsletter subscription

### Extra UX
- Loading screen animation
- Scroll progress indicator
- Back-to-top button
- Animated custom cursor (desktop)
- Page transitions with Framer Motion
- Scroll-triggered animations

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| React Three Fiber | 3D rendering |
| @react-three/drei | 3D helpers |
| React Router DOM | Routing |
| Zustand | State management |
| React Icons | Icon library |

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd premium-3d-ecommerce

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
premium-3d-ecommerce/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/       # Navbar, Footer, Layout
│   │   ├── sections/     # Hero, FlashSale, Testimonials, etc.
│   │   ├── three/        # 3D models (Shoe, Headphones, Phone)
│   │   └── ui/           # ProductCard, CartSidebar, LoadingScreen
│   ├── data/
│   │   └── products.js   # Product catalog & categories
│   ├── hooks/
│   │   └── useScrollAnimation.js
│   ├── pages/            # Home, Shop, Cart, About, Contact, etc.
│   ├── store/
│   │   └── useStore.js   # Zustand global state
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Pages

| Route | Page |
|---|---|
| `/` | Home — Hero, ads, 3D showcases |
| `/shop` | Shop — Search, filters, product grid |
| `/product/:id` | Product Details — 3D viewer, add to cart |
| `/categories` | Categories — Browse by category |
| `/cart` | Cart — Full cart with checkout summary |
| `/wishlist` | Wishlist — Saved products |
| `/about` | About Us — Company story & values |
| `/contact` | Contact — Contact form |

## Portfolio Tips

1. Deploy to **Vercel** or **Netlify** for a live demo link
2. Record a **screen capture** showing 3D interactions
3. Add to GitHub with topics: `react`, `threejs`, `ecommerce`, `portfolio`
4. Link from LinkedIn featured section

## License

MIT — Free to use for portfolio and learning purposes.

---

Built with passion for modern web experiences.
