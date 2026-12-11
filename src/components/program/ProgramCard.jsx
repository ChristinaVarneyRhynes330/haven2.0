import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { Surface } from "@/components/shared/Surface";
import { Button } from "@/components/ui/button";
import { useProgram } from "@/lib/useProgram";

/** Compact teaser for the programme, shown on Home. */
export function ProgramCard() {
  const { done, total, next, loading } = useProgram();
  const percent = Math.round((done / total) * 100);

  return (
    <Surface className="petal overflow-hidden p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">The classroom</p>
          <h2 className="mt-1 font-display text-xl leading-snug">Starting From Zero</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {loading ? "Reading your progress…" : `${done} of ${total} days explored`}
          </p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card text-area-plum shadow-soft">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-card/70"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Programme progress"
      >
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
      </div>

      <Link
        to="/learn"
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
      >
        Prefer 4-minute lessons? Open the Learning Studio
        <ArrowRight className="h-3 w-3" aria-hidden="true" />
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {next ? (
            <>
              Day {next.n} · {next.title}
            </>
          ) : (
            "Every day is open to you, any time."
          )}
        </p>
        <Button asChild size="sm" variant="outline" className="rounded-full">
          <Link to={next ? "/program/$day" : "/program"} params={next ? { day: String(next.n) } : undefined}>
            {done ? "Continue" : "Begin"}
            <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </Surface>
  );
}