import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  FlaskConical,
  Pill,
  Stethoscope,
  Activity,
  CreditCard,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/* ----------------------------- Navigation ----------------------------- */
export type NavItem = {
  label: string;
  icon: LucideIcon;
  badge?: string;
  active?: boolean;
};

export const navSections: { title: string; items: NavItem[] }[] = [
  {
    title: "Clinical",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, active: true },
      { label: "Patients", icon: Users, badge: "2,847" },
      { label: "Appointments", icon: CalendarDays, badge: "24" },
      { label: "Medical Records", icon: FileText },
      { label: "Lab Results", icon: FlaskConical, badge: "8" },
      { label: "Prescriptions", icon: Pill },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Care Team", icon: Stethoscope },
      { label: "Analytics", icon: Activity },
      { label: "Billing", icon: CreditCard },
      { label: "Compliance", icon: ShieldCheck },
      { label: "Settings", icon: Settings },
    ],
  },
];

/* ------------------------------- KPIs -------------------------------- */
export type Kpi = {
  id: string;
  label: string;
  value: string;
  unit?: string;
  delta: number; // percent
  trend: "up" | "down";
  positive: boolean; // whether the trend is good
  caption: string;
  icon: LucideIcon;
  spark: number[];
  accent: string; // tailwind text/border color token
};

export const kpis: Kpi[] = [
  {
    id: "patients",
    label: "Total Patients",
    value: "2,847",
    delta: 12.4,
    trend: "up",
    positive: true,
    caption: "184 new this month",
    icon: Users,
    spark: [18, 22, 20, 27, 26, 31, 30, 36, 34, 41, 44, 48],
    accent: "emerald",
  },
  {
    id: "appointments",
    label: "Appointments Today",
    value: "24",
    delta: 8.1,
    trend: "up",
    positive: true,
    caption: "6 awaiting check-in",
    icon: CalendarDays,
    spark: [12, 16, 14, 18, 15, 19, 17, 21, 20, 22, 21, 24],
    accent: "teal",
  },
  {
    id: "labs",
    label: "Pending Lab Results",
    value: "8",
    delta: 3.2,
    trend: "down",
    positive: true,
    caption: "2 flagged as critical",
    icon: FlaskConical,
    spark: [22, 19, 21, 16, 18, 14, 15, 12, 13, 10, 9, 8],
    accent: "amber",
  },
  {
    id: "occupancy",
    label: "Bed Occupancy",
    value: "82",
    unit: "%",
    delta: 4.6,
    trend: "up",
    positive: false,
    caption: "246 of 300 beds in use",
    icon: Activity,
    spark: [60, 64, 63, 68, 70, 72, 71, 75, 78, 79, 80, 82],
    accent: "rose",
  },
];

/* ------------------------- Admissions / Visits ------------------------ */
export type AdmissionPoint = {
  month: string;
  admissions: number;
  discharges: number;
  outpatient: number;
};

export const admissionsData: AdmissionPoint[] = [
  { month: "Jan", admissions: 320, discharges: 298, outpatient: 540 },
  { month: "Feb", admissions: 348, discharges: 312, outpatient: 580 },
  { month: "Mar", admissions: 401, discharges: 360, outpatient: 612 },
  { month: "Apr", admissions: 372, discharges: 351, outpatient: 598 },
  { month: "May", admissions: 426, discharges: 389, outpatient: 661 },
  { month: "Jun", admissions: 455, discharges: 410, outpatient: 702 },
  { month: "Jul", admissions: 489, discharges: 441, outpatient: 738 },
  { month: "Aug", admissions: 472, discharges: 455, outpatient: 720 },
  { month: "Sep", admissions: 518, discharges: 478, outpatient: 769 },
  { month: "Oct", admissions: 547, discharges: 502, outpatient: 808 },
  { month: "Nov", admissions: 562, discharges: 521, outpatient: 832 },
  { month: "Dec", admissions: 598, discharges: 540, outpatient: 875 },
];

/* ----------------------------- Departments ---------------------------- */
export type Department = {
  name: string;
  value: number;
  color: string; // hsl
};

export const departments: Department[] = [
  { name: "Cardiology", value: 642, color: "hsl(163 72% 36%)" },
  { name: "Neurology", value: 486, color: "hsl(185 60% 42%)" },
  { name: "Pediatrics", value: 528, color: "hsl(38 92% 54%)" },
  { name: "Orthopedics", value: 394, color: "hsl(350 74% 60%)" },
  { name: "Oncology", value: 312, color: "hsl(135 44% 50%)" },
  { name: "General", value: 485, color: "hsl(168 14% 58%)" },
];

/* ----------------------------- Demographics --------------------------- */
export type AgeGroup = {
  group: string;
  male: number;
  female: number;
};

export const demographics: AgeGroup[] = [
  { group: "0–17", male: 186, female: 174 },
  { group: "18–34", male: 248, female: 312 },
  { group: "35–50", male: 322, female: 358 },
  { group: "51–65", male: 286, female: 264 },
  { group: "65+", male: 198, female: 226 },
];

/* ---------------------------- Appointments ---------------------------- */
export type AppointmentStatus = "confirmed" | "in-progress" | "waiting" | "completed";
export type Appointment = {
  time: string;
  patient: string;
  initials: string;
  type: string;
  doctor: string;
  status: AppointmentStatus;
  color: string;
};

export const appointments: Appointment[] = [
  {
    time: "08:30",
    patient: "Eleanor Whitfield",
    initials: "EW",
    type: "Cardiac Follow-up",
    doctor: "Dr. Reyes",
    status: "completed",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    time: "09:15",
    patient: "Marcus Bennett",
    initials: "MB",
    type: "MRI Consultation",
    doctor: "Dr. Cho",
    status: "in-progress",
    color: "bg-teal-100 text-teal-700",
  },
  {
    time: "10:00",
    patient: "Priya Nair",
    initials: "PN",
    type: "Pediatric Checkup",
    doctor: "Dr. Adeyemi",
    status: "waiting",
    color: "bg-amber-100 text-amber-700",
  },
  {
    time: "10:45",
    patient: "Diego Fuentes",
    initials: "DF",
    type: "Orthopedic Review",
    doctor: "Dr. Larsson",
    status: "confirmed",
    color: "bg-rose-100 text-rose-700",
  },
  {
    time: "11:30",
    patient: "Hana Kobayashi",
    initials: "HK",
    type: "Oncology Infusion",
    doctor: "Dr. Reyes",
    status: "confirmed",
    color: "bg-lime-100 text-lime-700",
  },
  {
    time: "13:00",
    patient: "Samuel O'Brien",
    initials: "SO",
    type: "Post-op Assessment",
    doctor: "Dr. Cho",
    status: "confirmed",
    color: "bg-cyan-100 text-cyan-700",
  },
];

/* ------------------------------ Activity ------------------------------ */
export type ActivityKind = "lab" | "admit" | "prescription" | "record" | "alert" | "discharge";
export type ActivityItem = {
  id: string;
  kind: ActivityKind;
  title: string;
  detail: string;
  time: string;
  actor: string;
};

export const activity: ActivityItem[] = [
  {
    id: "a1",
    kind: "alert",
    title: "Critical lab flagged",
    detail: "Potassium 6.2 mmol/L for M. Bennett",
    time: "4m ago",
    actor: "Lab System",
  },
  {
    id: "a2",
    kind: "admit",
    title: "New admission",
    detail: "J. Mwangi admitted to Cardiology — Room 412",
    time: "21m ago",
    actor: "Dr. Reyes",
  },
  {
    id: "a3",
    kind: "prescription",
    title: "Prescription issued",
    detail: "Metformin 500mg for P. Nair",
    time: "48m ago",
    actor: "Dr. Adeyemi",
  },
  {
    id: "a4",
    kind: "lab",
    title: "Results received",
    detail: "Complete blood count for E. Whitfield",
    time: "1h ago",
    actor: "Hematology",
  },
  {
    id: "a5",
    kind: "record",
    title: "Record updated",
    detail: "Imaging notes added for D. Fuentes",
    time: "2h ago",
    actor: "Dr. Larsson",
  },
  {
    id: "a6",
    kind: "discharge",
    title: "Patient discharged",
    detail: "L. Schmidt discharged from Orthopedics",
    time: "3h ago",
    actor: "Dr. Larsson",
  },
];

/* ------------------------------ Patients ------------------------------ */
export type PatientStatus = "Stable" | "Critical" | "Observation" | "Recovering" | "Discharged";
export type Patient = {
  id: string;
  name: string;
  initials: string;
  age: number;
  gender: "M" | "F";
  condition: string;
  department: string;
  doctor: string;
  status: PatientStatus;
  lastVisit: string;
  avatarColor: string;
};

export const patients: Patient[] = [
  {
    id: "PT-10294",
    name: "Eleanor Whitfield",
    initials: "EW",
    age: 67,
    gender: "F",
    condition: "Hypertension",
    department: "Cardiology",
    doctor: "Dr. Reyes",
    status: "Stable",
    lastVisit: "Today, 08:30",
    avatarColor: "from-emerald-400 to-teal-500",
  },
  {
    id: "PT-10288",
    name: "Marcus Bennett",
    initials: "MB",
    age: 54,
    gender: "M",
    condition: "Arrhythmia",
    department: "Cardiology",
    doctor: "Dr. Cho",
    status: "Critical",
    lastVisit: "Today, 09:15",
    avatarColor: "from-rose-400 to-rose-600",
  },
  {
    id: "PT-10275",
    name: "Priya Nair",
    initials: "PN",
    age: 8,
    gender: "F",
    condition: "Asthma",
    department: "Pediatrics",
    doctor: "Dr. Adeyemi",
    status: "Observation",
    lastVisit: "Today, 10:00",
    avatarColor: "from-amber-400 to-orange-500",
  },
  {
    id: "PT-10261",
    name: "Diego Fuentes",
    initials: "DF",
    age: 41,
    gender: "M",
    condition: "ACL Tear",
    department: "Orthopedics",
    doctor: "Dr. Larsson",
    status: "Recovering",
    lastVisit: "Yesterday",
    avatarColor: "from-teal-400 to-cyan-500",
  },
  {
    id: "PT-10250",
    name: "Hana Kobayashi",
    initials: "HK",
    age: 59,
    gender: "F",
    condition: "Breast Cancer",
    department: "Oncology",
    doctor: "Dr. Reyes",
    status: "Stable",
    lastVisit: "2 days ago",
    avatarColor: "from-lime-400 to-emerald-500",
  },
  {
    id: "PT-10243",
    name: "Samuel O'Brien",
    initials: "SO",
    age: 36,
    gender: "M",
    condition: "Appendectomy",
    department: "General",
    doctor: "Dr. Cho",
    status: "Recovering",
    lastVisit: "2 days ago",
    avatarColor: "from-cyan-400 to-teal-500",
  },
  {
    id: "PT-10231",
    name: "Lena Schmidt",
    initials: "LS",
    age: 72,
    gender: "F",
    condition: "Hip Replacement",
    department: "Orthopedics",
    doctor: "Dr. Larsson",
    status: "Discharged",
    lastVisit: "4 days ago",
    avatarColor: "from-emerald-400 to-green-600",
  },
  {
    id: "PT-10220",
    name: "Joseph Mwangi",
    initials: "JM",
    age: 48,
    gender: "M",
    condition: "Myocardial Infarction",
    department: "Cardiology",
    doctor: "Dr. Reyes",
    status: "Critical",
    lastVisit: "Today, 07:10",
    avatarColor: "from-rose-400 to-pink-600",
  },
];

export const statusStyles: Record<PatientStatus, string> = {
  Stable: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Critical: "bg-rose-50 text-rose-700 ring-rose-600/20",
  Observation: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Recovering: "bg-teal-50 text-teal-700 ring-teal-600/20",
  Discharged: "bg-slate-100 text-slate-600 ring-slate-500/20",
};
