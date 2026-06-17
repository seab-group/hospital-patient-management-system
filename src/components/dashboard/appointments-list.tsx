"use client";

import { appointments, type AppointmentStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ArrowRight, Plus } from "lucide-react";

const statusBadge: Record<AppointmentStatus, { label: string; cls: string }> = {
  completed: { label: "Completed", cls: "bg-slate-100 text-slate-600" },
  "in-progress": { label: "In Progress", cls: "bg-emerald-100 text-emerald-700" },
  waiting: { label: "Waiting", cls: "bg-amber-100 text-amber-700" },
  confirmed: { label: "Confirmed", cls: "bg-teal-100 text-teal-700" },
};

export function AppointmentsList() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card shadow-soft">
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-foreground">Today&apos;s Schedule</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {appointments.length} appointments · Jun 17
          </p>
        </div>
        <button
          type="button"
          className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-foreground/70 transition-colors hover:bg-secondary"
          aria-label="Add appointment"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 divide-y divide-border/60">
        {appointments.map((a) => {
          const badge = statusBadge[a.status];
          return (
            <div
              key={a.time + a.patient}
              className="group flex items-center gap-3 px-5 py-3 transition-colors hover:bg-secondary/40"
            >
              <div className="w-11 shrink-0 text-right">
                <p className="text-sm font-semibold tabular-nums tnum text-foreground">
                  {a.time}
                </p>
              </div>
              <div
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold",
                  a.color,
                )}
              >
                {a.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {a.patient}
                </p>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <p className="truncate text-xs text-muted-foreground">
                    {a.type} · {a.doctor}
                  </p>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      badge.cls,
                    )}
                  >
                    {badge.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-border/70 p-3">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
        >
          View full calendar
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
