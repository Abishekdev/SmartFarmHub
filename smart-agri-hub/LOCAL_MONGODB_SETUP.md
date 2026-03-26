# 🗄️ Using Local MongoDB for Development

## Quick Setup (2 Minutes)

If you're having trouble connecting to MongoDB Atlas, you can use a **local MongoDB** instance for development.

---

## Installation

### Windows

1. **Download MongoDB Community:**
   ```
   https://www.mongodb.com/try/download/community
   ```

2. **Run the installer:**
   - Accept default settings
   - MongoDB will install and start automatically
   - Runs on `localhost:27017`

3. **Verify it's running:**
   ```bash
   netstat -ano | findstr :27017
   ```
   Should show `LISTENING`

### Mac

```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu/Debian)

```bash
# Add MongoDB repository
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
```

---

## Configure Your Application

### Update .env File

Change your `server/.env`:

**From (Atlas):**
```env
MONGODB_URI=mongodb+srv://adminabishek:Abishek%409442@smarfarmhub.r0po1pn.mongodb.net/?appName=smarfarmhub
```

**To (Local):**
```env
MONGODB_URI=mongodb://localhost:27017/smartfarmhub
```

---

## Start Your Application

```bash
# Terminal 1 - Start Backend
cd server
npm start

# You should see:
# ✓ SmartfarmHub API running on port 5000
# ✓ Environment: development
# ✓ MongoDB Connected Successfully
```

```bash
# Terminal 2 - Start Frontend
cd client
npm start

# You should see:
# Compiled successfully!
# Local: http://localhost:3000
```

---

## Verify Local MongoDB Connection

```bash
# Test the API
curl http://localhost:5000/api/health

# Response:
# {"status":"Server is running"}
```

---

## Switching Back to MongoDB Atlas

When you're ready to use MongoDB Atlas again:

1. **Fix Network Access** in MongoDB Atlas dashboard
2. **Update .env** back to Atlas URI
3. **Restart backend**

```env
MONGODB_URI=mongodb+srv://adminabishek:Abishek%409442@smarfarmhub.r0po1pn.mongodb.net/?appName=smarfarmhub
```

---

## MongoDB Compass (GUI)

To view local MongoDB data visually:

1. **Download MongoDB Compass:**
   ```
   https://www.mongodb.com/products/compass
   ```

2. **Connect to local MongoDB:**
   - Connection string: `mongodb://localhost:27017`
   - Click "Connect"

3. **View your databases:**
   - `smartfarmhub` database
   - Collections for users, products, jobs, etc.

---

## Development vs Production

| Setting | Local MongoDB | MongoDB Atlas |
|---------|---------------|---------------|
| **Dev** | ✅ Perfect | ⚠️ Needs Network Access |
| **Prod** | ❌ Not suitable | ✅ Perfect |
| **Cost** | 💰 Free | 💰 Free tier available |
| **Setup** | ⚡ 2 minutes | ⏱️ 10-15 minutes |
| **Backup** | ❌ Manual | ✅ Automatic |
| **Scaling** | ❌ Limited | ✅ Automatic |

---

## Troubleshooting Local MongoDB

### "Port 27017 already in use"
```bash
# Find what's using the port
netstat -ano | findstr :27017

# Kill the process (Windows)
taskkill /PID <PID> /F

# Or use different port in .env
MONGODB_URI=mongodb://localhost:27018/smartfarmhub
```

### "Connection refused"
- Ensure MongoDB is running
- Check Windows Services: `services.msc` → look for MongoDB
- Restart MongoDB if needed

### "Database locked"
```bash
# Restart MongoDB
net stop MongoDB  # Windows
net start MongoDB  # Windows
```

---

## Quick Recommendations

### For Development (Right Now)
✅ Use **local MongoDB** - no network issues, instant setup

### For Production (Later)
✅ Use **MongoDB Atlas** - cloud-based, automatic backups, scalability

### Switching Between Both
- Keep both connection strings in comments in `.env`
- Switch as needed during development
- Document which one you're using

---

## Example Development Workflow

```bash
# Morning: Start with local MongoDB
MONGODB_URI=mongodb://localhost:27017/smartfarmhub

# Test features locally, everything works fast

# Evening: Deploy to staging with Atlas
MONGODB_URI=mongodb+srv://adminabishek:Abishek%409442@smarfarmhub.r0po1pn.mongodb.net/?appName=smarfarmhub

# Restart backend with Atlas URI

# Morning: Back to local for development
MONGODB_URI=mongodb://localhost:27017/smartfarmhub
```

---

## Current Recommendation

**Use local MongoDB for now:**

1. Download MongoDB Community Edition
2. Install with default settings
3. Update `server/.env` to use `mongodb://localhost:27017/smartfarmhub`
4. Start backend: `cd server && npm start`
5. All features will work perfectly locally

**Benefits:**
- ⚡ Fast, no network latency
- 🔧 Easy to debug
- 💻 Works offline
- 🆓 Completely free

**Later, when MongoDB Atlas network is fixed:**
- Switch back to Atlas URI
- Get cloud benefits (backups, scaling, etc.)

---

## Next Steps

1. **Download MongoDB:** https://www.mongodb.com/try/download/community
2. **Install with default settings**
3. **Update `server/.env`:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/smartfarmhub
   ```
4. **Start backend:**
   ```bash
   cd server && npm start
   ```

**That's it! Local MongoDB setup is complete.** 🚀

---

Generated: March 25, 2026
Status: Ready to Install
Next: Download MongoDB Community Edition
