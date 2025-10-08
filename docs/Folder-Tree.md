# 🌳 Folder Tree - Hospital Management System

Complete visual representation of the modular project structure.

## 📂 Full Project Tree

```
Hospital-Management-System/
│
├── 📄 Configuration Files
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .eslintrc.cjs
│   └── .gitignore
│
├── 📚 Documentation
│   ├── README.md
│   ├── QUICK_START.md
│   ├── PROJECT_SUMMARY.md
│   ├── PROJECT_STRUCTURE.md      ⭐ Detailed structure docs
│   ├── REFACTORING_SUMMARY.md    ⭐ Before/after comparison
│   ├── FOLDER_TREE.md            ⭐ This file
│   ├── DESIGN.md
│   ├── FEATURES.md
│   ├── VISUAL_GUIDE.md
│   ├── PATIENT_MODULE.md
│   └── DOCS_INDEX.md
│
├── 🎨 Source Code (src/)
│   ├── App.tsx                   ⭐ Main app (150 lines)
│   ├── main.tsx
│   ├── index.css
│   │
│   ├── 🎨 components/
│   │   │
│   │   ├── ui/                   ⭐ Reusable UI components
│   │   │   ├── Button.tsx        → 3 variants
│   │   │   ├── Card.tsx          → Container component
│   │   │   ├── Input.tsx         → Text input
│   │   │   ├── Select.tsx        → Dropdown
│   │   │   ├── Label.tsx         → Form label
│   │   │   ├── Badge.tsx         → Status badges
│   │   │   └── index.ts          → Barrel export
│   │   │
│   │   ├── layout/               ⭐ Layout components
│   │   │   ├── TopBar.tsx        → Top navigation
│   │   │   ├── LeftNav.tsx       → Sidebar
│   │   │   └── index.ts          → Barrel export
│   │   │
│   │   └── PlaceholderScreen.tsx → Placeholder component
│   │
│   ├── 📱 screens/               ⭐ Feature screens by module
│   │   │
│   │   ├── dashboard/
│   │   │   ├── Dashboard.tsx     → Main dashboard
│   │   │   └── index.ts
│   │   │
│   │   ├── patients/             ⭐ Patient module (6 screens)
│   │   │   ├── PatientsList.tsx        → Patient registry
│   │   │   ├── PatientRegister.tsx     → Registration form
│   │   │   ├── PatientEncounters.tsx   → Visit history
│   │   │   ├── PatientAllergies.tsx    → Allergy management
│   │   │   ├── PatientMedications.tsx  → Current medications
│   │   │   ├── PatientDocuments.tsx    → Document library
│   │   │   └── index.ts                → Barrel export
│   │   │
│   │   ├── appointments/         ⭐ Appointment module (3 screens)
│   │   │   ├── AppointmentToday.tsx    → Today's appointments
│   │   │   ├── AppointmentCalendar.tsx → Calendar view
│   │   │   ├── AppointmentNew.tsx      → New appointment form
│   │   │   └── index.ts                → Barrel export
│   │   │
│   │   ├── emr/                  ⭐ EMR module (4 screens)
│   │   │   ├── EMRNotes.tsx      → Clinical notes
│   │   │   ├── EMRVitals.tsx     → Vital signs
│   │   │   ├── EMROrders.tsx     → Medical orders
│   │   │   ├── EMRResults.tsx    → Lab results
│   │   │   └── index.ts          → Barrel export
│   │   │
│   │   ├── orders/
│   │   │   ├── OrdersHub.tsx     → Orders management
│   │   │   └── index.ts
│   │   │
│   │   └── reports/
│   │       ├── Reports.tsx       → Reports dashboard
│   │       └── index.ts
│   │
│   └── 🔧 constants/
│       └── modules.ts            ⭐ Module definitions (14 modules)
│
├── 🌐 public/
│   └── vite.svg
│
└── 📦 index.html
```

## 🎯 Component Hierarchy

```
App.tsx
├── Theme Management (dark/light)
├── State Management (module, submenu)
└── Layout
    │
    ├── LeftNav
    │   └── Module Navigation (14 modules)
    │
    ├── TopBar
    │   ├── Module Icon & Title
    │   ├── Submenu Tabs
    │   ├── Search Bar
    │   ├── Theme Toggle
    │   ├── Notifications
    │   └── User Profile
    │
    └── Content Area
        ├── Breadcrumb
        └── Screen Router
            ├── Dashboard
            ├── Patients
            │   ├── List
            │   ├── Register
            │   ├── Encounters
            │   ├── Allergies
            │   ├── Medications
            │   └── Documents
            ├── Orders
            ├── Reports
            └── Placeholder (10 modules)
```

## 📊 Files by Category

### UI Components (7 files)
```
components/ui/
├── Button.tsx      (30 lines)
├── Card.tsx        (40 lines)
├── Input.tsx       (12 lines)
├── Select.tsx      (15 lines)
├── Label.tsx       (12 lines)
├── Badge.tsx       (25 lines)
└── index.ts        (6 lines)
```

### Layout Components (3 files)
```
components/layout/
├── TopBar.tsx      (130 lines)
├── LeftNav.tsx     (70 lines)
└── index.ts        (2 lines)
```

### Patient Module (7 files)
```
screens/patients/
├── PatientsList.tsx        (100 lines)
├── PatientRegister.tsx     (130 lines)
├── PatientEncounters.tsx   (85 lines)
├── PatientAllergies.tsx    (90 lines)
├── PatientMedications.tsx  (105 lines)
├── PatientDocuments.tsx    (95 lines)
└── index.ts               (6 lines)
```

### Other Screens (7 files)
```
screens/
├── dashboard/
│   ├── Dashboard.tsx       (150 lines)
│   └── index.ts           (1 line)
├── orders/
│   ├── OrdersHub.tsx      (80 lines)
│   └── index.ts           (1 line)
└── reports/
    ├── Reports.tsx        (110 lines)
    └── index.ts           (1 line)
```

### Core Files (4 files)
```
src/
├── App.tsx                 (150 lines) ⭐
├── main.tsx               (10 lines)
├── index.css              (45 lines)
└── constants/modules.ts    (20 lines)
```

## 🔍 Import Map

### How Components Import Each Other

```
App.tsx
  ↓ imports
  ├── components/layout
  │   ├── TopBar
  │   │   ↓ imports
  │   │   └── components/ui (Button, Input)
  │   └── LeftNav
  │       ↓ imports
  │       └── components/ui (Badge)
  │
  ├── screens/dashboard
  │   └── Dashboard
  │       ↓ imports
  │       └── components/ui (Card, Badge, Button)
  │
  ├── screens/patients/*
  │   ├── PatientsList
  │   ├── PatientRegister
  │   ├── PatientEncounters
  │   ├── PatientAllergies
  │   ├── PatientMedications
  │   └── PatientDocuments
  │       ↓ all import
  │       └── components/ui (Button, Card, Input, etc.)
  │
  ├── screens/orders
  │   └── OrdersHub
  │       ↓ imports
  │       └── components/ui
  │
  └── screens/reports
      └── Reports
          ↓ imports
          └── components/ui
```

## 📦 Module Dependencies

### No External Dependencies
```
components/ui/
  ↓
  Only depends on: React, Framer Motion, Lucide Icons
```

### Internal Dependencies
```
screens/* (all screens)
  ↓
  components/ui/* (Button, Card, Input, etc.)

components/layout/*
  ↓
  components/ui/* (Button, Input, Badge)

App.tsx
  ↓
  components/layout/* + screens/* + constants/modules.ts
```

## 🎨 Color-Coded Structure

```
🔵 Core Application
   └── App.tsx, main.tsx, constants/

🟢 Reusable Components
   └── components/ui/, components/layout/

🟣 Feature Screens
   └── screens/dashboard/, screens/patients/, etc.

🟡 Configuration
   └── *.config.js, *.config.ts, tsconfig.json

🔴 Documentation
   └── *.md files
```

## 📈 Growth Path

### Adding New Features

```
To add a new screen to Patients module:

screens/patients/
  └── PatientHistory.tsx  ← NEW FILE
      ↓
  index.ts               ← ADD EXPORT
      ↓
App.tsx                  ← ADD ROUTE
```

```
To add a new UI component:

components/ui/
  └── Checkbox.tsx       ← NEW FILE
      ↓
  index.ts              ← ADD EXPORT
      ↓
Use in any screen       ← IMPORT & USE
```

```
To add a new module:

constants/modules.ts     ← ADD MODULE CONFIG
  ↓
screens/newmodule/       ← CREATE FOLDER
  └── NewScreen.tsx      ← CREATE SCREENS
      ↓
  index.ts              ← EXPORT SCREENS
      ↓
App.tsx                  ← ADD ROUTES
```

## 🔢 Statistics

| Category | Count | Total Lines |
|----------|-------|-------------|
| **UI Components** | 7 | ~140 |
| **Layout Components** | 3 | ~200 |
| **Patient Screens** | 7 | ~610 |
| **Other Screens** | 7 | ~340 |
| **Core Files** | 4 | ~225 |
| **Config Files** | 8 | ~200 |
| **Documentation** | 11 | ~3000 |
| **TOTAL** | **47 files** | **~4,700 lines** |

## 🎯 Key Locations

### Need to modify...

| Feature | Location |
|---------|----------|
| Button appearance | `components/ui/Button.tsx` |
| Card styling | `components/ui/Card.tsx` |
| Top bar layout | `components/layout/TopBar.tsx` |
| Sidebar menu | `components/layout/LeftNav.tsx` |
| Patient list | `screens/patients/PatientsList.tsx` |
| Registration form | `screens/patients/PatientRegister.tsx` |
| Dashboard widgets | `screens/dashboard/Dashboard.tsx` |
| Module definitions | `constants/modules.ts` |
| Main routing | `App.tsx` |
| Theme colors | `tailwind.config.js` |
| Global styles | `src/index.css` |

## ✨ Clean Architecture Principles

```
1. Separation of Concerns
   ✅ UI components separated from screens
   ✅ Layout components separated from features
   ✅ Constants separated from logic

2. Single Responsibility
   ✅ Each file has one clear purpose
   ✅ Small, focused components
   ✅ Easy to understand and modify

3. DRY (Don't Repeat Yourself)
   ✅ Reusable UI components
   ✅ Shared layout components
   ✅ Centralized constants

4. Scalability
   ✅ Easy to add new screens
   ✅ Easy to add new modules
   ✅ Easy to add new components

5. Maintainability
   ✅ Clear folder structure
   ✅ Logical organization
   ✅ Self-documenting code
```

---

**This folder structure provides a clean, scalable, and maintainable architecture for the Hospital Management System!** 🌳✨

