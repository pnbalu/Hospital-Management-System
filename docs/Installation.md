# 🚀 Installation Guide

Complete installation instructions for the Hospital Management System.

## Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Git** (for cloning)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Quick Installation

### 1. Clone or Download

**Option A: Clone with Git**
```bash
git clone <repository-url>
cd Hospital-Management-System
```

**Option B: Download ZIP**
- Download the project ZIP file
- Extract to your desired location
- Navigate to the folder in terminal

### 2. Install Dependencies

```bash
npm install
```

This will install:
- React 18
- TypeScript
- Vite
- Tailwind CSS 3
- Framer Motion
- Lucide React
- And all other dependencies

### 3. Start Development Server

```bash
npm run dev
```

The application will open at: `http://localhost:5173`

### 4. Login

Use the demo credentials:
```
Email: admin@hospital.com
Password: demo123
```

**That's it! You're ready to use the system.**

---

## Detailed Installation

### System Requirements

**Minimum:**
- CPU: 2 cores
- RAM: 4 GB
- Storage: 500 MB
- OS: Windows 10+, macOS 10.15+, Linux

**Recommended:**
- CPU: 4 cores
- RAM: 8 GB
- Storage: 1 GB
- OS: Latest version

### Step-by-Step Installation

#### Step 1: Install Node.js

**Check if installed:**
```bash
node --version
npm --version
```

**If not installed:**
- Visit: https://nodejs.org
- Download LTS version
- Install and restart terminal

#### Step 2: Get the Project

**Clone from repository:**
```bash
git clone <repository-url>
cd Hospital-Management-System
```

**Or download manually:**
1. Download ZIP from repository
2. Extract to folder
3. Open terminal in that folder

#### Step 3: Install Dependencies

```bash
# Install all packages
npm install

# This installs:
# - react@18
# - react-dom@18
# - typescript
# - vite
# - tailwindcss
# - framer-motion
# - lucide-react
# - and more...
```

**Installation time:** 1-3 minutes (depends on internet speed)

#### Step 4: Verify Installation

```bash
# Check if node_modules folder exists
ls node_modules

# Verify package.json
cat package.json
```

#### Step 5: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

#### Step 6: Open Browser

Navigate to: `http://localhost:5173`

You should see the login page.

#### Step 7: Login

Use demo credentials:
```
Email: admin@hospital.com
Password: demo123
```

---

## Build for Production

### Development Build
```bash
npm run dev
```
- Hot module replacement
- Source maps
- Fast refresh
- Development warnings

### Production Build
```bash
npm run build
```
- Optimized bundle
- Minified code
- Tree shaking
- Production ready

Output: `dist/` folder

### Preview Production Build
```bash
npm run build
npm run preview
```

Opens at: `http://localhost:4173`

---

## Environment Configuration

### Development
Default configuration works out of the box.

### Production
Create `.env.production`:
```env
VITE_API_URL=https://api.yourhospital.com
VITE_APP_NAME=MediCare HMS
```

### Custom Port
```bash
npm run dev -- --port 3000
```

Or edit `vite.config.ts`:
```typescript
export default defineConfig({
  server: {
    port: 3000
  }
})
```

---

## Troubleshooting

### Issue: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Port 5173 already in use

**Solution:**
```bash
# Use different port
npm run dev -- --port 3000
```

Or kill the process using port 5173.

### Issue: Module not found errors

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Issue: Build fails

**Solution:**
```bash
# Check TypeScript errors
npm run lint

# Clean and rebuild
rm -rf dist
npm run build
```

### Issue: Slow installation

**Solution:**
```bash
# Use faster registry
npm install --registry=https://registry.npmmirror.com
```

---

## IDE Setup

### VS Code (Recommended)

**Recommended Extensions:**
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin (Volar)

**Settings:**
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

### WebStorm

Works out of the box with:
- Built-in TypeScript support
- React support
- Tailwind CSS support

---

## Docker Installation (Optional)

### Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]
```

### Build and Run
```bash
# Build image
docker build -t hms .

# Run container
docker run -p 5173:5173 hms
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Manual Deployment

```bash
# Build
npm run build

# Upload dist/ folder to your server
scp -r dist/* user@server:/var/www/html/
```

---

## Post-Installation

### Next Steps

1. ✅ Installation complete
2. ✅ Server running
3. ✅ Logged in

**Now explore:**
- All 15 modules
- 39 screens
- Documentation in `docs/`

### Configuration

**To customize:**
1. Edit `tailwind.config.js` for styling
2. Edit `src/constants/modules.ts` for modules
3. Edit `src/App.tsx` for routing

### Backend Integration

**Ready to connect:**
- API endpoints defined
- Data models ready
- Authentication hooks prepared

See: `docs/Architecture.md`

---

## Support

**Need help?**
- Check `docs/00-START-HERE.md`
- Review troubleshooting section
- Check GitHub issues
- Contact support team

---

## Verification Checklist

After installation, verify:

- [ ] npm install completed successfully
- [ ] npm run dev starts without errors
- [ ] Browser opens to login page
- [ ] Can login with demo credentials
- [ ] Dashboard loads properly
- [ ] Can navigate between modules
- [ ] Dark mode toggle works
- [ ] No console errors

If all checked, installation is successful! ✅

---

**🎉 Installation Complete!**

Your Hospital Management System is ready to use!

