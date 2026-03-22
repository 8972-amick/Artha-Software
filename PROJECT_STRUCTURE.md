# Artha - Project Structure

## 📂 Folder Structure

```
artha/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js           # MongoDB connection
│   │   ├── controllers/        # Route handlers
│   │   │   ├── auth.controller.js
│   │   │   ├── user.controller.js
│   │   │   ├── product.controller.js
│   │   │   ├── order.controller.js
│   │   │   ├── contact.controller.js
│   │   │   └── blog.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── error.middleware.js
│   │   ├── models/             # Mongoose schemas
│   │   │   ├── User.model.js
│   │   │   ├── Product.model.js
│   │   │   ├── Order.model.js
│   │   │   ├── Contact.model.js
│   │   │   └── Blog.model.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── user.routes.js
│   │   │   ├── product.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── contact.routes.js
│   │   │   └── blog.routes.js
│   │   ├── seeds/
│   │   │   └── seed.js         # Database seeding
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/                   # React + Vite SPA
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Landing.jsx     # ✨ Animated hero, stats, features, testimonials, CTA
│   │   │   ├── Features.jsx
│   │   │   ├── Pricing.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── BlogPost.jsx
│   │   │   ├── FAQ.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js          # Axios instance
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── package.json                # Root - run both with npm run dev
├── .gitignore
├── README.md
└── PROJECT_STRUCTURE.md
```

## 🚀 Quick Start

1. **Copy environment files:**
   - `backend/.env.example` → `backend/.env`
   - Add your MongoDB URI, JWT_SECRET, Stripe keys

2. **Start MongoDB** (local or use MongoDB Atlas)

3. **Install & run:**
   ```bash
   npm run install:all
   npm run dev
   ```
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

4. **Optional - seed products:**
   ```bash
   cd backend && npm run seed
   ```

## 🎨 Design Features

- **Animated Landing Page**: Framer Motion hero, floating gradients, stagger animations
- **Dark/Light Theme**: System preference + manual toggle, no flash on load
- **Fully Responsive**: Mobile-first, collapsible nav, stacked layouts
- **Glassmorphism**: Subtle glass effects on nav and cards
- **Gradient accents**: Primary blue + violet gradient theme
- **Tailwind CSS**: Utility-first, custom animations, Outfit + JetBrains Mono fonts

## 📄 Pages Overview

| Page | Purpose |
|------|---------|
| Landing | Hero, stats, features, testimonials, CTA |
| Features | 9 feature cards with icons |
| Pricing | Toggle monthly/yearly, 3 tiers, Stripe checkout |
| About | Mission, story, values |
| Contact | Form + contact info |
| Blog | Post list from API |
| Blog Post | Single post view |
| FAQ | Accordion Q&A |
| Login/Register | Auth forms |
| Dashboard | User licenses & downloads (protected) |
