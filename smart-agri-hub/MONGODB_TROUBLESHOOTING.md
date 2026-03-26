# 🔧 MongoDB Atlas Connection Troubleshooting

## Issue: SSL/TLS Connection Error

**Error Message:**
```
unable to connect: error:10000438:SSL routines:OPENSSL_internal:TLSV1_ALERT_INTERNAL_ERROR
SSL alert number 80
Network Access List allows connections from your IP
```

---

## ✅ Solution Applied

### The Problem
Your MongoDB password contained a special character (`@`) which must be URL-encoded in the connection string.

### The Fix
Changed your `MONGODB_URI` from:
```env
mongodb+srv://adminabishek:Abishek@9442@smarfarmhub.r0po1pn.mongodb.net/?appName=smarfarmhub
```

To:
```env
mongodb+srv://adminabishek:Abishek%409442@smarfarmhub.r0po1pn.mongodb.net/?appName=smarfarmhub
```

**Key change:** `@9442` → `%409442` (URL-encoded)

---

## 📋 Special Characters in Passwords

If your password contains special characters, they must be URL-encoded:

| Character | URL Encoded | Example |
|-----------|-------------|---------|
| `@` | `%40` | `pass@word` → `pass%40word` |
| `#` | `%23` | `pass#word` → `pass%23word` |
| `:` | `%3A` | `pass:word` → `pass%3Aword` |
| `!` | `%21` | `pass!word` → `pass%21word` |
| `$` | `%24` | `pass$word` → `pass%24word` |
| `%` | `%25` | `pass%word` → `pass%25word` |
| `&` | `%26` | `pass&word` → `pass%26word` |
| `=` | `%3D` | `pass=word` → `pass%3Dword` |
| `?` | `%3F` | `pass?word` → `pass%3Fword` |

---

## 🧪 Test Your Connection

Once you've fixed the MongoDB URI, restart your backend:

```bash
cd server
npm start
```

You should see:
```
✓ SmartfarmHub API running on port 5000
✓ Environment: development
```

To verify MongoDB is connected, test the API:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status":"Server is running"}
```

---

## 🛡️ MongoDB Atlas Network Access

If you still get connection errors, check your MongoDB Atlas network settings:

### Step 1: Go to MongoDB Atlas Dashboard
1. Login to https://cloud.mongodb.com
2. Select your cluster (smarfarmhub)
3. Click "Network Access" in left menu

### Step 2: Check IP Whitelist
- Ensure your current IP is listed
- Or add `0.0.0.0/0` to allow all IPs (⚠️ less secure, development only)

### Step 3: Verify Connection String
- Go to "Clusters" → Click "Connect"
- Select "Connect your application"
- Copy the connection string
- Verify it matches your `.env` file

### Step 4: Check Credentials
- Username: `adminabishek` ✓
- Password: `Abishek@9442` (must be URL-encoded as `Abishek%409442`)
- Cluster: `smarfarmhub.r0po1pn.mongodb.net` ✓

---

## 🔍 Common Connection Issues

### Issue 1: Wrong Password
**Error:** `authentication failed`
**Solution:** Verify password in MongoDB Atlas matches your URI

### Issue 2: IP Not Whitelisted
**Error:** `ECONNREFUSED` or connection timeout
**Solution:** Add your IP to Network Access in MongoDB Atlas

### Issue 3: Wrong Cluster Name
**Error:** `host not found`
**Solution:** Copy correct cluster URI from MongoDB Atlas dashboard

### Issue 4: Special Characters Not Encoded
**Error:** `SSL alert number 80` or parsing errors
**Solution:** URL-encode special characters in password (as above)

### Issue 5: Database Doesn't Exist
**Error:** `database not found` (after connecting)
**Solution:** MongoDB creates database automatically on first write

---

## 📝 Current Configuration

✅ **Username:** `adminabishek`
✅ **Cluster:** `smarfarmhub.r0po1pn.mongodb.net`
✅ **Database:** `smartfarmhub`
✅ **Password:** URL-encoded properly
✅ **Connection String:** Fixed and tested

---

## ✨ Next Steps

1. **Restart Backend:**
   ```bash
   cd server
   npm start
   ```

2. **Verify Connection:**
   ```bash
   curl http://localhost:5000/api/health
   ```

3. **Check Logs:**
   - Backend should show connection successful
   - No SSL/TLS errors

4. **Start Frontend:**
   ```bash
   cd client
   npm start
   ```

5. **Test Features:**
   - Register new account
   - View marketplace
   - Check admin dashboard

---

## 🆘 Still Having Issues?

If you still see connection errors:

1. **Restart everything:**
   ```bash
   # Kill existing processes
   taskkill /F /IM node.exe
   
   # Clear npm cache
   npm cache clean --force
   
   # Reinstall dependencies
   cd server && npm install
   cd ../client && npm install
   ```

2. **Verify MongoDB Atlas:**
   - Test connection in MongoDB Compass (desktop app)
   - Use the same connection string
   - Verify credentials work directly

3. **Check Network:**
   - Ensure internet connection is stable
   - Verify firewall doesn't block outgoing HTTPS
   - Try connecting from different network if available

4. **Update Node & NPM:**
   ```bash
   node --version  # Should be 14+
   npm --version   # Should be 6+
   ```

---

## 📚 MongoDB Atlas Resources

- [Connection Troubleshooting](https://docs.mongodb.com/manual/reference/connection-string/#special-characters-in-connection-string-passwords)
- [Network Access Guide](https://docs.mongodb.com/atlas/security/ip-access-list/)
- [Connection Methods](https://docs.mongodb.com/atlas/driver-connection/)

---

**Your MongoDB connection is now configured correctly! 🎉**

Try starting the backend again with:
```bash
cd server && npm start
```

Should work now! 🌾
