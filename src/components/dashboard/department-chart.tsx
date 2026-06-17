"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { departments } from "@/lib/data";

const total = departments.reduce((s, d) => s + d.value, 0);

type TooltipProps = {
  active?: boolean;
  payload?: { name: string; value: number; payload: { color: string } }[];
};

function DonutTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  const pct = ((p.value / total) * 100).toFixed(1);
  return (
    <div className="rounded-xl border border-border bg-card/95 p-3 shadow-lift backdrop-blur">
      <div className="flex items-center gap-2 text-xs">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: p.payload.color }}
        />
        <span className="font-semibold text-foreground">{p.name}</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        <span className="font-semibold tabular-nums tnum text-foreground">
          {p.value.toLocaleString()}
        </span>{" "}
        patients · {pct}%
      </p>
    </div>
  );
}

export function DepartmentChart() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-5 shadow-soft sm:p-6">
      <div>
        <h3 className="text-base font-bold text-foreground">By Department</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Active patient distribution
        </p>
      </div>

      <div className="relative mx-auto mt-2 h-[180px] w-full max-w-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={departments}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={84}
              paddingAngle={3}
              cornerRadius={6}
              stroke="none"
              isAnimationActive={false}
            >
              {departments.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold tabular-nums tnum text-foreground">
            {total.toLocaleString()}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Patients
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-y-2.5">
        {departments.map((d) => {
          const pct = ((d.value / total) * 100).toFixed(0);
          return (
            <div key={d.name} className="flex items-center gap-2.5 text-sm">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: d.color }}
              />
              <span className="text-muted-foreground">{d.name}</span>
              <span className="ml-auto font-semibold tabular-nums tnum text-foreground">
                {d.value}
              </span>
              <span className="w-8 text-right text-xs tabular-nums tnum text-muted-foreground">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
