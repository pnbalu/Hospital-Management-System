# 📁 Project Structure - Modular Organization

Complete breakdown of the refactored Hospital Management System with modular architecture.

## 🎯 Overview

The application has been refactored from a single 1200+ line `App.tsx` file into a well-organized, modular structure with separate folders for components, screens, constants, and layouts.

## 📂 Folder Structure

```
src/
├── App.tsx                      # Main application (150 lines)
├── main.tsx                     # React entry point
├── index.css                    # Global styles + Tailwind
│
├── components/                  # Reusable UI components
│   ├── ui/                      # Core UI primitives
│   │   ├── Button.tsx           # Button component with variants
│   │   ├── Card.tsx             # Card container component
│   │   ├── Input.tsx            # Input field component
│   │   ├── Select.tsx           # Dropdown select component
│   │   ├── Label.tsx            # Form label component
│   │   ├── Badge.tsx            # Status badge component
│   │   └── index.ts             # Barrel export
│   │
│   ├── layout/                  # Layout components
│   │   ├── TopBar.tsx           # Top navigation bar
│   │   ├── LeftNav.tsx          # Side navigation menu
│   │   └── index.ts             # Barrel export
│   │
│   └── PlaceholderScreen.tsx    # Placeholder for unimplemented modules
│
├── screens/                     # Feature screens organized by module
│   ├── dashboard/
│   │   ├── Dashboard.tsx        # Main dashboard screen
│   │   └── index.ts             # Barrel export
│   │
│   ├── patients/                # Patient module (6 screens)
│   │   ├── PatientsList.tsx     # Patient registry list
│   │   ├── PatientRegister.tsx  # Patient registration form
│   │   ├── PatientEncounters.tsx # Patient encounters/visits
│   │   ├── PatientAllergies.tsx  # Patient allergies management
│   │   ├── PatientMedications.tsx # Current medications
│   │   ├── PatientDocuments.tsx  # Patient documents library
│   │   └── index.ts             # Barrel export
│   │
│   ├── appointments/            # Appointment module (3 screens)
│   │   ├── AppointmentToday.tsx    # Today's appointments list
│   │   ├── AppointmentCalendar.tsx # Calendar view
│   │   ├── AppointmentNew.tsx      # New appointment form
│   │   └── index.ts             # Barrel export
│   │
│   ├── emr/                     # EMR module (4 screens)
│   │   ├── EMRNotes.tsx         # Clinical notes
│   │   ├── EMRVitals.tsx        # Vital signs
│   │   ├── EMROrders.tsx        # Medical orders
│   │   ├── EMRResults.tsx       # Lab results
│   │   └── index.ts             # Barrel export
│   │
│   ├── orders/
│   │   ├── OrdersHub.tsx        # Orders management screen
│   │   └── index.ts             # Barrel export
│   │
│   └── reports/
│       ├── Reports.tsx          # Reports dashboard
│       └── index.ts             # Barrel export
│
└── constants/
    └── modules.ts               # Module definitions and configuration
```

## 📝 File Details

### Core Application Files

#### `src/App.tsx` (150 lines)
**Purpose:** Main application orchestrator  
**Responsibilities:**
- State management (module, submenu, theme)
- Theme persistence (localStorage)
- Route switching based on module/submenu
- Layout composition

**Key Features:**
```typescript
- Module switching
- Submenu routing
- Dark mode toggle
- Animated background
- Breadcrumb navigation
```

---

### Components

#### `src/components/ui/` - UI Primitives

All UI components are modular and reusable:

**Button.tsx**
- 3 variants: `default`, `primary`, `ghost`
- Framer Motion animations (hover, tap)
- TypeScript props with `extends HTMLButtonElement`

**Card.tsx**
- Optional title and right-side actions
- Highlight mode for important cards
- Glassmorphic styling
- Entrance animations

**Input.tsx, Select.tsx, Label.tsx**
- Form components with consistent styling
- Dark mode support
- Focus states with primary color ring

**Badge.tsx**
- 4 semantic variants: `default`, `success`, `warning`, `danger`
- Used for status indicators

**index.ts** - Barrel export
```typescript
export { Button } from './Button';
export { Card } from './Card';
// ... etc
```

#### `src/components/layout/` - Layout Components

**TopBar.tsx**
- Context-aware submenu tabs
- Search bar (global)
- Theme toggle button
- Notification bell
- User profile display
- Responsive (desktop/mobile layouts)

**LeftNav.tsx**
- Sidebar navigation
- 14 module buttons
- Active indicator animation (spring physics)
- Gradient backgrounds per module
- Collapsible on mobile

**PlaceholderScreen.tsx**
- Generic placeholder for unimplemented modules
- Shows module icon, name, description
- "Configure Module" CTA button

---

### Screens

#### `src/screens/dashboard/`

**Dashboard.tsx**
- Today's statistics (4 metric cards)
- Bed occupancy by department
- Recent alerts list
- Today's appointments table
- Personal task list

#### `src/screens/patients/` - Patient Module

**PatientsList.tsx**
- Searchable patient registry
- Real-time filtering
- MRN, demographics, status
- Action buttons (View, New Encounter)

**PatientRegister.tsx**
- Multi-section registration form
- Demographics, contact, insurance, emergency contact
- Form validation (required fields marked)
- Submit/Cancel actions

**PatientEncounters.tsx**
- Patient visit history table
- Date, type, provider, diagnosis, status
- View/Edit actions

**PatientAllergies.tsx**
- Grid layout (2 columns)
- Severity-based highlighting
- Allergen, reaction, onset date
- Edit/Remove actions

**PatientMedications.tsx**
- Medication cards with pill icon
- Dosage, frequency, prescriber
- Refill tracking
- Edit/Refill/Discontinue actions

**PatientDocuments.tsx**
- Document library table
- Type badges (Lab Report, Radiology, etc.)
- File size, date, uploader
- View/Download actions

#### `src/screens/orders/`

**OrdersHub.tsx**
- Order list by type (Lab/Radiology/Pharmacy)
- Work queue sidebar
- Priority and status badges

#### `src/screens/reports/`

**Reports.tsx**
- Bed occupancy chart
- Lab turnaround time graph
- A/R aging breakdown

---

### Constants

#### `src/constants/modules.ts`

**Purpose:** Centralized module configuration

**Structure:**
```typescript
{
  key: string;           // Module identifier
  label: string;         // Display name
  icon: LucideIcon;      // Icon component
  subs: string[];        // Submenu items
  color: string;         // Gradient colors
}
```

**Modules Defined:**
1. Dashboard
2. Patients (6 submenus)
3. Appointments
4. EMR
5. Orders
6. Admissions
7. Pharmacy
8. Laboratory
9. Radiology
10. Billing
11. Insurance
12. Inventory
13. Reports
14. Admin

---

## 🔄 Data Flow

```
App.tsx
  ├── State (moduleKey, sub, isDark)
  ├── Layout Components
  │   ├── LeftNav (module navigation)
  │   └── TopBar (submenu navigation)
  └── Screen Routing
      ├── Dashboard
      ├── Patients/[screen]
      ├── Orders
      ├── Reports
      └── Placeholder
```

## 🎨 Import Patterns

### Barrel Exports (index.ts)
Each folder has an `index.ts` for clean imports:

```typescript
// Instead of:
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';

// We can do:
import { Button, Card } from './components/ui';
```

### Main App.tsx Imports
```typescript
import { TopBar, LeftNav } from "./components/layout";
import { PatientsList, PatientRegister, ... } from "./screens/patients";
import { Dashboard } from "./screens/dashboard";
```

## 📊 File Sizes (approximate)

| File | Lines | Purpose |
|------|-------|---------|
| **App.tsx** | 150 | Main app logic |
| **Button.tsx** | 30 | UI component |
| **Card.tsx** | 40 | UI component |
| **TopBar.tsx** | 130 | Layout component |
| **LeftNav.tsx** | 70 | Layout component |
| **PatientsList.tsx** | 100 | Screen |
| **PatientRegister.tsx** | 130 | Screen |
| **Dashboard.tsx** | 150 | Screen |

**Total:** ~1200 lines split across 25+ files

## 🚀 Benefits of This Structure

### 1. **Maintainability**
- Each file has a single responsibility
- Easy to find and modify specific features
- Clear separation of concerns

### 2. **Scalability**
- Add new modules by creating new folders
- Add new screens without touching existing code
- Independent development of features

### 3. **Reusability**
- UI components used across all screens
- Layout components shared by all modules
- Constants imported where needed

### 4. **Testability**
- Each component can be unit tested independently
- Mock data can be easily replaced
- Clear inputs/outputs for each function

### 5. **Collaboration**
- Multiple developers can work on different modules
- No merge conflicts in large files
- Clear ownership of features

### 6. **Performance**
- Code splitting ready (React.lazy)
- Smaller bundle chunks
- Faster builds

## 📦 Adding New Features

### Adding a New Screen to Existing Module

1. Create file: `src/screens/patients/PatientVitals.tsx`
2. Export in: `src/screens/patients/index.ts`
3. Add route in: `src/App.tsx`

```typescript
// PatientVitals.tsx
export const PatientVitals: React.FC = () => { ... };

// patients/index.ts
export { PatientVitals } from './PatientVitals';

// App.tsx
{moduleKey === "patients" && sub === "Vitals" && <PatientVitals />}
```

### Adding a New Module

1. Add to `src/constants/modules.ts`
2. Create folder: `src/screens/newmodule/`
3. Create screen files
4. Add routes in `App.tsx`

### Adding a New UI Component

1. Create: `src/components/ui/Checkbox.tsx`
2. Export in: `src/components/ui/index.ts`
3. Use anywhere: `import { Checkbox } from '../../components/ui';`

## 🎯 Best Practices

### File Naming
- PascalCase for components: `PatientsList.tsx`
- camelCase for utilities: `modules.ts`
- Lowercase for configs: `index.ts`

### Component Structure
```typescript
// Imports
import React from "react";
import { Icon } from "lucide-react";
import { Button, Card } from "../../components/ui";

// Types (if needed)
interface Props { ... }

// Component
export const ComponentName: React.FC<Props> = ({ props }) => {
  // State & hooks
  // Render
  return <div>...</div>;
};
```

### Import Order
1. React & third-party libraries
2. Components (ui, layout)
3. Constants & types
4. Styles (if any)

## 🔍 Finding Things

| Looking for | Location |
|-------------|----------|
| Button styling | `src/components/ui/Button.tsx` |
| Navigation logic | `src/components/layout/LeftNav.tsx` |
| Patient list | `src/screens/patients/PatientsList.tsx` |
| Module config | `src/constants/modules.ts` |
| Main app logic | `src/App.tsx` |
| Theme toggle | `src/components/layout/TopBar.tsx` |

## 📱 Responsive Breakpoints

All components use Tailwind breakpoints:
- `sm`: 640px (mobile)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop - sidebar appears)
- `xl`: 1280px (large desktop)

## 🎨 Styling Approach

- **Tailwind CSS** for all styling
- **Framer Motion** for animations
- **Dark mode** via `dark:` prefix
- **Custom classes** in `index.css` (glass effects)

## 🔧 Development Workflow

1. Run dev server: `npm run dev`
2. Make changes to individual component files
3. Hot reload updates instantly
4. No need to restart for new files
5. Build for production: `npm run build`

---

**This modular structure provides a solid foundation for scaling the Hospital Management System to any size while maintaining code quality and developer experience!** 🚀

