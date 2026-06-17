"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { navSections } from "@/lib/data";
import { LogoWord } from "./logo";
import { ChevronsUpDown, LifeBuoy, Plus } from "lucide-react";

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="flex h-full flex-col bg-[hsl(192_34%_10%)] text-[hsl(160_18%_78%)]">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center border-b border-white/5 px-5">
        <LogoWord />
      </div>

      {/* Quick action */}
      <div className="px-3 pt-4">
        <button
          type="button"
          className="group flex w-full items-center gap-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(16,185,129,0.8)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          New Patient
          <kbd className="ml-auto rounded-md bg-black/15 px-1.5 py-0.5 text-[10px] font-medium text-white/80">
            N
          </kbd>
        </button>
      </div>

      {/* Nav */}
      <nav className="mt-4 flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        {navSections.map((section) => (
          <div key={section.title}>
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35">
              {section.title}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = active === item.label;
                return (
                  <button
                    type="button"
                    key={item.label}
                    onClick={() => {
                      setActive(item.label);
                      onNavigate?.();
                    }}
                    className={cn(
                      "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-white/60 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-emerald-400" />
                    )}
                    <item.icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0 transition-colors",
                        isActive
                          ? "text-emerald-400"
                          : "text-white/45 group-hover:text-emerald-300",
                      )}
                      strokeWidth={2}
                    />
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span
                        className={cn(
                          "ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums tnum",
                          isActive
                            ? "bg-emerald-400/20 text-emerald-200"
                            : "bg-white/8 text-white/55",
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* System status card */}
      <div className="px-3 pb-3">
        <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <p className="text-xs font-semibold text-white/90">All systems operational</p>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-white/40">
            HIPAA compliant · Last sync 2m ago
          </p>
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] py-1.5 text-[11px] font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LifeBuoy className="h-3.5 w-3.5" />
            Help & Support
          </button>
        </div>
      </div>

      {/* User */}
      <div className="border-t border-white/5 p-3">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/5"
        >
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-[13px] font-bold text-white">
            AR
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">Dr. Amara Reyes</p>
            <p className="truncate text-[11px] text-white/45">Chief Physician</p>
          </div>
          <ChevronsUpDown className="h-4 w-4 text-white/40" />
        </button>
      </div>
    </div>
  );
}
