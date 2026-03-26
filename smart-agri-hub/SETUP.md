# SmartfarmHub Setup Instructions

## Quick Start Guide

### Step 1: MongoDB Setup

#### Option A: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up and create a free account
3. Create a new cluster
4. Get your connection string
5. Update `.env` with your MongoDB URI

#### Option B: Local MongoDB
```bash
# Install MongoDB Community Edition for your OS
# Start MongoDB service

# Connection string:
MONGODB_URI=mongodb://localhost:27017/smartfarmhub
```

### Step 2: Google Maps API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Maps JavaScript API
4. Create API key
5. Add to `.env`:
```env
REACT_APP_GOOGLE_MAPS_API_KEY=your_key_here
```

### Step 3: Environment Variables

Create `.env` file in root directory:

```env
# Backend Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smartfarmhub
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
PORT=5000

# Frontend Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### Step 4: Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Step 5: Create Admin Account

Run the following in MongoDB to create an admin user:

```javascript
db.users.insertOne({
  name: "Admin User",
  email: "admin@smartfarmhub.com",
  phone: "1234567890",
  password: "$2a$10$...", // bcryptjs hashed password
  role: "admin",
  location: {
    type: "Point",
    coordinates: [0, 0]
  },
  isVerified: true,
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or use the registration endpoint with the first account set to admin role.

### Step 6: Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

Visit `http://localhost:3000` in your browser.

## Configuration Details

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb+srv://user:pass@cluster.mongodb.net/db |
| JWT_SECRET | Secret key for JWT tokens | your-secret-key |
| NODE_ENV | Environment mode | development, production |
| PORT | Server port | 5000 |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| REACT_APP_API_URL | Backend API URL | http://localhost:5000/api |
| REACT_APP_GOOGLE_MAPS_API_KEY | Google Maps API key | AIzaSyD... |

## Testing the API

### Using Postman or cURL

#### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Farmer",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "password123",
    "role": "farmer",
    "latitude": 28.7041,
    "longitude": 77.1025
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get Nearby Products
```bash
curl "http://localhost:5000/api/products/nearby?latitude=28.7041&longitude=77.1025&radius=10&category=agri"
```

## Common Issues & Solutions

### MongoDB Connection Error
**Problem:** Cannot connect to MongoDB
**Solution:**
1. Check MongoDB connection string
2. Ensure MongoDB service is running
3. Verify IP whitelist in MongoDB Atlas

### Google Maps Not Loading
**Problem:** Map doesn't show on pages
**Solution:**
1. Verify API key is valid
2. Check if Maps JavaScript API is enabled
3. Ensure `<script>` tag in public/index.html is updated

### CORS Errors
**Problem:** "Access to XMLHttpRequest has been blocked by CORS policy"
**Solution:**
1. Verify CORS is enabled in server.js
2. Check API_URL matches your backend

### Port Already in Use
**Problem:** "Error: listen EADDRINUSE: address already in use :::5000"
**Solution:**
```bash
# Kill the process using the port
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

## Database Indexing

Ensure geospatial indexes are created:

```javascript
// In MongoDB shell
db.users.createIndex({ "location.coordinates": "2dsphere" })
db.products.createIndex({ "location.coordinates": "2dsphere" })
db.equipment.createIndex({ "location.coordinates": "2dsphere" })
db.jobs.createIndex({ "location.coordinates": "2dsphere" })
db.plantmonitorings.createIndex({ "location.coordinates": "2dsphere" })
```

## Production Deployment

### Backend (Node.js)

1. **Use Environment-Specific .env**
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://production-user:password@production-cluster.mongodb.net/smartfarmhub
JWT_SECRET=production-secret-key
PORT=8080
```

2. **Deploy to Heroku, AWS, DigitalOcean, etc.**

3. **Use Process Manager (PM2)**
```bash
npm install -g pm2
pm2 start server.js --name "smartfarmhub-api"
```

### Frontend (React)

1. **Build for production**
```bash
cd client
npm run build
```

2. **Deploy to Vercel, Netlify, or any static host**

## Performance Tips

1. **Enable Caching** - Use Redis for session storage
2. **Optimize Images** - Compress product/equipment images
3. **Database Indexes** - Already configured for geospatial queries
4. **API Pagination** - Implemented for large datasets
5. **Lazy Loading** - Implement in React components

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Set MONGODB_URI to production database
- [ ] Enable authentication on all protected routes
- [ ] Validate all user inputs
- [ ] Implement rate limiting
- [ ] Use environment variables for sensitive data
- [ ] Enable CORS only for your domain

## Next Steps

1. Customize branding and theme colors
2. Add email notifications
3. Implement payment gateway (optional)
4. Add more IoT sensor integrations
5. Mobile app development
6. Analytics and reporting enhancements

## Support & Documentation

- Backend API Docs: Check server.js and routes/
- Frontend Components: Check src/components/
- Database Models: Check server/models/

---

**Ready to launch SmartfarmHub! 🚀🌾**
