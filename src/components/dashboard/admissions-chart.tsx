"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { admissionsData } from "@/lib/data";
import { cn } from "@/lib/utils";

const ranges = ["6M", "12M", "YTD"] as const;

type TooltipProps = {
  active?: boolean;
  payload?: { name: string; value: number; color: string; dataKey: string }[];
  label?: string;
};

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-card/95 p-3 shadow-lift backdrop-blur">
      <p className="mb-1.5 text-xs font-semibold text-foreground">{label} 2026</p>
      <div className="space-y-1">
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: p.color }}
            />
            <span className="capitalize text-muted-foreground">{p.name}</span>
            <span className="ml-auto font-semibold tabular-nums tnum text-foreground">
              {p.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdmissionsChart() {
  const [range, setRange] = useState<(typeof ranges)[number]>("12M");
  const data = range === "6M" ? admissionsData.slice(-6) : admissionsData;

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-foreground">Patient Flow</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Admissions vs discharges over time
          </p>
        </div>
        <div className="flex rounded-lg border border-border bg-secondary/60 p-0.5">
          {ranges.map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-semibold transition-all",
                range === r
                  ? "bg-card text-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Summary + legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
        <div>
          <p className="font-display text-2xl font-bold tabular-nums tnum text-foreground">
            5,508
          </p>
          <div className="mt-0.5 flex items-center gap-1.5 text-xs">
            <span className="h-2.5 w-2.5 rounded-sm bg-[hsl(163_72%_36%)]" />
            <span className="text-muted-foreground">Admissions</span>
          </div>
        </div>
        <div>
          <p className="font-display text-2xl font-bold tabular-nums tnum text-foreground">
            5,057
          </p>
          <div className="mt-0.5 flex items-center gap-1.5 text-xs">
            <span className="h-2.5 w-2.5 rounded-sm bg-[hsl(185_60%_42%)]" />
            <span className="text-muted-foreground">Discharges</span>
          </div>
        </div>
        <div className="ml-auto hidden rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:block">
          Avg. length of stay 4.2 days
        </div>
      </div>

      <div className="mt-4 h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 6, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="grad-adm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(163 72% 36%)" stopOpacity={0.32} />
                <stop offset="95%" stopColor="hsl(163 72% 36%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="grad-dis" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(185 60% 42%)" stopOpacity={0.22} />
                <stop offset="95%" stopColor="hsl(185 60% 42%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="hsl(165 20% 89%)"
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "hsl(195 12% 50%)" }}
              dy={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "hsl(195 12% 50%)" }}
              width={48}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: "hsl(163 72% 36%)",
                strokeWidth: 1,
                strokeDasharray: "4 4",
              }}
            />
            <Area
              type="monotone"
              dataKey="admissions"
              name="Admissions"
              stroke="hsl(163 72% 36%)"
              strokeWidth={2.5}
              fill="url(#grad-adm)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="discharges"
              name="Discharges"
              stroke="hsl(185 60% 42%)"
              strokeWidth={2.5}
              fill="url(#grad-dis)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
