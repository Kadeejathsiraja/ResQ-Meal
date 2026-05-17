# ResQMeal Backend API

The backend of ResQMeal is built with Express.js and MongoDB, providing RESTful APIs for user authentication, food management, order processing, and real-time notifications.

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Middleware](#middleware)
- [Authentication](#authentication)
- [Error Handling](#error-handling)
- [Running the Server](#running-the-server)

## 🚀 Getting Started

### Prerequisites

- Node.js v14+
- npm v6+
- MongoDB (local or MongoDB Atlas)

### Installation

1. Navigate to backend directory
   ```bash
   cd backend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create `.env` file
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB URI and JWT secret

5. Start the server
   ```bash
   npm start
   ```

   Or with auto-reload (install nodemon first):
   ```bash
   npm install -D nodemon
   npm run dev
   ```

The server will run on `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── models/
│   ├── User.js                      # User schema (user, hotel, admin)
│   ├── Food.js                      # Food listing schema
│   ├── Order.js                     # Order schema
│   └── Notification.js              # Notification schema
├── routes/
│   ├── authRoutes.js                # Authentication endpoints
│   ├── foodRoutes.js                # Food CRUD endpoints
│   ├── orderRoutes.js               # Order management endpoints
│   └── notificationRoutes.js        # Notification endpoints
├── middleware/
│   └── auth.js                      # JWT authentication middleware
├── uploads/                         # Directory for food images
├── server.js                        # Main server configuration
├── package.json
├── .env.example
└── README.md
```

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Response Format

All responses follow a standard JSON format:

**Success Response (200)**
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation successful"
}
```

**Error Response (4xx/5xx)**
```json
{
  "success": false,
  "message": "Error description",
  "error": { /* error details */ }
}
```

---

## 🔐 Authentication Endpoints

### `POST /api/auth/signup`

Register a new user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "phone": "9999999999",
  "userType": "user"
}
```

**User Types:** `user`, `hotel`, `admin`

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "userId",
    "email": "user@example.com",
    "name": "John Doe",
    "userType": "user",
    "token": "jwt_token_here"
  },
  "message": "User registered successfully"
}
```

**Error (400):**
```json
{
  "success": false,
  "message": "User already exists"
}
```

---

### `POST /api/auth/login`

User login

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "userId",
    "email": "user@example.com",
    "name": "John Doe",
    "userType": "user",
    "token": "jwt_token_here"
  },
  "message": "Login successful"
}
```

---

## 🍔 Food Endpoints

### `GET /api/food`

Get all food listings

**Query Parameters:**
- `hotelId` (optional): Filter by hotel
- `limit` (optional): Number of items per page (default: 10)
- `page` (optional): Page number (default: 1)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "foodId",
      "hotelId": "hotelUserId",
      "name": "Biryani",
      "description": "Delicious vegetable biryani",
      "price": 150,
      "quantity": 5,
      "image": "path/to/image.jpg",
      "expiryTime": "2024-05-17T18:30:00Z",
      "createdAt": "2024-05-17T12:00:00Z"
    }
  ],
  "total": 1,
  "page": 1
}
```

---

### `POST /api/food`

Create new food listing (Hotel only)

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body:**
```
- name: string
- description: string
- price: number
- quantity: number
- expiryTime: ISO date string
- image: file (JPG, PNG)
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "foodId",
    "hotelId": "hotelUserId",
    "name": "Biryani",
    "description": "Delicious vegetable biryani",
    "price": 150,
    "quantity": 5,
    "image": "uploads/food_1234567.jpg",
    "expiryTime": "2024-05-17T18:30:00Z"
  },
  "message": "Food item created successfully"
}
```

---

### `GET /api/food/:id`

Get specific food item

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "foodId",
    "hotelId": { /* hotel details */ },
    "name": "Biryani",
    "description": "Delicious vegetable biryani",
    "price": 150,
    "quantity": 5,
    "image": "uploads/food_1234567.jpg",
    "expiryTime": "2024-05-17T18:30:00Z"
  }
}
```

---

### `PUT /api/food/:id`

Update food item (Hotel owner only)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "quantity": 3,
  "price": 140
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated food item */ },
  "message": "Food item updated successfully"
}
```

---

### `DELETE /api/food/:id`

Delete food item (Hotel owner only)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Food item deleted successfully"
}
```

---

## 🛒 Order Endpoints

### `POST /api/orders`

Create new order

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "foodId": "foodId",
  "quantity": 2,
  "hotelId": "hotelUserId"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "orderId",
    "userId": "buyerUserId",
    "foodId": "foodId",
    "hotelId": "hotelUserId",
    "quantity": 2,
    "totalPrice": 300,
    "status": "pending",
    "paymentStatus": "pending",
    "createdAt": "2024-05-17T12:00:00Z"
  },
  "message": "Order created successfully"
}
```

---

### `GET /api/orders`

Get user's orders

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `status` (optional): Filter by status (pending, confirmed, picked-up, completed)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "orderId",
      "userId": "buyerUserId",
      "foodId": { /* food details */ },
      "hotelId": { /* hotel details */ },
      "quantity": 2,
      "totalPrice": 300,
      "status": "pending",
      "paymentStatus": "pending",
      "createdAt": "2024-05-17T12:00:00Z"
    }
  ]
}
```

---

### `GET /api/orders/:id`

Get specific order

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "orderId",
    "userId": { /* user details */ },
    "foodId": { /* food details */ },
    "hotelId": { /* hotel details */ },
    "quantity": 2,
    "totalPrice": 300,
    "status": "pending",
    "paymentStatus": "pending"
  }
}
```

---

### `PUT /api/orders/:id`

Update order status

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "status": "confirmed",
  "paymentStatus": "verified"
}
```

**Allowed Statuses:** pending, confirmed, picked-up, completed

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated order */ },
  "message": "Order updated successfully"
}
```

---

## 🔔 Notification Endpoints

### `GET /api/notifications`

Get user notifications

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `limit` (optional): Default 20
- `read` (optional): Filter by read status (true/false)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "notificationId",
      "userId": "userId",
      "message": "Your order has been confirmed",
      "type": "order",
      "isRead": false,
      "createdAt": "2024-05-17T12:00:00Z"
    }
  ],
  "total": 5,
  "unread": 3
}
```

---

### `POST /api/notifications/mark-read`

Mark notification as read

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "notificationId": "notificationId"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

## 🗄️ Database Schema

### User Schema

```javascript
{
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  phone: String,
  userType: {
    type: String,
    enum: ['user', 'hotel', 'admin'],
    default: 'user'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

### Food Schema

```javascript
{
  hotelId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: String,
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  image: String,
  expiryTime: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

### Order Schema

```javascript
{
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  hotelId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  foodId: {
    type: Schema.Types.ObjectId,
    ref: 'Food',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'picked-up', 'completed', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'verified', 'failed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

### Notification Schema

```javascript
{
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['order', 'payment', 'system'],
    default: 'system'
  },
  isRead: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

---

## 🔐 Middleware

### Authentication Middleware (`auth.js`)

Verifies JWT token from the `Authorization` header.

**Usage:**
```javascript
const authMiddleware = require('./middleware/auth');

router.get('/protected-route', authMiddleware, (req, res) => {
  // req.user contains decoded JWT
  const userId = req.user.id;
});
```

**Authorization Header Format:**
```
Authorization: Bearer <jwt_token>
```

---

## ⚠️ Error Handling

### Common Error Codes

| Status | Error | Description |
|--------|-------|-------------|
| 400 | Bad Request | Invalid input or missing required fields |
| 401 | Unauthorized | Invalid or missing JWT token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists (e.g., duplicate email) |
| 500 | Server Error | Internal server error |

---

## 🔧 Environment Variables

Create `.env` file with:

```env
# MongoDB Connection
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/resqmeal

# JWT Secret (change this to a strong value)
JWT_SECRET=your_super_secret_jwt_key_change_this

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
```

---

## ▶️ Running the Server

### Development Mode

```bash
npm start
```

Or with auto-reload:
```bash
npm install -D nodemon
npm run dev
```

### Production Mode

```bash
NODE_ENV=production npm start
```

---

## 📝 Additional Notes

- All timestamps are in ISO 8601 format (UTC)
- File uploads are stored in the `uploads/` directory
- JWT tokens expire after 7 days (configurable in auth middleware)
- Use HTTPS in production for secure token transmission
- Implement rate limiting in production
- Keep `.env` file secure and never commit it to version control

---

For frontend documentation, see [../frontend/README.md](../frontend/README.md)

**Latest Update**: May 2026
