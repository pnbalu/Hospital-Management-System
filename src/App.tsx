import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home } from "lucide-react";

// Components
import { TopBar, LeftNav } from "./components/layout";
import { PlaceholderScreen } from "./components/PlaceholderScreen";

// Constants
import { MODULES } from "./constants/modules";

// Auth Screens
import { Login, ForgotPassword, ResetPassword } from "./screens/auth";

// Screens
import { Dashboard } from "./screens/dashboard";
import { 
  PatientsList, 
  PatientRegister, 
  PatientEncounters, 
  PatientAllergies, 
  PatientMedications, 
  PatientDocuments 
} from "./screens/patients";
import {
  AppointmentToday,
  AppointmentCalendar,
  AppointmentNew
} from "./screens/appointments";
import {
  EMRNotes,
  EMRVitals,
  EMROrders,
  EMRResults
} from "./screens/emr";
import {
  AdmitPatient,
  PatientTransfers,
  DischargeProcess
} from "./screens/admissions";
import {
  PharmacyQueue,
  DispenseWorkflow,
  PharmacyInventory
} from "./screens/pharmacy";
import {
  SpecimenTracking,
  PendingTests,
  LabResultsEntry
} from "./screens/laboratory";
import {
  RadiologyWorklist,
  RadiologyReports
} from "./screens/radiology";
import {
  BillsManagement,
  PaymentProcessing,
  AccountsReceivable
} from "./screens/billing";
import {
  EligibilityCheck,
  ClaimsManagement,
  DenialManagement
} from "./screens/insurance";
import {
  InventoryItems,
  ReceiveStock,
  IssueStock
} from "./screens/inventory";
import {
  UserManagement,
  RolePermissions,
  FacilitySettings
} from "./screens/admin";
import { OrdersHub } from "./screens/orders";
import { Reports } from "./screens/reports";

export default function HospitalUI() {
  // Simple routing state (in production, use React Router or similar)
  const [authPage, setAuthPage] = useState<'login' | 'forgot' | 'reset' | null>(() => {
    // Check URL hash for auth pages
    const hash = window.location.hash.slice(1);
    if (hash === 'login' || hash === 'forgot-password' || hash === 'reset-password') {
      return hash === 'forgot-password' ? 'forgot' : hash === 'reset-password' ? 'reset' : 'login';
    }
    // For demo purposes, show login initially. In production, check for auth token.
    return localStorage.getItem('isAuthenticated') === 'true' ? null : 'login';
  });

  const [moduleKey, setModuleKey] = useState<string>(MODULES[0].key);
  const [sub, setSub] = useState<string>(MODULES[0].subs[0]);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    // Reset submenu when module changes
    const m = MODULES.find(m => m.key === moduleKey)!;
    setSub(m.subs[0]);
  }, [moduleKey]);

  useEffect(() => {
    // Apply theme
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Handle successful login (for future use when wiring up actual login)
  // const handleLogin = () => {
  //   localStorage.setItem('isAuthenticated', 'true');
  //   setAuthPage(null);
  // };

  // Handle logout (for future use when adding logout button)
  // const handleLogout = () => {
  //   localStorage.removeItem('isAuthenticated');
  //   setAuthPage('login');
  // };

  // If showing auth pages, render them without main layout
  if (authPage === 'login') {
    return <Login />;
  }
  if (authPage === 'forgot') {
    return <ForgotPassword />;
  }
  if (authPage === 'reset') {
    return <ResetPassword />;
  }

  const currentModule = MODULES.find(m => m.key === moduleKey);
  const ModuleIcon = currentModule?.icon || Home;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Animated background gradient */}
      <div className="fixed inset-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="flex relative z-10">
        <LeftNav current={moduleKey} onChange={setModuleKey} modules={MODULES} />
        <main className="flex-1 min-w-0">
          <TopBar 
            moduleKey={moduleKey} 
            sub={sub} 
            onSubChange={setSub}
            isDark={isDark}
            onThemeToggle={() => setIsDark(!isDark)}
            modules={MODULES}
          />

          <div className="p-6 lg:p-8 space-y-6">
            {/* Breadcrumb */}
            <motion.div 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Home className="h-4 w-4"/>
                <span>/</span>
                <span className="capitalize">{moduleKey}</span>
                <span>/</span>
                <span className="text-gray-700 dark:text-gray-300 font-medium">{sub}</span>
              </div>
            </motion.div>

            {/* Content Area with Route Switching */}
            <AnimatePresence mode="wait">
              <motion.div
                key={moduleKey + sub}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Dashboard Module */}
                {moduleKey === "dashboard" && <Dashboard />}
                
                {/* Patients Module */}
                {moduleKey === "patients" && sub === "List" && <PatientsList />}
                {moduleKey === "patients" && sub === "Register" && <PatientRegister />}
                {moduleKey === "patients" && sub === "Encounters" && <PatientEncounters />}
                {moduleKey === "patients" && sub === "Allergies" && <PatientAllergies />}
                {moduleKey === "patients" && sub === "Medications" && <PatientMedications />}
                {moduleKey === "patients" && sub === "Documents" && <PatientDocuments />}
                
                {/* Appointments Module */}
                {moduleKey === "appointments" && sub === "Today" && <AppointmentToday />}
                {moduleKey === "appointments" && sub === "Calendar" && <AppointmentCalendar />}
                {moduleKey === "appointments" && sub === "New" && <AppointmentNew />}
                
                {/* EMR Module */}
                {moduleKey === "emr" && sub === "Notes" && <EMRNotes />}
                {moduleKey === "emr" && sub === "Vitals" && <EMRVitals />}
                {moduleKey === "emr" && sub === "Orders" && <EMROrders />}
                {moduleKey === "emr" && sub === "Results" && <EMRResults />}
                
                {/* Admissions Module */}
                {moduleKey === "admissions" && sub === "Admit" && <AdmitPatient />}
                {moduleKey === "admissions" && sub === "Transfers" && <PatientTransfers />}
                {moduleKey === "admissions" && sub === "Discharge" && <DischargeProcess />}
                
                {/* Pharmacy Module */}
                {moduleKey === "pharmacy" && sub === "Queue" && <PharmacyQueue />}
                {moduleKey === "pharmacy" && sub === "Dispense" && <DispenseWorkflow />}
                {moduleKey === "pharmacy" && sub === "Inventory" && <PharmacyInventory />}
                
                {/* Laboratory Module */}
                {moduleKey === "lab" && sub === "Specimens" && <SpecimenTracking />}
                {moduleKey === "lab" && sub === "Pending" && <PendingTests />}
                {moduleKey === "lab" && sub === "Results" && <LabResultsEntry />}
                
                {/* Radiology Module */}
                {moduleKey === "radiology" && sub === "Worklist" && <RadiologyWorklist />}
                {moduleKey === "radiology" && sub === "Reports" && <RadiologyReports />}
                
                {/* Billing Module */}
                {moduleKey === "billing" && sub === "Bills" && <BillsManagement />}
                {moduleKey === "billing" && sub === "Payments" && <PaymentProcessing />}
                {moduleKey === "billing" && sub === "A/R" && <AccountsReceivable />}
                
                {/* Insurance Module */}
                {moduleKey === "insurance" && sub === "Eligibility" && <EligibilityCheck />}
                {moduleKey === "insurance" && sub === "Claims" && <ClaimsManagement />}
                {moduleKey === "insurance" && sub === "Denials" && <DenialManagement />}
                
                {/* Inventory Module */}
                {moduleKey === "inventory" && sub === "Items" && <InventoryItems />}
                {moduleKey === "inventory" && sub === "Receive" && <ReceiveStock />}
                {moduleKey === "inventory" && sub === "Issue" && <IssueStock />}
                
                {/* Admin Module */}
                {moduleKey === "admin" && sub === "Users" && <UserManagement />}
                {moduleKey === "admin" && sub === "Roles" && <RolePermissions />}
                {moduleKey === "admin" && sub === "Facilities" && <FacilitySettings />}
                
                {/* Orders Module */}
                {moduleKey === "orders" && <OrdersHub sub={sub} />}
                
                {/* Reports Module */}
                {moduleKey === "reports" && <Reports />}

                {/* Placeholder for other modules */}
                {!["dashboard", "patients", "appointments", "emr", "admissions", "pharmacy", "lab", "radiology", "billing", "insurance", "inventory", "admin", "orders", "reports"].includes(moduleKey) && (
                  <PlaceholderScreen 
                    moduleName={currentModule?.label || ""}
                    subName={sub}
                    moduleColor={currentModule?.color || ""}
                    ModuleIcon={ModuleIcon}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
