# ECab+ 🚗

A **taxi/ride-hailing management system** built with **Node.js** and **Angular**. Complete admin dashboard for managing users, drivers, pricing, and rides.

## ✨ Key Features

- **User & Driver Management** - CRUD operations, profile management, status control
- **Geographic System** - Countries, cities with Google Autocomplete integration
- **Dynamic Pricing** - Distance/time-based fares, vehicle-specific rates
- **Ride Management** - Create, track, and manage rides with real-time updates
- **Payment Integration** - Stripe gateway, card management, automatic billing
- **Real-time Communication** - Socket.io, push notifications, email/SMS alerts

## 🛠️ Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Socket.io, Stripe, Nodemailer, Twilio  
**Frontend:** Angular 11, Bootstrap 4, DataTables, SweetAlert2  
**Database:** MongoDB with aggregation pipelines and indexing

## 🚀 Quick Start

**Prerequisites:** Node.js (v14+), MongoDB (v4.4+), Angular CLI (v11+)

```bash
# Clone and install
git clone https://github.com/your-username/ecab_plus.git
cd ecab_plus

# Backend setup
cd back_End && npm install

# Frontend setup  
cd ../front_End && npm install

# Start MongoDB and run servers
cd ../back_End && npm run dev    # Backend: http://localhost:3000
cd ../front_End && ng serve      # Frontend: http://localhost:4200
```

**Environment Setup:** Create `back_End/config.env`:
```env
connectionURL=mongodb://localhost:27017/
AUTH_SECRET_KEY=your_secret_key
PORT=3000
# Add Stripe, Email, SMS configs as needed
```

## 📁 Project Structure

```
ecab_plus/
├── back_End/              # Node.js Backend
│   ├── server.js         # Main entry point
│   ├── server/
│   │   ├── controller/   # Business logic
│   │   ├── model/       # MongoDB schemas
│   │   ├── routes/      # API endpoints
│   │   └── middleware/  # Auth, validation, files
│   └── assets/img/      # Uploaded images
│
├── front_End/            # Angular Frontend
│   └── src/app/
│       ├── pages/       # Main modules (users, drivers, rides)
│       ├── shared/      # Reusable components
│       └── core/        # Authentication & guards
```

## 🔧 Main API Endpoints

```
Authentication:  POST /api/auth/login, /api/auth/logout
Users:          GET|POST|PATCH|DELETE /api/users
Drivers:        GET|POST|PATCH|DELETE /api/drivers/list  
Countries:      GET|POST /api/countries
Cities:         GET|POST /api/cities
Vehicle Types:  GET|POST /api/vehicle-types
Pricing:        GET|POST /api/vehicle-pricing
```

## 🎯 Usage

1. **Setup**: Configure Countries → Cities → Vehicle Types → Pricing
2. **Users**: Add/manage passengers with profile and payment info
3. **Drivers**: Register drivers, approve/decline, assign vehicles
4. **Rides**: Create bookings, track status, manage assignments
5. **Dashboard**: Monitor all activities through admin interface at `http://localhost:4200`

## 🔒 Security & Deployment

**Security:** Session-based auth, input validation, file upload security, CORS protection, bcrypt password hashing

**Production Deployment:**
```bash
# Backend with PM2
npm install -g pm2
pm2 start server.js --name "ecab-backend"

# Frontend build
ng build --prod
# Serve dist/ folder with Nginx/Apache
```
