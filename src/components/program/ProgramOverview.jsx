import {ErrorBlock,LoadingBlock} from "@/components/shared/States";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Feather, GraduationCap, ShieldQuestion } from "lucide-react";
import { Surface, SectionHeader } from "@/components/shared/Surface";
import { Button } from "@/components/ui/button";
import { DayRow } from "@/components/program/DayRow";
import { PROGRAM } from "@/lib/program";
import { useProgram } from "@/lib/useProgram";

export function ProgramOverview() {
  const { done, total, next, loading,error,reload, recordFor } = useProgram();
  const percent = Math.round((done / total) * 100);
  if(loading)return <LoadingBlock/>;
  if(error)return <ErrorBlock message="Program progress could not load. Try again before relying on completion counts." onRetry={reload}/>;

  return (
    <div className="animate-fade-in space-y-9">
      <header className="pt-1">
        <p className="eyebrow">The classroom</p>
        <h1 className="mt-2 font-display text-[32px] leading-[1.1] tracking-tight sm:text-[42px]">
          {PROGRAM.title}
        </h1>
        <p className="mt-1 text-sm uppercase tracking-[0.16em] text-muted-foreground">
          {PROGRAM.subtitle}
        </p>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {PROGRAM.line}
        </p>
        <Link
          to="/learn"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          Short on time? Take a 4-minute lesson in the Learning Studio
        </Link>
      </header>

      <Surface className="petal overflow-hidden p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Your pace</p>
            <p className="mt-1 font-display text-2xl">
              {loading ? "Reading your progress…" : `${done} of ${total} days explored`}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{PROGRAM.promise}</p>
          </div>
          {next ? (
            <Button asChild className="rounded-full">
              <Link to="/program/$day" params={{ day: String(next.n) }}>
                {recordFor(next.n)?.status==="in_progress"?`Resume Day ${next.n}`:`Open Day ${next.n}`}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/program/$day" params={{ day: "1" }}>
                Revisit Day 1
              </Link>
            </Button>
          )}
        </div>

        <div
          className="mt-5 h-2 w-full overflow-hidden rounded-full bg-card/80"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Programme progress"
        >
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
        </div>
      </Surface>

      <section aria-label="Permission slip" className="space-y-3">
        <SectionHeader
          eyebrow="Permission slip"
          title="There is no catch-up debt"
          description="Thirty days describes the curriculum, not a deadline you must meet. Missing three days does not create three additional assignments."
        />
        <Surface className="p-5">
          <ul className="grid gap-2 sm:grid-cols-2">
            {PROGRAM.permissions.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-area-sage" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Surface>
      </section>

      {PROGRAM.weeks.map((week) => {
        const days = PROGRAM.days.filter((day) => day.week === week.n);
        return (
          <section key={week.n} aria-label={week.title} className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border/70 bg-card font-display text-sm">
                {week.n}
              </span>
              <div className="min-w-0">
                <h2 className="text-lg leading-snug tracking-tight">{week.title}</h2>
                <p className="mt-0.5 text-xs italic text-muted-foreground">{week.line}</p>
              </div>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {days.map((day) => (
                <DayRow key={day.n} day={day} status={recordFor(day.n)?.status} />
              ))}
            </div>
          </section>
        );
      })}

      <section aria-label="Toolkit" className="space-y-3">
        <SectionHeader
          eyebrow="Carry these with you"
          title="Your financial toolkit"
          description="For the days when a whole lesson is too much."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {PROGRAM.toolkit.map((tool) => (
            <Surface key={tool.title} className="p-4">
              <div className="flex items-center gap-2">
                <Feather className="h-4 w-4 text-area-plum" aria-hidden="true" />
                <h3 className="font-display text-lg leading-snug">{tool.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tool.text}</p>
              <ul className="mt-2.5 space-y-1.5">
                {tool.steps.map((step) => (
                  <li key={step} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-area-rose" aria-hidden="true" />
                    {step}
                  </li>
                ))}
              </ul>
            </Surface>
          ))}
        </div>
      </section>

      <Surface className="flex items-start gap-3 p-4">
        <ShieldQuestion className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-muted-foreground">{PROGRAM.disclaimer}</p>
      </Surface>

      <div className="flex items-center justify-center gap-2 pb-2 text-xs text-muted-foreground">
        <BookOpen className="h-3 w-3" aria-hidden="true" />
        Your progress and reflections are private to you.
      </div>
    </div>
  );
}