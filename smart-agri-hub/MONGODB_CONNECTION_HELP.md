# 🔍 MongoDB Atlas Connection Diagnosis & Solutions

## Current Issue

```
MongoDB Connection Error: querySrv ECONNREFUSED _mongodb._tcp.smarfarmhub.r0po1pn.mongodb.net
```

This means Node.js **cannot resolve the MongoDB Atlas DNS** to get the cluster address.

---

## 🔧 Root Causes & Solutions

### Cause 1: Network/Firewall Issues
**Most Common** - Your network may be blocking MongoDB Atlas connections

#### Solution 1A: Check Internet Connection
```bash
# Test basic internet
ping google.com

# Test DNS resolution
nslookup _mongodb._tcp.smarfarmhub.r0po1pn.mongodb.net
```

#### Solution 1B: Check Firewall
- Disable firewall temporarily and test
- Check if MongoDB ports (27017) are blocked
- Check if DNS (port 53) is blocked

#### Solution 1C: Try Different Network
- Connect to mobile hotspot
- Try a different WiFi network
- Use VPN if available

---

### Cause 2: MongoDB Atlas Network Access Not Configured
**Second Most Common** - Your IP isn't whitelisted

#### Solution 2: Add Your IP to MongoDB Atlas

1. **Login to MongoDB Atlas:**
   ```
   https://cloud.mongodb.com
   ```

2. **Go to Network Access:**
   - Click "Network Access" in left sidebar
   - Click "Add IP Address"

3. **Add Your Current IP:**
   - Click "Add My Current IP Address"
   - OR add `0.0.0.0/0` to allow all IPs (development only, not secure)

4. **Verify Cluster Connection String:**
   - Go to "Clusters" → Click "Connect"
   - Select "Connect your application"
   - Copy connection string
   - Verify it matches your `.env` file

---

### Cause 3: Wrong Cluster Name/URI
**Less Common** - Connection string is incorrect

#### Solution 3: Verify Your Connection String

Your current MongoDB URI:
```
mongodb+srv://adminabishek:Abishek%409442@smarfarmhub.r0po1pn.mongodb.net/?appName=smarfarmhub
```

Check each part:
- ✅ Protocol: `mongodb+srv://`
- ✅ Username: `adminabishek`
- ✅ Password: `Abishek%409442` (URL-encoded)
- ❓ Cluster: `smarfarmhub.r0po1pn.mongodb.net` (VERIFY THIS)
- ✅ Database: `smartfarmhub`

**To verify cluster name:**
1. Login to MongoDB Atlas
2. Go to "Clusters"
3. Click "Connect" on your cluster
4. Copy the exact URI from "Connect your application"
5. Update your `.env` file if different

---

## 📋 Step-by-Step Diagnosis

### Step 1: Verify .env File
```bash
cd server
type .env  # Windows
cat .env   # Mac/Linux
```

Should show:
```
MONGODB_URI=mongodb+srv://adminabishek:Abishek%409442@smarfarmhub.r0po1pn.mongodb.net/?appName=smarfarmhub
```

### Step 2: Test DNS Resolution
```bash
# Test if you can reach MongoDB Atlas DNS
nslookup smarfarmhub.r0po1pn.mongodb.net

# Or with Google DNS
nslookup -server 8.8.8.8 smarfarmhub.r0po1pn.mongodb.net
```

Expected: Should return IP addresses for MongoDB servers

### Step 3: Test Basic Connectivity
```bash
# Test if port 27017 is reachable (may require telnet installed)
telnet smarfarmhub.r0po1pn.mongodb.net 27017
```

### Step 4: Verify MongoDB Credentials
Try connecting with MongoDB Compass (desktop app):
1. Download: https://www.mongodb.com/products/compass
2. Paste your connection URI
3. Click "Connect"
4. If it works, the issue is in Node.js environment
5. If it fails, the issue is with credentials or network

---

## 🚀 Temporary Workaround: Use MongoDB Local

If you can't connect to Atlas right now, install local MongoDB:

### Option A: Use Local MongoDB (Development)

**Step 1: Install MongoDB Community**
- Download: https://www.mongodb.com/try/download/community
- Install with default settings
- MongoDB runs on localhost:27017

**Step 2: Update .env**
```env
MONGODB_URI=mongodb://localhost:27017/smartfarmhub
```

**Step 3: Start Local MongoDB**
```bash
# Windows - MongoDB usually starts automatically
# Verify it's running:
netstat -ano | findstr :27017

# Should show LISTENING on port 27017
```

**Step 4: Start Backend**
```bash
cd server
npm start
```

---

## 🔐 Troubleshooting Checklist

- [ ] `.env` file exists in `server/` folder
- [ ] `MONGODB_URI` is set correctly in `.env`
- [ ] Internet connection is working
- [ ] Firewall isn't blocking outbound connections
- [ ] Your IP is whitelisted in MongoDB Atlas Network Access
- [ ] MongoDB credentials are correct
- [ ] Cluster name matches exactly

---

## 📝 MongoDB Atlas Setup Verification

1. **Cluster Created:** `smarfarmhub`
   - ✅ Exists in your Atlas dashboard

2. **Database Created:** `smartfarmhub`
   - In MongoDB, databases are created automatically on first write
   - No need to create manually

3. **Network Access:**
   - Go to Security → Network Access
   - Your IP should be listed
   - Or `0.0.0.0/0` for development

4. **Connection String:**
   - Format: `mongodb+srv://username:password@cluster.mongodb.net/database`
   - Verify all components match

5. **Database User:**
   - Username: `adminabishek`
   - Password: `Abishek@9442` (must be URL-encoded in URI as `%40`)

---

## 🎯 Quick Fix Recommendations

### For Immediate Testing (Option 1: Local MongoDB)
```bash
# Install and use local MongoDB instead
# Download: https://www.mongodb.com/try/download/community
# Then update .env to use localhost

MONGODB_URI=mongodb://localhost:27017/smartfarmhub
```

### For Production (Option 2: Fix Atlas Connection)
1. Verify internet connectivity
2. Check MongoDB Atlas Network Access IP whitelist
3. Verify connection string matches exactly
4. Try connecting with MongoDB Compass first
5. Then test with Node.js

---

## 🧪 Test After Fix

Once you've fixed the issue, test with:

```bash
cd server
npm start
```

You should see:
```
✓ SmartfarmHub API running on port 5000
✓ Environment: development
✓ MongoDB Connected Successfully
```

Then:
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{"status":"Server is running"}
```

---

## 📞 If Still Having Issues

1. **Check all steps above**
2. **Verify connection with MongoDB Compass** first
3. **Try local MongoDB** as temporary solution
4. **Check Node.js and npm versions:**
   ```bash
   node --version  # Should be 14+
   npm --version   # Should be 6+
   ```

5. **Reinstall dependencies:**
   ```bash
   cd server
   rm -r node_modules
   npm install
   npm start
   ```

---

## 📚 Resources

- [MongoDB Atlas Connection Help](https://docs.mongodb.com/atlas/troubleshoot-connection/)
- [MongoDB SRV Connection String](https://docs.mongodb.com/manual/reference/connection-string/)
- [Network Access Whitelist](https://docs.mongodb.com/atlas/security/ip-access-list/)
- [MongoDB Compass Download](https://www.mongodb.com/products/compass)

---

## ✅ Action Items

1. **Immediate (Next 5 minutes):**
   - [ ] Verify internet connection
   - [ ] Check MongoDB Atlas Network Access
   - [ ] Verify cluster name in connection string

2. **If Still Failing (Next 15 minutes):**
   - [ ] Try local MongoDB as workaround
   - [ ] Test connection with MongoDB Compass
   - [ ] Verify credentials

3. **Long-term:**
   - [ ] Keep Atlas for production
   - [ ] Use local MongoDB for development (optional)
   - [ ] Document your setup for team

---

**Try the fixes above. Start with Network Access check in MongoDB Atlas dashboard.** 🚀

---

Generated: March 25, 2026
Status: Troubleshooting Guide
Next: Check MongoDB Atlas → Network Access → Add IP
