"use client";

import { activity, type ActivityKind } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  BedDouble,
  FileText,
  FlaskConical,
  LogOut,
  Pill,
  type LucideIcon,
} from "lucide-react";

const kindConfig: Record<
  ActivityKind,
  { icon: LucideIcon; cls: string }
> = {
  alert: { icon: AlertTriangle, cls: "bg-rose-100 text-rose-600" },
  admit: { icon: BedDouble, cls: "bg-emerald-100 text-emerald-600" },
  prescription: { icon: Pill, cls: "bg-teal-100 text-teal-600" },
  lab: { icon: FlaskConical, cls: "bg-amber-100 text-amber-600" },
  record: { icon: FileText, cls: "bg-cyan-100 text-cyan-600" },
  discharge: { icon: LogOut, cls: "bg-slate-100 text-slate-600" },
};

export function ActivityFeed() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card shadow-soft">
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-foreground">Recent Activity</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">Live clinical events</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Live
        </span>
      </div>

      <div className="flex-1 px-5 py-4">
        <ol className="relative space-y-5">
          <span className="absolute bottom-2 left-[15px] top-2 w-px bg-border" />
          {activity.map((item) => {
            const cfg = kindConfig[item.kind];
            return (
              <li key={item.id} className="relative flex gap-3.5">
                <div
                  className={cn(
                    "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ring-4 ring-card",
                    cfg.cls,
                  )}
                >
                  <cfg.icon className="h-[15px] w-[15px]" strokeWidth={2.2} />
                </div>
                <div className="min-w-0 flex-1 pb-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <span className="shrink-0 text-[11px] tabular-nums tnum text-muted-foreground">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-foreground/50">
                    {item.actor}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
