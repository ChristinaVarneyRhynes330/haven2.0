import { Link } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/** One day in the programme list. */
export function DayRow({ day, status }) {
  const isDone = status === "done";

  return (
    <Link
      to="/program/$day"
      params={{ day: String(day.n) }}
      className={cn(
        "group flex items-start gap-3 rounded-2xl border border-border/70 bg-card p-3.5 shadow-soft transition-colors",
        "hover:border-primary/30 hover:bg-secondary/40"
      )}
    >
      <span
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[13px] font-medium tabular",
          isDone
            ? "bg-area-sage/[0.15] text-area-sage"
            : "bg-secondary text-secondary-foreground"
        )}
        aria-hidden="true"
      >
        {isDone ? <Check className="h-4 w-4" /> : String(day.n).padStart(2, "0")}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium leading-snug">{day.title}</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {day.minutes}
          {isDone ? <span className="text-area-sage">· Complete</span> : null}
        </span>
      </span>
    </Link>
  );
}