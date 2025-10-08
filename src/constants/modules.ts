import { 
  Home, Users, CalendarDays, Stethoscope, ClipboardList, 
  BedDouble, Syringe, FlaskConical, Image as ImageIcon, 
  Receipt, ShieldCheck, Boxes, BarChart3, Settings 
} from "lucide-react";

export const MODULES = [
  { key: "dashboard", label: "Dashboard", icon: Home, subs: ["Overview", "Tasks", "Alerts"], color: "from-blue-500 to-cyan-500" },
  { key: "patients", label: "Patients", icon: Users, subs: ["List", "Register", "Encounters", "Allergies", "Medications", "Documents"], color: "from-purple-500 to-pink-500" },
  { key: "appointments", label: "Appointments", icon: CalendarDays, subs: ["Today", "Calendar", "New"], color: "from-green-500 to-emerald-500" },
  { key: "emr", label: "EMR", icon: Stethoscope, subs: ["Notes", "Vitals", "Orders", "Results"], color: "from-red-500 to-orange-500" },
  { key: "orders", label: "Orders", icon: ClipboardList, subs: ["Lab", "Radiology", "Pharmacy"], color: "from-indigo-500 to-purple-500" },
  { key: "admissions", label: "Admissions", icon: BedDouble, subs: ["Admit", "Transfers", "Discharge"], color: "from-teal-500 to-cyan-500" },
  { key: "pharmacy", label: "Pharmacy", icon: Syringe, subs: ["Queue", "Dispense", "Inventory"], color: "from-pink-500 to-rose-500" },
  { key: "lab", label: "Laboratory", icon: FlaskConical, subs: ["Specimens", "Pending", "Results"], color: "from-amber-500 to-yellow-500" },
  { key: "radiology", label: "Radiology", icon: ImageIcon, subs: ["Worklist", "Reports"], color: "from-violet-500 to-purple-500" },
  { key: "billing", label: "Billing", icon: Receipt, subs: ["Bills", "Payments", "A/R"], color: "from-emerald-500 to-green-500" },
  { key: "insurance", label: "Insurance", icon: ShieldCheck, subs: ["Eligibility", "Claims", "Denials"], color: "from-sky-500 to-blue-500" },
  { key: "inventory", label: "Inventory", icon: Boxes, subs: ["Items", "Receive", "Issue"], color: "from-orange-500 to-red-500" },
  { key: "reports", label: "Reports", icon: BarChart3, subs: ["Occupancy", "Lab TAT", "A/R Aging"], color: "from-fuchsia-500 to-pink-500" },
  { key: "admin", label: "Admin", icon: Settings, subs: ["Users", "Roles", "Facilities"], color: "from-slate-500 to-gray-500" },
] as const;

