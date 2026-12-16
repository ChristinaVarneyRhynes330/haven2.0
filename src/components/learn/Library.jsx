import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { LessonCard } from "@/components/learn/LessonCard";
import { LESSONS, TRACKS } from "@/lib/lessons";
import { useLessons } from "@/lib/useLessons";
import { cn } from "@/lib/utils";

const chipClass =
  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors border-border/70 bg-card text-muted-foreground hover:border-primary/30";
const chipActive = "border-primary bg-primary text-primary-foreground hover:border-primary";

export function Library() {
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState("all");
  const { recordFor, done, total, loading,error,reload } = useLessons();

  const term = query.trim().toLowerCase();
  const results = LESSONS.filter((lesson) => {
    const matchesTrack = track === "all" || lesson.track === track;
    const matchesTerm =
      !term ||
      lesson.title.toLowerCase().includes(term) ||
      lesson.promise.toLowerCase().includes(term);
    return matchesTrack && matchesTerm;
  });

  return (
    <div className="animate-fade-in space-y-6">
      <header>
        <p className="eyebrow">The library</p>
        <h1 className="mt-2 font-display text-[30px] leading-tight tracking-tight sm:text-[38px]">
          Every lesson, in any order.
        </h1>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          {loading?"Reading your progress…":error?"Progress unavailable.":done+" of "+total+" explored."} Nothing is locked, and there is no recommended sequence
          you can fall behind on.
        </p>
      </header>

      {error&&<button type="button" className="text-sm underline" onClick={reload}>Retry progress read</button>}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search lessons"
          aria-label="Search lessons"
          className="h-11 rounded-full bg-card pl-9"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTrack("all")}
          aria-pressed={track === "all"}
          className={cn(chipClass, track === "all" && chipActive)}
        >
          All lessons
        </button>
        {TRACKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTrack(item.id)}
            aria-pressed={track === item.id}
            className={cn(chipClass, track === item.id && chipActive)}
          >
            {item.title}
          </button>
        ))}
      </div>

      {results.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} status={loading||error?undefined:recordFor(lesson.id)?.status} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border/80 p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No lessons match that. Try a shorter word, or clear the track filter.
          </p>
        </div>
      )}
    </div>
  );
}