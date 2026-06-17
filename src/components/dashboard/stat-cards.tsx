"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { kpis, type Kpi } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentMap: Record<
  string,
  { text: string; soft: string; stroke: string }
> = {
  emerald: { text: "text-emerald-600", soft: "bg-emerald-50", stroke: "hsl(163 72% 36%)" },
  teal: { text: "text-teal-600", soft: "bg-teal-50", stroke: "hsl(185 60% 40%)" },
  amber: { text: "text-amber-600", soft: "bg-amber-50", stroke: "hsl(38 92% 50%)" },
  rose: { text: "text-rose-600", soft: "bg-rose-50", stroke: "hsl(350 74% 58%)" },
};

function StatCard({ kpi, index }: { kpi: Kpi; index: number }) {
  const accent = accentMap[kpi.accent] ?? accentMap.emerald;
  const data = kpi.spark.map((v, i) => ({ i, v }));
  const deltaUp = kpi.trend === "up";

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card animate-fade-up"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="flex items-start justify-between">
        <div
          className={cn(
            "grid h-11 w-11 place-items-center rounded-xl",
            accent.soft,
            accent.text,
          )}
        >
          <kpi.icon className="h-5 w-5" strokeWidth={2.2} />
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold tabular-nums tnum",
            kpi.positive
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700",
          )}
        >
          {deltaUp ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          {kpi.delta}%
        </span>
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
        <div className="mt-1 flex items-baseline gap-1">
          <span className="font-display text-3xl font-bold tracking-tight text-foreground tabular-nums tnum">
            {kpi.value}
          </span>
          {kpi.unit && (
            <span className="text-lg font-semibold text-muted-foreground">{kpi.unit}</span>
          )}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{kpi.caption}</p>
      </div>

      {/* sparkline */}
      <div className="pointer-events-none mt-3 h-12 w-full opacity-90">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`spark-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent.stroke} stopOpacity={0.28} />
                <stop offset="100%" stopColor={accent.stroke} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={accent.stroke}
              strokeWidth={2.5}
              fill={`url(#spark-${kpi.id})`}
              dot={false}
              isAnimationActive
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div
        className={cn(
          "pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
          accent.soft,
        )}
      />
    </div>
  );
}

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi, i) => (
        <StatCard key={kpi.id} kpi={kpi} index={i} />
      ))}
    </div>
  );
}
