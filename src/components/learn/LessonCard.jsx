import { Link } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { areaSoft, areaText, areaDot } from "@/lib/design";
import { trackById } from "@/lib/lessons";
import { cn } from "@/lib/utils";

/** One lesson, sized for a glance. */
export function LessonCard({ lesson, status }) {
  const track = trackById(lesson.track);
  const isDone = status === "done";

  return (
    <Link
      to="/learn/$lessonId"
      params={{ lessonId: lesson.id }}
      className="group flex flex-col rounded-2xl border border-border/70 bg-card p-4 shadow-soft transition-colors hover:border-primary/30 hover:bg-secondary/30"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10.5px] font-medium",
            areaSoft(track.tone)
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", areaDot(track.tone))} aria-hidden="true" />
          {track.title}
        </span>
        {isDone ? (
          <span className={cn("inline-flex items-center gap-1 text-[11px]", areaText("sage"))}>
            <Check className="h-3 w-3" aria-hidden="true" />
            Done
          </span>
        ) : null}
      </div>

      <p className="mt-2.5 font-display text-lg leading-snug">{lesson.title}</p>
      <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">{lesson.promise}</p>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <Clock className="h-3 w-3" aria-hidden="true" />
        {lesson.minutes} minutes · {lesson.steps.length} short steps
      </p>
    </Link>
  );
}