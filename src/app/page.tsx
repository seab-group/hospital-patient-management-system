import { SidebarContent } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { StatCards } from "@/components/dashboard/stat-cards";
import { AdmissionsChart } from "@/components/dashboard/admissions-chart";
import { DepartmentChart } from "@/components/dashboard/department-chart";
import { DemographicsChart } from "@/components/dashboard/demographics-chart";
import { AppointmentsList } from "@/components/dashboard/appointments-list";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { PatientsTable } from "@/components/dashboard/patients-table";
import { CalendarPlus, TriangleAlert, UserPlus } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="app-canvas min-h-screen">
      {/* Fixed desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] lg:block">
        <SidebarContent />
      </aside>

      <div className="lg:pl-[264px]">
        <Header />

        <main className="mx-auto max-w-[1600px] space-y-6 px-4 py-6 lg:px-7 lg:py-7">
          {/* Greeting */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="animate-fade-up">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px]">
                  Good morning, Dr. Reyes
                </h1>
                <span className="hidden text-2xl sm:inline">·</span>
                <p className="hidden text-sm font-medium text-muted-foreground sm:block">
                  Wednesday, June 17, 2026
                </p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Here&apos;s your clinical overview for today.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 animate-fade-up [animation-delay:80ms]">
              <span className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">
                <TriangleAlert className="h-4 w-4" />
                2 critical alerts
              </span>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground/80 shadow-soft transition-colors hover:bg-secondary"
              >
                <CalendarPlus className="h-4 w-4" />
                New Appointment
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 px-3.5 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                <UserPlus className="h-4 w-4" />
                Add Patient
              </button>
            </div>
          </div>

          {/* KPIs */}
          <StatCards />

          {/* Charts row */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <AdmissionsChart />
            </div>
            <div className="xl:col-span-1">
              <DepartmentChart />
            </div>
          </div>

          {/* Secondary row */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
            <DemographicsChart />
            <AppointmentsList />
            <ActivityFeed />
          </div>

          {/* Patients table */}
          <PatientsTable />

          <p className="pb-2 pt-2 text-center text-xs text-muted-foreground">
            Mediva EHR · Demo data shown · Protected health information is encrypted at rest.
          </p>
        </main>
      </div>
    </div>
  );
}
