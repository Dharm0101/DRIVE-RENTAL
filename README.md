# 🚗 DriveHub — Smart Vehicle Rental Marketplace

A full-stack MERN web application that connects vehicle owners with customers who want to rent vehicles. Features secure authentication, vehicle listing, booking, Razorpay payments (test mode), reviews, and admin management.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎯 Features

### Customer
- Register/Login with JWT authentication
- Search & filter vehicles by category, price, location, fuel type
- View vehicle details with image gallery
- Book vehicles with date selection
- Pay via Razorpay (Test Mode)
- View booking history
- Wishlist favorite vehicles
- Leave reviews & ratings

### Vehicle Owner
- Add/Edit/Delete vehicle listings
- Upload multiple images via Cloudinary
- Set pricing & availability
- Manage incoming bookings (confirm/reject/complete)
- View earnings dashboard with charts

### Admin
- Manage all users (activate/deactivate/delete)
- Approve/reject vehicle listings
- Remove fake or inappropriate listings
- Platform analytics with charts & stats

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Tailwind CSS v3, Redux Toolkit, React Router v6, Framer Motion |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Authentication | JWT + bcrypt |
| Image Storage | Cloudinary |
| Payments | Razorpay (Test Mode) |
| Email | Nodemailer |
| Charts | Recharts |

## 📁 Project Structure

```
DRIVE RENTAL/
├── client/          # React Frontend (Vite)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route-level pages
│   │   ├── redux/        # Redux Toolkit store & slices
│   │   ├── services/     # Axios API service
│   │   ├── hooks/        # Custom React hooks
│   │   ├── utils/        # Helpers & constants
│   │   └── layouts/      # Layout wrappers
│   └── ...
├── server/          # Express Backend
│   ├── config/      # DB, Cloudinary, Razorpay config
│   ├── controllers/ # Route handlers
│   ├── middleware/   # Auth, upload, error handling
│   ├── models/      # Mongoose schemas
│   ├── routes/      # Express routes
│   ├── services/    # Email & payment services
│   ├── utils/       # Helpers & custom errors
│   └── seed/        # Admin seeder
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account
- Razorpay account (for test keys)

### 1. Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Environment Setup

Create `server/.env` based on `server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb+srv://your-connection-string
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXX
RAZORPAY_KEY_SECRET=XXXXXXXXXXXXXXXXXXXXXXXX
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CLIENT_URL=http://localhost:5173
```

### 3. Seed Admin User

```bash
cd server
npm run seed
```
Default admin: `admin@drivehub.com` / `password123`

### 4. Run Development Servers

```bash
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Frontend
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 💳 Razorpay Test Credentials

| Method | Card Number | Expiry | CVV |
|--------|------------|--------|-----|
| Visa | 4111 1111 1111 1111 | Any future date | Any 3 digits |
| Mastercard | 5104 0155 5555 5558 | Any future date | Any 3 digits |
| UPI | success@razorpay | — | — |

## 📡 API Endpoints

| Module | Endpoint | Description |
|--------|----------|-------------|
| Auth | `POST /api/auth/register` | Register user |
| Auth | `POST /api/auth/login` | Login |
| Auth | `GET /api/auth/me` | Get profile |
| Vehicles | `GET /api/vehicles` | List (with filters) |
| Vehicles | `POST /api/vehicles` | Create listing |
| Bookings | `POST /api/bookings` | Create booking |
| Payments | `POST /api/payments/create-order` | Create Razorpay order |
| Payments | `POST /api/payments/verify` | Verify payment |
| Reviews | `POST /api/reviews` | Add review |
| Wishlist | `POST /api/wishlist/:vehicleId` | Toggle wishlist |
| Admin | `GET /api/users` | Manage users |

## 🚀 Deployment

- **Frontend**: Deploy to [Vercel](https://vercel.com)
- **Backend**: Deploy to [Render](https://render.com)

## 📄 License

This project is part of FSD2 coursework (Semester 4).
