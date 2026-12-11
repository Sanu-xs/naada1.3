import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="bg-brand shadow-glow grid size-9 shrink-0 place-items-center rounded-xl">
        <svg viewBox="0 0 64 64" className="size-6" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
            <path d="M16 28v8" />
            <path d="M24 20v24" />
            <path d="M32 14v36" />
            <path d="M40 22v20" />
            <path d="M48 27v10" />
          </g>
        </svg>
      </span>
      <span className="font-display text-xl font-extrabold tracking-[0.18em]">NAADA</span>
    </span>
  );
}
