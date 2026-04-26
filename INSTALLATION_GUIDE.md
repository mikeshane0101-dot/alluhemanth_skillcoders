# Installation Instructions for Skill Coders

## Prerequisites
- **Node.js** version 18.x or higher
- **npm** (comes with Node.js), **Yarn**, or **Bun**

## Option 1: Using npm (Recommended)

### Step 1: Install Node.js
Download and install from: https://nodejs.org/
Choose LTS (Long Term Support) version

### Step 2: Install Dependencies
```bash
cd d:\skillcoders-latest-main\skillcoders-latest-main
npm install
```

### Step 3: Verify Installation
```bash
npm --version
node --version
```

### Step 4: Run Development Server
```bash
npm run dev
```
Visit `http://localhost:5173` in your browser

### Step 5: Build for Production
```bash
npm run build
```
This creates an optimized build in the `dist/` folder

---

## Option 2: Using Yarn

### Step 1: Install Node.js + Yarn
```bash
# Install Node.js first from https://nodejs.org/
# Then install Yarn globally
npm install -g yarn
```

### Step 2: Install Dependencies
```bash
cd d:\skillcoders-latest-main\skillcoders-latest-main
yarn install
```

### Step 3: Run Development Server
```bash
yarn dev
```

### Step 4: Build for Production
```bash
yarn build
```

---

## Option 3: Using Bun (Fastest)

### Step 1: Install Bun
```bash
# Windows PowerShell (Run as Administrator)
iwr https://bun.sh/install.ps1 -useb | iex
```

### Step 2: Install Dependencies
```bash
cd d:\skillcoders-latest-main\skillcoders-latest-main
bun install
```

### Step 3: Run Development Server
```bash
bun run dev
```

### Step 4: Build for Production
```bash
bun run build
```

---

## Troubleshooting Installation Issues

### Issue: "npm is not recognized"
**Solution**: 
1. Restart your terminal/command prompt
2. Reinstall Node.js completely
3. Add Node.js to PATH manually (Windows):
   - Right-click "This PC" → Properties
   - Click "Advanced system settings"
   - Click "Environment Variables"
   - Add Node.js installation path to PATH

### Issue: Permission Denied (macOS/Linux)
**Solution**:
```bash
sudo chown -R $(whoami) ~/.npm
npm install
```

### Issue: Module Not Found / Port Already in Use
**Solution**:
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Use different port
npm run dev -- --port 3000
```

### Issue: Build Fails
**Solution**:
```bash
# Check Node version
node --version  # Should be 18+

# Clean install
npm cache clean --force
rm -rf node_modules dist
npm install
npm run build
```

---

## Available NPM Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Build with development mode
npm run build:dev

# Preview production build locally
npm run preview

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint
```

---

## Required Environment Variables

Create a `.env.local` file in the root directory:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# API Configuration
VITE_API_BASE_URL=https://api.skillcoders.com
VITE_API_TIMEOUT=30000

# Analytics
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_GTM_ID=GTM-XXXXXXXXX
```

---

## Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Deploy to Firebase Hosting
```bash
# Install Firebase CLI
npm i -g firebase-tools

# Initialize Firebase
firebase init

# Deploy
firebase deploy
```

---

## Docker Deployment

### Create Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=0 /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Build and Run
```bash
docker build -t skillcoders .
docker run -p 3000:3000 skillcoders
```

---

## Post-Installation Setup

### 1. Firebase Configuration
- [ ] Create Firebase project at firebase.google.com
- [ ] Enable Authentication (Email/Password, Google, GitHub)
- [ ] Enable Firestore Database
- [ ] Enable Cloud Storage
- [ ] Add Environment Variables

### 2. SEO Setup
- [ ] Submit sitemap.xml to Google Search Console
- [ ] Verify domain ownership
- [ ] Add Google Analytics
- [ ] Add Google Tag Manager

### 3. Email Configuration
- [ ] Set up SendGrid/Mailgun for emails
- [ ] Configure transactional email templates
- [ ] Set up admin email alerts

### 4. Payment Gateway
- [ ] Set up Stripe/Razorpay account
- [ ] Add API keys to environment variables
- [ ] Test payment processing

---

## Project Structure Overview

```
d:\skillcoders-latest-main\skillcoders-latest-main\
├── public/                 # Static files (sitemap.xml, robots.txt)
├── src/
│   ├── components/        # Reusable React components
│   ├── pages/            # Page components (routes)
│   ├── hooks/            # Custom hooks (including useSEO)
│   ├── lib/              # Utilities (schemaMarkup.ts, utils.ts)
│   ├── services/         # API services
│   ├── contexts/         # React contexts (Auth, etc.)
│   ├── firebase/         # Firebase configuration
│   ├── types/            # TypeScript types
│   ├── App.tsx           # Main App component
│   └── main.tsx          # Entry point
├── package.json          # Dependencies & scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── README.md             # Project documentation
```

---

## Development Best Practices

1. **Use TypeScript** - All files should be `.ts` or `.tsx`
2. **Follow Component Naming** - PascalCase for components
3. **Use Tailwind CSS** - No inline styles
4. **Organize by Feature** - Group related files together
5. **Keep Components Small** - Single responsibility principle
6. **Use Custom Hooks** - Reuse logic across components
7. **Implement SEO** - Use `useSEO` hook on every page

---

## Performance Tips

- Use `React.lazy()` for code splitting
- Optimize images with compression
- Lazy load images (native HTML support)
- Monitor Core Web Vitals
- Use Vite's built-in optimizations
- Minimize bundle size with tree-shaking

---

For more help, refer to:
- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Firebase Documentation](https://firebase.google.com/docs)
