# ResQMeal Frontend

The frontend of ResQMeal is a React-based single-page application built with Vite. It provides user interfaces for three roles: Customers (Users), Food Providers (Hotels), and Administrators.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Component Overview](#component-overview)
- [Environment Setup](#environment-setup)
- [Building for Production](#building-for-production)

## ✨ Features

- **Multi-Role Authentication**: Separate login interfaces for Users, Hotels, and Admins
- **Dynamic Food Marketplace**: Browse and search surplus food listings
- **Shopping Cart**: Add items and manage orders
- **Real-Time Notifications**: Order status updates and alerts
- **Order Management**: Track orders and view history
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Protected Routes**: Role-based access control

## 🛠️ Tech Stack

- **React**: 19.2.4 - UI library
- **Vite**: 8.0.1 - Lightning-fast build tool
- **React Router DOM**: 7.13.1 - Client-side routing
- **Axios**: 1.13.6 - HTTP client
- **Tailwind CSS**: 4.2.2 - Utility-first CSS
- **ESLint**: Code quality and standards

## 🚀 Getting Started

### Prerequisites

- Node.js v14+
- npm v6+

### Installation

1. Navigate to frontend directory
   ```bash
   cd frontend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create `.env.local` file
   ```bash
   cp .env.example .env.local
   ```

4. Start development server
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── NotificationsPopup.jsx      # Real-time notifications
│   ├── ProtectedRoute.jsx           # Role-based route protection
│   └── SplashScreen.jsx             # Loading splash screen
├── pages/
│   ├── Admin.jsx                    # Admin dashboard
│   ├── AdminLogin.jsx               # Admin authentication
│   ├── Cart.jsx                     # Shopping cart
│   ├── FoodList.jsx                 # Food item display
│   ├── Home.jsx                     # Landing page
│   ├── Hotel.jsx                    # Hotel dashboard
│   ├── HotelLogin.jsx               # Hotel authentication
│   ├── HotelRegister.jsx            # Hotel registration
│   ├── UserDashboard.jsx            # User profile
│   ├── UserLogin.jsx                # User authentication
│   ├── UserOrders.jsx               # Order history
│   └── UserSignup.jsx               # User registration
├── App.jsx                          # Main app component
├── App.css                          # App-level styles
├── main.jsx                         # Application entry point
├── index.css                        # Global styles
└── assets/                          # Static assets
```

## 📜 Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with Hot Module Replacement (HMR)

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist/` directory

### Preview
```bash
npm run preview
```
Preview the production build locally

### Linting
```bash
npm run lint
```
Run ESLint to check code quality

## 🧩 Component Overview

| Component | Purpose |
|-----------|---------|
| **Home.jsx** | Landing page with app overview |
| **FoodList.jsx** | Display available food items |
| **Cart.jsx** | Shopping cart and checkout |
| **UserLogin.jsx** | Customer login interface |
| **UserSignup.jsx** | Customer registration |
| **UserDashboard.jsx** | User profile and settings |
| **UserOrders.jsx** | Order history and tracking |
| **HotelLogin.jsx** | Food provider authentication |
| **HotelRegister.jsx** | Food provider registration |
| **Hotel.jsx** | Food provider dashboard |
| **Admin.jsx** | Administrator control panel |
| **AdminLogin.jsx** | Admin authentication |
| **NotificationsPopup.jsx** | Real-time notification display |
| **ProtectedRoute.jsx** | Role-based access control |

## 🔧 Environment Setup

Create `.env.local` file in the `frontend/` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:5000/api` |

## 🏗️ Building for Production

1. Build the application
   ```bash
   npm run build
   ```

2. The optimized production files will be in the `dist/` directory

3. Deploy `dist/` to your hosting service (Vercel, Netlify, etc.)

### Production Environment Variables

For production, set:
```env
VITE_API_BASE_URL=https://your-api-domain.com/api
```

## 🔐 ESLint Configuration

The frontend uses ESLint with React and React Hook rules. Configuration is in `eslint.config.js`.

Run linting:
```bash
npm run lint
```

## 🌐 Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder
```

### Traditional Hosting
1. Build the app: `npm run build`
2. Upload `dist/` folder to your web server

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

For backend documentation, see [../backend/README.md](../backend/README.md)

**Latest Update**: May 2026
