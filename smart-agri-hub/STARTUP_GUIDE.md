# 🚀 SmartfarmHub - Startup Guide

## ✅ Installation Complete!

All dependencies are installed and configured. Now let's get both servers running!

## 📋 Prerequisites Check

- ✅ Backend dependencies installed (`node_modules` in server/)
- ✅ Frontend dependencies installed (`node_modules` in client/)
- ✅ `.env` file configured with:
  - `MONGODB_URI` - Your MongoDB connection string
  - `JWT_SECRET` - Your JWT secret key
  - `PORT` - Backend port (5000)
  - `REACT_APP_API_URL` - Frontend API endpoint
  - `REACT_APP_GOOGLE_MAPS_API_KEY` - Google Maps API key

## 🎯 Quick Start (Recommended)

### Method 1: Using Two Terminals (Recommended)

**Terminal 1 - Backend Server:**
```bash
cd server
npm start
```
Expected output:
```
✓ SmartfarmHub API running on port 5000
✓ Environment: development
```

**Terminal 2 - Frontend Server:**
```bash
cd client
npm start
```
Expected output:
```
Compiled successfully!
You can now view smartfarmhub-client in the browser.
Local:            http://localhost:3000
```

Then open **http://localhost:3000** in your browser.

---

### Method 2: Using One Terminal with Concurrently

If you prefer running both from one terminal, install concurrently:

```bash
npm install --save-dev concurrently
```

Then update the root `package.json`:

```json
{
  "scripts": {
    "dev": "concurrently \"cd server && npm start\" \"cd client && npm start\""
  }
}
```

Then run:
```bash
npm run dev
```

---

## 🧪 Testing Your Setup

### 1. Test Backend API

Once backend is running, test the health endpoint:

**PowerShell:**
```powershell
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{"status":"Server is running"}
```

### 2. Test Frontend

Once frontend is running:
- Open http://localhost:3000 in your browser
- You should see the SmartfarmHub home page
- Try the **Register** button to create a test account

### 3. Test Complete Flow

1. **Create Account**: Go to Register page
2. **Login**: Use your credentials to login
3. **View Marketplace**: Browse products (may be empty initially)
4. **Check Admin**: Login as admin to see dashboard

---

## 🔧 Troubleshooting

### "Port 5000 already in use"

The backend is already running. Either:
- Kill the existing process: `taskkill /F /IM node.exe`
- Or use a different port: Change `PORT` in `.env`

### "Port 3000 already in use"

The frontend is already running. Either:
- Kill the existing process: `taskkill /F /IM node.exe`
- Or let React use the next available port (it will ask)

### MongoDB connection error

Check your `.env` file:
```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/smartfarmhub
```

- Verify username and password are correct
- Ensure IP whitelist includes your machine in MongoDB Atlas
- Check cluster name matches exactly

### "nodemon not found"

Run in the server folder:
```bash
npm install
```

### "react-scripts not found"

Run in the client folder:
```bash
npm install
```

---

## 📊 Architecture Check

After both servers are running:

```
Frontend (React)                  Backend (Node.js)
http://localhost:3000      ←→      http://localhost:5000
        ↓                              ↓
   UI Components                  Express Routes
        ↓                              ↓
   API Calls (Axios)             MongoDB Queries
        ↓                              ↓
   localStorage                   JWT Auth
```

---

## 🎨 Testing Features

### 1. Authentication Flow
- Register new account with email/password/role
- Login with credentials
- Logout and verify session

### 2. Marketplace
- View nearby products (requires location)
- Search by category and price
- See product details

### 3. Equipment Rental
- Browse equipment listings
- Check pricing (hourly/daily)
- See driver options

### 4. Jobs
- View available jobs
- Apply for jobs
- Track applications

### 5. Plant Monitoring
- Add field with crop type
- Input soil metrics
- View health score and alerts

### 6. Admin Dashboard (as admin)
- View system stats
- See user distribution
- Monitor product listings

---

## 📝 Common Commands

### Backend
```bash
cd server
npm install          # Install dependencies
npm start           # Start production server
npm run dev         # Start dev server with auto-reload
npm test            # Run tests
```

### Frontend
```bash
cd client
npm install          # Install dependencies
npm start           # Start development server
npm run build       # Build for production
npm test            # Run tests
```

### Database
```bash
# Connect to MongoDB Atlas
mongosh "mongodb+srv://cluster.mongodb.net/smartfarmhub" --apiVersion 1 --username admin
```

---

## 🚀 Next Steps

Once both servers are running successfully:

1. **Create test accounts** with different roles:
   - Farmer (can post products/jobs)
   - Buyer (can search/purchase)
   - Worker (can apply for jobs)
   - Admin (can access dashboard)

2. **Add test data**:
   - Create products
   - Post jobs
   - Add equipment listings
   - Setup plant monitoring fields

3. **Test location features**:
   - Allow browser geolocation
   - Search nearby items
   - View on map

4. **Test monitoring system**:
   - Add field with metrics
   - Generate alerts
   - Check recommendations

---

## 📱 Access Points

| Page | URL | Purpose |
|------|-----|---------|
| Home | http://localhost:3000 | Landing page |
| Register | http://localhost:3000/register | Create account |
| Login | http://localhost:3000/login | Sign in |
| Marketplace | http://localhost:3000/marketplace | Browse products |
| Fertilizers | http://localhost:3000/fertilizers | Specialty crops |
| Equipment | http://localhost:3000/equipment | Rental items |
| Jobs | http://localhost:3000/jobs | Job postings |
| Monitoring | http://localhost:3000/monitoring | Crop health |
| Admin | http://localhost:3000/admin | Admin dashboard |

---

## 🔐 Default Admin Account

For admin testing, you need to create an admin account via:
1. Register page with `admin` role selected
2. Or manually in MongoDB (set role to 'admin')

Once logged in as admin, access `/admin` route.

---

## 📊 Monitoring Health

### Backend Health Check
```bash
# Every 30 seconds, check if backend is healthy
curl http://localhost:5000/api/health
```

### Frontend Status
- Check browser console (F12) for errors
- Look for network requests in DevTools
- Verify API calls are reaching http://localhost:5000/api/*

---

## 🎯 Success Indicators

✅ Backend running on port 5000  
✅ Frontend running on port 3000  
✅ Browser opens automatically at http://localhost:3000  
✅ Can see home page with features  
✅ Register button works  
✅ Login page loads  
✅ Marketplace displays (may be empty)  
✅ All pages load without console errors  

---

## 💡 Pro Tips

1. **Use different terminals**: Keep backend and frontend in separate terminals for easier debugging
2. **Check logs**: Watch both terminal windows for errors
3. **Clear browser cache**: If styles don't load, clear cache (Ctrl+Shift+Delete)
4. **Check MongoDB**: Verify connection before starting
5. **Port forwarding**: If on network, ensure ports are accessible
6. **Environment variables**: Restart both servers after changing `.env`

---

## 🆘 Still Having Issues?

1. Check `MONGODB_URI` in `.env`
2. Verify Google Maps API key is valid
3. Ensure ports 5000 and 3000 are free
4. Check internet connection (MongoDB Atlas needs it)
5. Try clearing node_modules and reinstalling:
   ```bash
   cd server && rm -r node_modules && npm install
   cd ../client && rm -r node_modules && npm install
   ```

---

**You're all set! Start both servers and enjoy SmartfarmHub! 🌾🚀**

Generated: March 25, 2026
Status: Ready to Launch
Next Step: Run servers using Method 1 above
