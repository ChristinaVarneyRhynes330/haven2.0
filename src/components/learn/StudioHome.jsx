import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, Sparkles } from "lucide-react";
import { ErrorBlock,LoadingBlock } from "@/components/shared/States";
import { Surface, SectionHeader } from "@/components/shared/Surface";
import { Button } from "@/components/ui/button";
import { LessonCard } from "@/components/learn/LessonCard";
import { areaDot } from "@/lib/design";
import { LESSONS, TRACKS, lessonsInTrack } from "@/lib/lessons";
import { useLessons } from "@/lib/useLessons";
import { cn } from "@/lib/utils";

const CAPACITY = [
  { id: "low", label: "Very little", hint: "4-minute lessons", max: 4 },
  { id: "some", label: "Some", hint: "anything short", max: 99 },
];

export function StudioHome() {
  const { done, total, next, loading, error,reload,recordFor } = useLessons();
  const [capacity, setCapacity] = useState("some");

  const limit = CAPACITY.find((option) => option.id === capacity)?.max ?? 99;
  const suggestions = LESSONS.filter((lesson) => lesson.minutes <= limit).slice(0, 3);
  const percent = Math.round((done / total) * 100);
  if(error)return <div className="space-y-3"><ErrorBlock message="Lesson progress could not load." onRetry={reload}/><Link to="/learn/library">Browse the library without progress information</Link></div>;
  if(loading)return <LoadingBlock/>;

  return (
    <div className="animate-fade-in space-y-9">
      <header className="petal rounded-3xl border border-border/60 px-5 py-7 sm:px-8 sm:py-9">
        <p className="eyebrow">Microlearning · no streaks</p>
        <h1 className="mt-2 max-w-2xl font-display text-[32px] leading-[1.08] tracking-tight sm:text-[44px]">
          Small lessons. Real life.
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-foreground/75">
          Three to five minutes each, one idea at a time. Stop mid-lesson, repeat a lesson,
          or skip the ones that aren't yours. Nothing here is scored.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-card/80 px-2.5 py-1">
            {loading ? "Reading your progress…" : `${done} of ${total} lessons explored`}
          </span>
          <span className="rounded-full bg-card/80 px-2.5 py-1">Read or listen</span>
          <span className="rounded-full bg-card/80 px-2.5 py-1">Private to you</span>
        </div>
        <div
          className="mt-4 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-card/80"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Studio progress"
        >
          <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
        </div>
      </header>

      {next ? (
        <Surface className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="eyebrow">Pick up where you left off</p>
            <p className="mt-1 font-display text-xl leading-snug">{next.title}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {next.minutes} minutes · {next.promise}
            </p>
          </div>
          <Button asChild className="shrink-0 rounded-full">
            <Link to="/learn/$lessonId" params={{ lessonId: next.id }}>
              {recordFor(next.id) ? "Continue lesson" : "Start lesson"}
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </Surface>
      ) : (
        <Surface className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            You've explored every lesson. They stay open — repeating one is allowed.
          </p>
          <Button asChild variant="outline" className="shrink-0 rounded-full">
            <Link to="/learn/library">Open the library</Link>
          </Button>
        </Surface>
      )}

      <section aria-label="Lessons for right now" className="space-y-3">
        <SectionHeader
          eyebrow="Right now"
          title="How much capacity do you have?"
          description="This only changes what's suggested. It isn't a score, and you can change it any time."
        />
        <div className="flex flex-wrap gap-2">
          {CAPACITY.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setCapacity(option.id)}
              aria-pressed={capacity === option.id}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                capacity === option.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/70 bg-card text-muted-foreground hover:border-primary/30"
              )}
            >
              {option.label}
              <span className="ml-1.5 opacity-70">{option.hint}</span>
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {suggestions.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} status={recordFor(lesson.id)?.status} />
          ))}
        </div>
      </section>

      <section aria-label="Tracks" className="space-y-3">
        <SectionHeader
          eyebrow="Four tracks"
          title="Choose a direction"
          description="Each track is three short lessons. They can be done in any order."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {TRACKS.map((track) => {
            const lessons = lessonsInTrack(track.id);
            const completed = lessons.filter((lesson) => recordFor(lesson.id)?.status === "done").length;
            return (
              <Surface key={track.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={cn("h-2 w-2 rounded-full", areaDot(track.tone))} aria-hidden="true" />
                      <h3 className="font-display text-lg leading-snug">{track.title}</h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{track.blurb}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10.5px] text-muted-foreground">
                    {completed}/{lessons.length}
                  </span>
                </div>
                <ul className="mt-3 divide-y divide-border/60">
                  {lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <Link
                        to="/learn/$lessonId"
                        params={{ lessonId: lesson.id }}
                        className="group flex items-center gap-2 py-2.5 text-sm transition-colors hover:text-primary"
                      >
                        <span className="min-w-0 flex-1 truncate">{lesson.title}</span>
                        {recordFor(lesson.id)?.status === "done" ? (
                          <span className="shrink-0 text-[10.5px] text-area-sage">done</span>
                        ) : null}
                        <span className="shrink-0 text-[10.5px] text-muted-foreground">
                          {lesson.minutes} min
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Surface>
            );
          })}
        </div>
      </section>

      <section aria-label="The longer pathway" className="space-y-3">
        <SectionHeader
          eyebrow="When you want more"
          title="The 30-day pathway"
          description="The full Starting From Zero programme lives in Haven. Same ideas, longer arc."
        />
        <Surface className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg leading-snug">Starting From Zero</p>
              <p className="text-xs text-muted-foreground">
                A 30-day financial bootcamp. No catch-up debt, no deadlines.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-full">
            <Link to="/program">Open the programme</Link>
          </Button>
        </Surface>
      </section>

      <div className="flex items-center justify-center gap-2 pb-2 text-center text-xs text-muted-foreground">
        <Sparkles className="h-3 w-3" aria-hidden="true" />
        No streaks to break. Returning counts.
      </div>
    </div>
  );
}