# 🚀 Quick Start Guide

Get the Hospital Management System up and running in minutes!

## Prerequisites

Make sure you have installed:
- **Node.js** 18 or higher ([Download](https://nodejs.org/))
- **npm**, **yarn**, or **pnpm** package manager

## Installation Steps

### 1. Navigate to the project directory
```bash
cd Hospital-Management-System
```

### 2. Install dependencies
Choose your preferred package manager:

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

This will install:
- React 18
- TypeScript
- Vite
- Tailwind CSS 3
- Framer Motion
- Lucide React icons

### 3. Start the development server
```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

The app will automatically open in your default browser at `http://localhost:3000`

## 🎉 You're Done!

The application is now running with:
- ✅ Hot Module Replacement (HMR)
- ✅ Dark mode support
- ✅ Full TypeScript checking
- ✅ Tailwind CSS with custom theme
- ✅ Beautiful animations

## 🎨 Try These Features

### 1. Toggle Dark Mode
Click the **sun/moon icon** in the top-right corner to switch between light and dark themes.

### 2. Navigate Modules
Use the **left sidebar** (desktop) to explore different hospital modules:
- Dashboard
- Patients
- Appointments
- EMR
- Orders
- And more...

### 3. Switch Submodules
Each module has **submenu tabs** in the top bar for different workflows.

### 4. Search
Use the **search bar** in the top navigation to search for patients, orders, etc. (demo functionality).

### 5. Responsive Design
Try **resizing your browser** or opening on mobile to see the responsive layout in action.

## 📝 Next Steps

### Customize the UI
1. **Colors**: Edit `tailwind.config.js` to change the color palette
2. **Branding**: Update the logo and name in `src/App.tsx` (search for "MediCare")
3. **Modules**: Add or remove modules in the `MODULES` array in `src/App.tsx`

### Connect to Backend
1. Create a `src/services/api.ts` file for API calls
2. Replace demo data with real API endpoints
3. Add state management (React Query, Zustand, etc.)
4. Implement authentication

### Build for Production
```bash
npm run build
```

The production build will be in the `dist` folder, ready to deploy to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

## 🐛 Troubleshooting

### Port 3000 is already in use
Edit `vite.config.ts` and change the port:
```typescript
server: {
  port: 3001, // Change to any available port
  open: true
}
```

### Dependencies won't install
Try clearing your cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors
Make sure you're using Node.js 18+:
```bash
node --version
```

### Styles not loading
Ensure Tailwind is properly configured and restart the dev server:
```bash
# Stop the server (Ctrl+C)
npm run dev
```

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [Vite Documentation](https://vitejs.dev/)

## 💬 Need Help?

- Check the main `README.md` for detailed information
- Review `DESIGN.md` for design system details
- Open an issue on GitHub (if applicable)

---

Happy coding! 🎉

