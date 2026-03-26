# SmartfarmHub - Quick Reference Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js v14+ installed
- MongoDB account (Atlas or local)
- Google Maps API key

### Quick Setup
```bash
# 1. Navigate to project
cd smart-agri-hub

# 2. Install all dependencies
cd server && npm install && cd ../client && npm install

# 3. Create .env file
# Add your MongoDB URI and Google Maps API key

# 4. Start Backend
cd server && npm run dev

# 5. Start Frontend (in new terminal)
cd client && npm start

# 6. Open http://localhost:3000
```

## 📝 Environment Variables

```env
# .env file in root directory

# MongoDB
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/smartfarmhub

# JWT
JWT_SECRET=your-secret-key-min-32-chars

# Node Environment
NODE_ENV=development
PORT=5000

# Google Maps
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyD...
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔑 Test Accounts

### Create Test Users via API

```bash
# 1. Farmer Account
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rajesh Sharma",
    "email": "farmer@example.com",
    "phone": "9876543210",
    "password": "password123",
    "role": "farmer",
    "latitude": 28.7041,
    "longitude": 77.1025
  }'

# 2. Buyer Account
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Priya Patel",
    "email": "buyer@example.com",
    "phone": "9876543211",
    "password": "password123",
    "role": "buyer",
    "latitude": 28.7050,
    "longitude": 77.1030
  }'

# 3. Worker Account
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Vikram Singh",
    "email": "worker@example.com",
    "phone": "9876543212",
    "password": "password123",
    "role": "worker",
    "latitude": 28.7045,
    "longitude": 77.1020
  }'
```

## 🛣️ Feature Checklist

### Marketplace Features
- [x] Search products by location (10km radius)
- [x] Filter by price
- [x] View seller details
- [x] Product reviews/ratings
- [x] Direct contact with farmer

### Fertilizer Marketplace
- [x] Filter by crop type
- [x] View usage recommendations
- [x] Crop-specific products
- [x] Nearby availability

### Equipment Rental
- [x] Browse equipment
- [x] Compare hourly/daily rates
- [x] Driver options
- [x] Location-based search (20km)

### Jobs Marketplace
- [x] Post farming jobs
- [x] Apply for jobs
- [x] Track applications
- [x] Filter by job type
- [x] Geo-based job discovery (25km)

### Plant Monitoring
- [x] Create monitoring fields
- [x] Log soil moisture/temperature/humidity
- [x] Get smart alerts
- [x] View recommendations
- [x] Health score calculation
- [x] Fertilizer suggestions

### Admin Dashboard
- [x] View user statistics
- [x] Monitor platform activity
- [x] Remove listings/users
- [x] System analytics
- [x] Equipment and product stats

## 📊 Database Collections

### View Sample Data

```bash
# Connect to MongoDB
mongosh

# Switch to database
use smartfarmhub

# View collections
show collections

# Sample queries
db.users.find({ role: "farmer" }).limit(5)
db.products.find({ category: "agri" }).limit(5)
db.equipment.find({ isActive: true }).limit(5)
db.jobs.find({ status: "open" }).limit(5)
db.plantmonitorings.find().limit(5)
```

## 🔌 Common API Calls

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Fresh Tomatoes",
    "category": "agri",
    "price": 25,
    "quantity": 100,
    "unit": "kg",
    "latitude": 28.7041,
    "longitude": 77.1025,
    "address": "Delhi, India"
  }'
```

### Search Products
```bash
curl "http://localhost:5000/api/products/search?query=tomato&minPrice=20&maxPrice=30"
```

### Get Nearby Products
```bash
curl "http://localhost:5000/api/products/nearby?latitude=28.7041&longitude=77.1025&radius=10&category=agri"
```

### Create Job
```bash
curl -X POST http://localhost:5000/api/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Farm Harvest",
    "description": "Need 5 workers for harvesting",
    "jobType": "harvesting",
    "wage": 500,
    "wageType": "daily",
    "workersNeeded": 5,
    "latitude": 28.7041,
    "longitude": 77.1025,
    "address": "Delhi, India"
  }'
```

### Apply for Job
```bash
curl -X POST http://localhost:5000/api/jobs/JOB_ID/apply \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Create Monitoring Field
```bash
curl -X POST http://localhost:5000/api/monitor \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "fieldName": "North Field",
    "cropType": "rice",
    "soilMoisture": 65,
    "temperature": 28,
    "humidity": 75,
    "latitude": 28.7041,
    "longitude": 77.1025
  }'
```

## 🛠️ Troubleshooting

### Issue: MongoDB Connection Failed

**Solution:**
```bash
# Check connection string in .env
# Verify MongoDB is running
# For local MongoDB:
mongod

# For Atlas, whitelist your IP:
- Go to Atlas cluster
- Network Access
- Add your current IP
```

### Issue: Google Maps Not Loading

**Solution:**
```bash
# 1. Get API key from Google Cloud Console
# 2. Enable Maps JavaScript API
# 3. Update .env with key
# 4. Restart frontend app
# 5. Clear browser cache
```

### Issue: Port Already in Use

**Solution (Windows):**
```powershell
# Check what's using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F

# Or use different port
PORT=8000 npm run dev
```

**Solution (macOS/Linux):**
```bash
# Kill process on port 5000
lsof -i :5000
kill -9 <PID>
```

### Issue: CORS Error

**Solution:**
```javascript
// Already configured in server.js
// If still having issues, check:
// 1. Frontend URL matches CORS config
// 2. Authentication header is Bearer format
// 3. Content-Type is application/json
```

## 📁 Important Files to Know

| File | Purpose |
|------|---------|
| `server/server.js` | Main server entry point |
| `client/src/App.js` | React app entry point |
| `server/models/` | Database schemas |
| `server/routes/` | API endpoints |
| `client/src/pages/` | Page components |
| `client/src/services/api.js` | API client |
| `.env` | Configuration |

## 🎯 Development Workflow

### Adding a New Feature

1. **Create Database Model** (if needed)
   ```bash
   # Create file in server/models/
   # Follow existing pattern
   ```

2. **Create Controller**
   ```bash
   # Create file in server/controllers/
   # Add route in server/routes/
   ```

3. **Add API Routes**
   ```bash
   # Update server/routes/
   # Test with curl or Postman
   ```

4. **Create React Component**
   ```bash
   # Add page in client/src/pages/
   # Add route in client/src/App.js
   # Import API service
   ```

5. **Test End-to-End**
   ```bash
   # Start backend
   # Start frontend
   # Test in browser
   ```

## 📱 Pages Map

```
/ (Home)
├── /login
├── /register
├── /marketplace
├── /fertilizers
├── /equipment
├── /jobs
├── /monitoring (protected)
├── /admin (admin only)
└── /profile (protected)
```

## 🔐 Authentication Tokens

### Getting a Token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "farmer@example.com",
    "password": "password123"
  }'

# Response includes token
# Save token for subsequent requests
```

### Using Token
```bash
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📊 Admin Endpoints

### Get Dashboard Stats
```bash
curl http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### Get System Statistics
```bash
curl http://localhost:5000/api/admin/stats \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### Get All Users
```bash
curl "http://localhost:5000/api/admin/users?role=farmer&page=1&limit=20" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

## 🌍 Location Coordinates

### Sample Testing Coordinates

| Location | Latitude | Longitude |
|----------|----------|-----------|
| Delhi | 28.7041 | 77.1025 |
| Mumbai | 19.0760 | 72.8777 |
| Bangalore | 12.9716 | 77.5946 |
| Chennai | 13.0827 | 80.2707 |
| Pune | 18.5204 | 73.8567 |

## 📚 Learn More

- **Backend Setup**: Read SETUP.md
- **Architecture**: Read ARCHITECTURE.md
- **Full Docs**: Read README.md
- **Implementation**: Read IMPLEMENTATION_SUMMARY.md

## 💡 Pro Tips

1. **Testing Products**: Use Postman collection for all API calls
2. **Frontend Development**: Use React DevTools browser extension
3. **Database Debugging**: Use MongoDB Compass to visualize data
4. **API Testing**: Use curl, Postman, or Thunderclient
5. **Performance**: Monitor network tab in browser DevTools

## 🚀 Ready to Code!

The entire platform is set up and ready for:
- ✅ Development and testing
- ✅ Customization and enhancement
- ✅ Deployment to production
- ✅ Scaling and optimization

**Happy coding! 🌾💻**
