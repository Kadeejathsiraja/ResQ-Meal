# ResQMeal - Food Rescue & Surplus Redistribution Platform

ResQMeal is a comprehensive web-based platform designed to reduce food waste and redistribute surplus food from hotels, restaurants, and food providers directly to consumers and charitable organizations. The platform facilitates secure transactions, real-time notifications, and integrated order management with administrator verification.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Project Overview

ResQMeal addresses critical gaps in existing food rescue platforms by providing:

- **Unified Marketplace**: Direct food provider-to-consumer marketplace in a single platform
- **Real-Time Inventory**: Dynamic food listing with instant inventory tracking
- **Secure Payments**: Administrator-verified payment workflows with transaction security
- **Multi-Role System**: Separate interfaces for Users (Buyers), Hotels (Sellers), and Admins
- **Real-Time Notifications**: Integrated notification system for order updates and alerts
- **Quality Assurance**: Food provider verification and quality documentation

## ✨ Features

### For Users (Buyers)
- Browse available surplus food from hotels
- Add items to cart and place orders
- Secure payment processing with admin verification
- Real-time order status tracking
- Notification alerts for order updates
- Order history and management

### For Hotels (Sellers)
- Register and authenticate as food provider
- List surplus food items with descriptions and pricing
- Manage active listings and inventory
- View incoming orders
- Track order fulfillment
- Receive real-time notifications

### For Administrators
- Dashboard for platform oversight
- User and hotel verification
- Payment verification and settlement
- Order monitoring and dispute resolution
- System-wide analytics and reporting

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19.2.4
- **Build Tool**: Vite 8.0.1
- **Routing**: React Router DOM 7.13.1
- **HTTP Client**: Axios 1.13.6
- **Styling**: Tailwind CSS 4.2.2
- **Linting**: ESLint

### Backend
- **Runtime**: Node.js
- **Framework**: Express 5.2.1
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **File Upload**: Multer 2.1.1
- **Environment**: dotenv
- **CORS**: Enabled for cross-origin requests

## 📁 Project Structure

```
RESQ-MEAL/
├── frontend/                          # React frontend application
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   ├── pages/                    # Page components
│   │   ├── App.jsx                   # Main app component
│   │   ├── main.jsx                  # Entry point
│   │   └── index.css                 # Global styles
│   ├── public/                       # Static assets
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── README.md
│
├── backend/                           # Express backend application
│   ├── models/                       # MongoDB schemas
│   │   ├── User.js                  # User model
│   │   ├── Food.js                  # Food listing model
│   │   ├── Order.js                 # Order model
│   │   └── Notification.js          # Notification model
│   ├── routes/                       # API routes
│   │   ├── authRoutes.js            # Authentication endpoints
│   │   ├── foodRoutes.js            # Food CRUD endpoints
│   │   ├── orderRoutes.js           # Order management endpoints
│   │   └── notificationRoutes.js    # Notification endpoints
│   ├── middleware/                   # Custom middleware
│   │   └── auth.js                  # JWT authentication
│   ├── uploads/                      # Uploaded food images
│   ├── server.js                     # Main server file
│   ├── package.json
│   └── README.md
│
├── ResQMeal_Literature_Review.md     # Academic literature review
└── README.md                         # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v14+ 
- **npm** v6+ or yarn
- **MongoDB** (local or cloud Atlas)
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/RESQ-MEAL.git
   cd RESQ-MEAL
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

## 🔑 Environment Variables

### Backend (.env)

Create a `.env` file in the `backend/` directory:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/resqmeal
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

### Frontend (.env.local)

Create a `.env.local` file in the `frontend/` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

See `.env.example` files in respective directories for more details.

## ▶️ Running the Application

### Backend Server

```bash
cd backend
npm start
# or
node server.js
```

The backend will run on `http://localhost:5000`

### Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

### Build for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:** Ready to deploy as-is to Node.js hosting

## 📚 API Documentation

Complete API documentation is available in [backend/README.md](backend/README.md)

### Main API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/food` | List all food items |
| POST | `/api/food` | Create food listing (hotels) |
| POST | `/api/orders` | Place order |
| GET | `/api/orders/:id` | Get order details |
| GET | `/api/notifications` | Get user notifications |

## 🗄️ Database Schema

### User Model
```
- _id (ObjectId)
- email (String, unique)
- password (String, hashed)
- name (String)
- phone (String)
- userType (String: 'user', 'hotel', 'admin')
- isVerified (Boolean)
- createdAt (Date)
```

### Food Model
```
- _id (ObjectId)
- hotelId (ObjectId, ref: User)
- name (String)
- description (String)
- price (Number)
- quantity (Number)
- image (String, file path)
- expiryTime (Date)
- createdAt (Date)
```

### Order Model
```
- _id (ObjectId)
- userId (ObjectId, ref: User)
- hotelId (ObjectId, ref: User)
- foodId (ObjectId, ref: Food)
- quantity (Number)
- totalPrice (Number)
- status (String: 'pending', 'confirmed', 'picked-up', 'completed')
- paymentStatus (String: 'pending', 'verified', 'failed')
- createdAt (Date)
```

### Notification Model
```
- _id (ObjectId)
- userId (ObjectId, ref: User)
- message (String)
- type (String: 'order', 'payment', 'system')
- isRead (Boolean)
- createdAt (Date)
```

## 📋 Pre-Git Checklist

Before pushing to Git:

- [ ] All dependencies installed (`npm install` in both directories)
- [ ] `.env` files created with valid credentials (NOT committed)
- [ ] `.gitignore` properly configured
- [ ] No console.log or debug code left
- [ ] `npm audit` run and vulnerabilities fixed
- [ ] Both frontend and backend tested locally
- [ ] No hardcoded secrets or credentials
- [ ] All README files reviewed and updated

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/your-feature`)
2. Commit changes (`git commit -m 'Add your feature'`)
3. Push to branch (`git push origin feature/your-feature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see LICENSE file for details.

## 📞 Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

**Last Updated**: May 2026
**Version**: 1.0.0-beta
