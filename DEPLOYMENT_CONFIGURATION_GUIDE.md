# Deployment Configuration Guide - Skill Coders Admin Panel

## Overview
This guide ensures your admin panel and entire application work correctly after deployment.

---

## 🚀 Pre-Deployment Checklist

### 1. Environment Variables
- [ ] Create `.env.production` file
- [ ] Set all REQUIRED Firebase variables
- [ ] Set VITE_API_URL to your production API
- [ ] Set VITE_RAZORPAY_KEY_ID to LIVE key (not test key)
- [ ] Copy all values from `.env.example`

### 2. Code Verification
- [ ] No hardcoded credentials in code
- [ ] No console.error statements for sensitive data
- [ ] All localStorage access is SSR-safe
- [ ] No test/demo credentials in production code

### 3. Build Testing
```bash
# Create production build
npm run build

# Test production build locally
npm run preview

# Visit http://localhost:4173 and test admin login
```

### 4. Admin Panel Testing (Local)
- [ ] Admin login page loads
- [ ] Google login button visible
- [ ] Email/password form works
- [ ] Demo credentials work (dev mode only)
- [ ] Logout redirects properly
- [ ] Admin dashboard loads after login

---

## 📋 Deployment Steps

### Step 1: Prepare Environment Variables

**For Vercel:**
```bash
# Add environment variables via CLI
vercel env add VITE_FIREBASE_API_KEY
vercel env add VITE_FIREBASE_AUTH_DOMAIN
# ... add all variables

# Or via Vercel Dashboard:
# Settings → Environment Variables → Add
```

**For Netlify:**
```bash
# Via Netlify CLI
netlify env:set VITE_FIREBASE_API_KEY "your_key_here"

# Or via Netlify Dashboard:
# Site Settings → Build & Deploy → Environment → Add
```

**For Firebase Hosting:**
```bash
# Create .env.production.local
cat > .env.production.local << EOF
VITE_FIREBASE_API_KEY=your_key
# ... add all variables
EOF

# Build
npm run build

# Deploy
firebase deploy
```

### Step 2: Build for Production
```bash
npm run build

# Verify build succeeded
ls dist/  # Should show index.html, assets/, etc.
```

### Step 3: Deploy
```bash
# Vercel
vercel deploy --prod

# Netlify
netlify deploy --prod

# Firebase Hosting
firebase deploy
```

---

## ✅ Post-Deployment Verification

### 1. Admin Login Testing
```bash
# Visit your production URL
https://www.skillcoders.com/admin

# Test Admin Login:
# ✓ Page loads without errors
# ✓ Google login button works
# ✓ Email/password form works (Firebase auth)
# ✓ Redirects to dashboard on success
# ✓ Shows error on incorrect credentials
```

### 2. Browser Console Check
```bash
# Open browser DevTools (F12 → Console)

# Should NOT see:
❌ "Missing required environment variable: VITE_API_URL"
❌ "CRITICAL: Firebase configuration error"
❌ "TypeError: localStorage is not defined"

# Should see normal logs only
```

### 3. Admin Dashboard Verification
```bash
# After logging in as admin:
✓ Dashboard loads
✓ Tabs display (Overview, Schools, Users, etc.)
✓ Statistics display
✓ Data loads from Firestore
✓ Logout button works
```

### 4. API Communication
```bash
# In console, check Network tab:
✓ All API calls go to production URL
✓ No errors from localhost:3000
✓ API responses have correct headers
✓ Auth headers present (Bearer token)
```

---

## 🔧 Environment Variables Reference

### Firebase Variables (Required)

| Variable | Example | Where to Get |
|----------|---------|--------------|
| `VITE_FIREBASE_API_KEY` | `AIzaSyA...` | Firebase Console → Settings → API Key |
| `VITE_FIREBASE_AUTH_DOMAIN` | `project.firebaseapp.com` | Firebase Console → Settings → Auth Domain |
| `VITE_FIREBASE_PROJECT_ID` | `my-project-123` | Firebase Console → Settings → Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | `project.firebasestorage.app` | Firebase Console → Settings → Storage Bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `406339300833` | Firebase Console → Settings → Sender ID |
| `VITE_FIREBASE_APP_ID` | `1:406...web:283...` | Firebase Console → Settings → App ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | `G-XXXXXXXXXX` | Firebase Console → Analytics → Measurement ID |

### API Variables (Required for Admin Panel)

| Variable | Example | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `https://api.skillcoders.com` | Backend API URL (production) |
| `VITE_API_TIMEOUT` | `30000` | API request timeout in ms |

### Payment Variables (Required for Payments)

| Variable | Development | Production |
|----------|-------------|-----------|
| `VITE_RAZORPAY_KEY_ID` | `rzp_test_...` | `rzp_live_...` |

---

## ⚠️ Common Deployment Issues & Solutions

### Issue 1: "Cannot GET /admin" After Deployment
**Cause**: Routing not configured for SPA
**Solution**: Ensure your hosting provider redirects all routes to `index.html`

**Vercel**: Auto-configured ✓
**Netlify**: Add `_redirects` file:
```
/* /index.html 200
```

**Firebase Hosting**: Configure `firebase.json`:
```json
{
  "hosting": {
    "public": "dist",
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

### Issue 2: "VITE_API_URL is not set" Error
**Cause**: Environment variables not passed to build
**Solution**: 
```bash
# Vercel: Verify in Settings → Environment Variables
# Netlify: Verify in Settings → Build & Deploy → Environment
# Firebase: Add to .env.production before build

# Rebuild after adding variables
npm run build
```

### Issue 3: Admin Login Page Shows "Access Denied"
**Cause**: User email not recognized as admin
**Solution**: 
1. Check Firestore: `users/{uid}` → verify `role: 'admin'`
2. Verify Firebase auth is enabled
3. Check browser console for errors
4. Verify Google OAuth is configured

### Issue 4: Firebase Connection Error
**Cause**: Wrong Firebase credentials
**Solution**:
1. Verify all VITE_FIREBASE_* variables are correct
2. Check Firebase Console → Settings → Authorized domains
3. Add your production domain to authorized domains
4. Wait 5 minutes for changes to propagate

### Issue 5: CORS Error on API Calls
**Cause**: Backend not configured to accept requests
**Solution**:
1. Verify VITE_API_URL is correct
2. Check backend CORS configuration
3. Ensure backend includes `Access-Control-Allow-*` headers
4. Backend should allow your production domain

### Issue 6: localStorage Error in Production
**Cause**: SSR or restricted environment
**Solution**: Already fixed in our code with SSR checks ✓
- API client checks `typeof window !== 'undefined'`
- Auth context includes localStorage guards
- Should work without issues

---

## 🛡️ Security Checklist

### Before Deployment
- [ ] Remove all test credentials from code
- [ ] Verify demo login only works in DEV mode
- [ ] All sensitive data in environment variables
- [ ] No credentials in git history
- [ ] `.gitignore` includes `.env` files

### After Deployment
- [ ] HTTPS/SSL enabled
- [ ] No console errors about credentials
- [ ] Auth headers include secure tokens
- [ ] CORS properly restricted
- [ ] Firebase security rules enabled

### Ongoing Monitoring
- [ ] Monitor error tracking (Sentry/DataDog)
- [ ] Review Firebase security logs
- [ ] Check for unauthorized access attempts
- [ ] Rotate credentials quarterly
- [ ] Keep dependencies updated

---

## 📞 Troubleshooting Commands

```bash
# Check build size
du -sh dist/

# Verify environment variables
grep VITE_ .env.production

# Test build locally
npm run preview

# Check for missing variables
grep -r "import.meta.env" src/ | grep -v "DEV\|PROD"

# List all files in build
ls -la dist/

# Check for console errors
# Open DevTools (F12) → Console tab
```

---

## 🎯 Final Verification Checklist

- [ ] Build succeeds: `npm run build` ✓
- [ ] No build warnings ✓
- [ ] Preview works: `npm run preview` ✓
- [ ] All env vars set ✓
- [ ] Admin login works ✓
- [ ] Dashboard loads ✓
- [ ] API calls work ✓
- [ ] No console errors ✓
- [ ] Logout works ✓
- [ ] Mobile view works ✓
- [ ] Performance acceptable ✓
- [ ] HTTPS working ✓

---

## 📚 Additional Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Vercel Deployment](https://vercel.com/docs)
- [Netlify Deployment](https://docs.netlify.com)
- [React Router SPA Setup](https://reactrouter.com/en/main/guides/start-tutorial)

---

**Last Updated**: April 26, 2026
**Status**: Ready for Deployment ✅
**Next Step**: Set environment variables and deploy
