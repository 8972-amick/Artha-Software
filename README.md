# Artha - Software Product Platform

A fully responsive software promotion and sales website built with the **MERN stack** (MongoDB, Express, React, Node.js).

## 🚀 Features

- **Awesome Animated Landing Page** - Stunning hero, feature showcases, testimonials
- **Product Pages** - Features, pricing, demos, comparisons
- **User Authentication** - Sign up, login, password reset
- **Pricing & Checkout** - Stripe integration for software sales
- **Blog/Resources** - SEO-friendly content marketing
- **Contact & Support** - Forms, FAQ, help center
- **User Dashboard** - License management, downloads, account settings
- **Admin Panel** - User management, analytics, content
- **Fully Responsive** - Mobile-first, tablet, desktop
- **Dark/Light Theme** - System preference + manual toggle
- **Performance Optimized** - Lazy loading, code splitting, image optimization

## 📁 Project Structure

```
artha/
├── backend/          # Node.js + Express API
├── frontend/         # React + Vite application
├── package.json      # Root scripts
└── README.md
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Stripe account (for payments)

### Installation

```bash
# Install all dependencies
npm run install:all

# Copy environment files and add your keys
# backend/.env
# frontend/.env
```

### Environment Variables

**backend/.env**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/artha
JWT_SECRET=your-super-secret-jwt-key
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CLIENT_URL=http://localhost:5173
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Run Development

```bash
# Run both frontend and backend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Production Build

```bash
npm run build
npm start
```

## 🎨 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Framer Motion, Tailwind CSS |
| Backend | Node.js, Express, MongoDB, Mongoose |
| Auth | JWT, bcrypt |
| Payments | Stripe |
| Deployment | Vercel (frontend), Render/Railway (backend) |

## 📄 License

MIT
