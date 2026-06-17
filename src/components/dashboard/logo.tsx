import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative grid place-items-center rounded-xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 text-white shadow-[0_8px_20px_-6px_rgba(16,185,129,0.6)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-1/2 w-1/2"
        aria-hidden="true"
      >
        <path
          d="M2 12h3.5l1.8-5.2a.8.8 0 0 1 1.52.05l3.1 11.1a.8.8 0 0 0 1.54.02L16.4 12H22"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-white ring-2 ring-emerald-500" />
    </div>
  );
}

export function LogoWord({
  className,
  collapsed,
}: {
  className?: string;
  collapsed?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-9" />
      {!collapsed && (
        <div className="leading-none">
          <p className="font-display text-[17px] font-extrabold tracking-tight text-white">
            Mediva
          </p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-300/70">
            Patient Records
          </p>
        </div>
      )}
    </div>
  );
}
