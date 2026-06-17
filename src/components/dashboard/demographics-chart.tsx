"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { demographics } from "@/lib/data";

type TooltipProps = {
  active?: boolean;
  payload?: { name: string; value: number; color: string; dataKey: string }[];
  label?: string;
};

function BarTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-card/95 p-3 shadow-lift backdrop-blur">
      <p className="mb-1.5 text-xs font-semibold text-foreground">Age {label}</p>
      <div className="space-y-1">
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: p.color }}
            />
            <span className="capitalize text-muted-foreground">{p.name}</span>
            <span className="ml-auto font-semibold tabular-nums tnum text-foreground">
              {p.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemographicsChart() {
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-foreground">Demographics</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Patients by age & sex</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[hsl(163_72%_36%)]" />
            <span className="text-muted-foreground">Male</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[hsl(38_92%_54%)]" />
            <span className="text-muted-foreground">Female</span>
          </span>
        </div>
      </div>

      <div className="mt-4 h-[210px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={demographics}
            margin={{ top: 8, right: 4, left: -20, bottom: 0 }}
            barGap={4}
          >
            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="hsl(165 20% 89%)"
            />
            <XAxis
              dataKey="group"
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
              content={<BarTooltip />}
              cursor={{ fill: "hsl(162 22% 95%)" }}
            />
            <Bar
              dataKey="male"
              name="Male"
              fill="hsl(163 72% 36%)"
              radius={[5, 5, 0, 0]}
              maxBarSize={26}
              isAnimationActive={false}
            />
            <Bar
              dataKey="female"
              name="Female"
              fill="hsl(38 92% 54%)"
              radius={[5, 5, 0, 0]}
              maxBarSize={26}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border/60 pt-4">
        {[
          { label: "Female", value: "52%" },
          { label: "Male", value: "48%" },
          { label: "Median age", value: "41y" },
        ].map((s) => (
          <div key={s.label}>
            <p className="font-display text-lg font-bold tabular-nums tnum text-foreground">
              {s.value}
            </p>
            <p className="text-[11px] font-medium text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
