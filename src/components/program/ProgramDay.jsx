import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock, Plus, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { entityService } from "@/services/entity-service";
import { Surface } from "@/components/shared/Surface";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PROGRAM, weekOf } from "@/lib/program";
import { useProgram } from "@/lib/useProgram";
import { cn } from "@/lib/utils";
import { ReadAlong } from "@/components/haven/ReadAlong";
import { programSegments,saveLearningAction } from "@/components/haven/learning-core.js";
import { useAuth } from "@/lib/AuthContext";
import { withUserScope } from "@/services/entity-service";
const independent=import.meta.env.VITE_HAVEN_INDEPENDENT==="true";

export function ProgramDayPage({ day }) {
  const { recordFor, setDay, loading, error,reload } = useProgram();
  const {user}=useAuth();const lock=useRef(false);
  const record = recordFor(day.n);
  const week = weekOf(day.n);
  const [reflection, setReflection] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setReflection(record?.reflection || "");
  }, [record?.id, record?.reflection]);

  const isDone = record?.status === "done";
  const prev = day.n > 1 ? day.n - 1 : null;
  const next = day.n < PROGRAM.days.length ? day.n + 1 : null;

  const addOption = (option) => {
    setReflection((current) => (current.trim() ? `${current.trim()}\n${option}` : option));
  };

  const saveReflection = async () => {
    if(lock.current||loading||error)return;lock.current=true;setBusy(true);
    try {
      await setDay(day.n, {
        reflection,
        status: isDone ? "done" : "in_progress",
      });
      toast.success("Saved");
    } catch {toast.error("Save not confirmed. Try again.");} finally {
      lock.current=false;setBusy(false);
    }
  };

  const toggleComplete = async () => {
    if(lock.current||loading||error)return;lock.current=true;setBusy(true);
    try {
      if (isDone) {
        await setDay(day.n, { status: "not_started", completed_at: "" });
        toast.success("Day reopened");
      } else {
        await setDay(day.n, {
          status: "done",
          completed_at: new Date().toISOString(),
          reflection,
        });
        toast.success(`Day ${day.n} complete`);
      }
    } catch {toast.error("Save not confirmed. Try again.");} finally {
      lock.current=false;setBusy(false);
    }
  };

  const addToTasks = async () => {
    if(independent){if(lock.current||!user?.id)return;lock.current=true;setBusy(true);try{const run=()=>withUserScope(user.id,s=>saveLearningAction(s,"program:"+day.n,day.activity.title,day.activity.text));const result=await (navigator.locks?.request?navigator.locks.request("haven-learning",{ifAvailable:true},held=>{if(!held)throw Error("Save in progress.");return run();}):run());toast.success(result.reused?"Existing action retained":"Action saved");}catch{toast.error("Action not confirmed. Check your tasks before retrying.");}finally{lock.current=false;setBusy(false);}return;}
    await entityService.create("Task", {
      title: day.activity.title,
      description: day.activity.text,
      priority: "should",
      status: "open",
      source: "manual",
    });
    toast.success("Added to your tasks");
  };

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-7 pb-4">
      <div className="flex items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="-ml-2 rounded-full text-muted-foreground">
          <Link to="/program">
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
            Programme
          </Link>
        </Button>
        <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Week {week.n} · Day {day.n} of {PROGRAM.days.length}
        </span>
      </div>

      <header>
        <p className="eyebrow">{week.title}</p>
        <h1 className="mt-2 font-display text-[30px] leading-[1.15] tracking-tight sm:text-[38px]">
          {day.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {day.minutes}
          </span>
          {isDone ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-area-sage/[0.15] px-2.5 py-1 text-area-sage">
              <Check className="h-3 w-3" aria-hidden="true" />
              Complete
            </span>
          ) : null}
          <span className="rounded-full border border-border/70 px-2.5 py-1">One activity</span>
        </div>
      </header>

      {independent&&<ReadAlong key={day.n} segments={programSegments(day)}/>}
      <Surface className="border-l-2 border-l-area-plum/50 p-4">
        <p className="eyebrow">Purpose</p>
        <p className="mt-1 text-[15px] leading-relaxed">{day.purpose}</p>
      </Surface>

      {day.intro?.map((paragraph) => (
        <p key={paragraph} className="text-[15px] leading-[1.75] text-foreground/85">
          {paragraph}
        </p>
      ))}

      {import.meta.env.VITE_HAVEN_INDEPENDENT==="true"&&day.n===11&&<Surface className="space-y-3 p-4"><h2 className="font-display text-xl">Apply this concept in your own life</h2><p className="text-sm text-muted-foreground">Build a manual snapshot of accessible money and essential expenses. Starting at zero or leaving an unknown amount blank is valid. You do not need to mark the lesson complete.</p><Button asChild variant="outline"><Link to="/financial-lab">Open Financial Reconstruction Lab <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true"/></Link></Button></Surface>}
      {import.meta.env.VITE_HAVEN_INDEPENDENT==="true"&&[15,17,20].includes(day.n)&&<Surface className="space-y-3 p-4"><h2 className="font-display text-xl">Apply what you are learning</h2><p className="text-sm text-muted-foreground">Explore skills, resources, and a zero-cost test in the Identity &amp; Income Lab. Lesson completion is not required.</p><Button asChild variant="outline"><Link to="/income-lab">Open Identity &amp; Income Lab <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true"/></Link></Button></Surface>}
      {import.meta.env.VITE_HAVEN_INDEPENDENT==="true"&&[16,27,29].includes(day.n)&&<Surface className="space-y-3 p-4"><h2 className="font-display text-xl">Apply this concept to a personal system</h2><p className="text-sm text-muted-foreground">Design minimum, standard and recovery versions. You can start without completing the lesson.</p><Button asChild variant="outline"><Link to="/systems">Open Personal Systems Builder <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true"/></Link></Button></Surface>}
      <section aria-label="Today's activity" className="space-y-3">
        <Surface className="p-5">
          <p className="eyebrow">Today's activity</p>
          <h2 className="mt-1 font-display text-xl leading-snug">{day.activity.title}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            {day.activity.text}
          </p>

          {day.activity.options?.length ? (
            <div className="mt-4">
              <p className="text-xs text-muted-foreground">
                Tap anything that fits — it drops into your reflection below.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {day.activity.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => addOption(option)}
                    className={cn(
                      "rounded-full border border-border/70 bg-secondary/60 px-3 py-1.5 text-left text-xs leading-snug",
                      "transition-colors hover:border-primary/40 hover:bg-secondary"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {day.activity.examples?.length ? (
            <ul className="mt-4 space-y-2">
              {day.activity.examples.map((example) => (
                <li
                  key={example}
                  className="rounded-xl bg-secondary/50 px-3 py-2 text-sm leading-relaxed text-muted-foreground"
                >
                  {example}
                </li>
              ))}
            </ul>
          ) : null}

          {day.activity.note ? (
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{day.activity.note}</p>
          ) : null}
        </Surface>

        <Surface className="bg-area-rose/[0.07] p-4">
          <p className="eyebrow">Low-energy alternative</p>
          <p className="mt-1 text-sm leading-relaxed">{day.lowEnergy}</p>
        </Surface>

        <Surface className="flex items-start gap-2 p-4">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-area-sage" aria-hidden="true" />
          <p className="text-sm leading-relaxed">
            <span className="font-medium">Today is complete when:</span> {day.complete}
          </p>
        </Surface>
      </section>

      <section aria-label="Reflection" className="space-y-2">
        {independent&&error&&<p role="alert" className="text-sm text-destructive">Progress could not load. Saving is disabled until the record can be checked. <button type="button" className="underline" onClick={reload}>Retry</button></p>}
        <label htmlFor="reflection" className="text-sm font-medium">
          Your reflection
        </label>
        <Textarea
          id="reflection"
          value={reflection}
          disabled={loading||busy||!!error}
          onChange={(event) => setReflection(event.target.value)}
          placeholder="One word is enough. Approximate answers are acceptable."
          className="min-h-[120px] resize-y bg-card text-[15px] leading-relaxed"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={saveReflection} disabled={busy||loading||!!error} variant="outline" className="rounded-full">
            Save reflection
          </Button>
          <Button onClick={toggleComplete} disabled={busy||loading||!!error} className="rounded-full">
            {isDone ? (
              <>
                <RotateCcw className="mr-1.5 h-4 w-4" aria-hidden="true" />
                Reopen day
              </>
            ) : (
              <>
                <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                Mark complete
              </>
            )}
          </Button>
          <Button onClick={addToTasks} disabled={busy||loading||!!error} variant="ghost" className="rounded-full text-muted-foreground">
            <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Add to my tasks
          </Button>
        </div>
      </section>

      <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-4">
        {prev ? (
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <Link to="/program/$day" params={{ day: String(prev) }}>
              <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
              Day {prev}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <Link to="/program/$day" params={{ day: String(next) }}>
              Day {next}
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <Link to="/program">
              <Sparkles className="mr-1 h-4 w-4" aria-hidden="true" />
              Back to the programme
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}