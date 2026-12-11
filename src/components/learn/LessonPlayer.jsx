import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Plus,
  RotateCcw,
  Volume2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { entityService } from "@/services/entity-service";
import { Surface } from "@/components/shared/Surface";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { areaSoft } from "@/lib/design";
import { stepText, trackById } from "@/lib/lessons";
import { useLessons } from "@/lib/useLessons";
import { cn } from "@/lib/utils";

export function LessonPlayer({ lesson }) {
  const { recordFor, save, loading } = useLessons();
  const record = recordFor(lesson.id);
  const steps = lesson.steps;
  const track = trackById(lesson.track);

  const [index, setIndex] = useState(0);
  const [reflection, setReflection] = useState("");
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [finished, setFinished] = useState(false);
  const [busy, setBusy] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Resume where the learner stopped, once progress has loaded.
  useEffect(() => {
    if (hydrated || loading) return;
    const resumable = record?.status !== "done" ? Number(record?.step_index) || 0 : 0;
    setIndex(Math.min(resumable, steps.length - 1));
    setReflection(record?.reflection || "");
    setHydrated(true);
  }, [hydrated, loading, record, steps.length]);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const step = steps[index];
  const isLast = index === steps.length - 1;
  const takeaway = steps.find((item) => item.kind === "takeaway")?.text || lesson.promise;
  const percent = Math.round((index / Math.max(steps.length - 1, 1)) * 100);

  const persist = (patch) => {
    save(lesson.id, { step_index: index, reflection, status: "in_progress", ...patch }).catch(
      () => {}
    );
  };

  const advance = () => {
    if (isLast) {
      finish();
      return;
    }
    persist({ step_index: index + 1 });
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIndex(index + 1);
  };

  const finish = async () => {
    setBusy(true);
    try {
      await save(lesson.id, {
        status: "done",
        step_index: steps.length,
        reflection,
        completed_at: new Date().toISOString(),
      });
      setFinished(true);
    } catch {
      toast.error("Couldn't save that. Try finishing again.");
    } finally {
      setBusy(false);
    }
  };

  const repeat = () => {
    setAnswers({});
    setRevealed({});
    setIndex(0);
    setFinished(false);
  };

  const addToTasks = async () => {
    try {
      await entityService.create("Task", {
        title: lesson.title,
        description: [takeaway, reflection].filter(Boolean).join("\n\n"),
        priority: "should",
        status: "open",
        source: "manual",
      });
      toast.success("Added to your tasks");
    } catch {
      toast.error("Couldn't add that task. Try again.");
    }
  };

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(stepText(step));
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  if (finished) {
    return (
      <div className="animate-fade-in mx-auto max-w-2xl space-y-5 py-2">
        <Surface className="petal overflow-hidden p-6 sm:p-8">
          <p className="eyebrow">Lesson complete</p>
          <h1 className="mt-2 font-display text-[28px] leading-tight sm:text-[34px]">
            {lesson.title}
          </h1>
          <p className="mt-3 font-display text-lg italic leading-relaxed text-foreground/85">
            {takeaway}
          </p>
          {reflection ? (
            <blockquote className="mt-4 border-l-2 border-l-area-rose/60 pl-3 text-sm italic leading-relaxed text-muted-foreground">
              {reflection}
            </blockquote>
          ) : null}
        </Surface>

        <Surface className="space-y-3 p-5">
          <p className="text-sm text-muted-foreground">
            Nothing was scored. Carry the takeaway, or turn it into something you'll do.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={addToTasks} className="rounded-full">
              <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Add to my tasks
            </Button>
            {lesson.programDay ? (
              <Button asChild variant="outline" className="rounded-full">
                <Link to="/program/$day" params={{ day: String(lesson.programDay) }}>
                  Programme day {lesson.programDay}
                </Link>
              </Button>
            ) : null}
            <Button onClick={repeat} variant="ghost" className="rounded-full text-muted-foreground">
              <RotateCcw className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Repeat lesson
            </Button>
            <Button asChild variant="ghost" className="rounded-full text-muted-foreground">
              <Link to="/learn">Back to the studio</Link>
            </Button>
          </div>
        </Surface>
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="-ml-2 rounded-full text-muted-foreground">
          <Link to="/learn">
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
            Leave
          </Link>
        </Button>
        <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {lesson.minutes} min · {track.title}
        </span>
      </div>

      <div>
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            Step {index + 1} of {steps.length}
          </span>
          <button
            type="button"
            onClick={speak}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-2.5 py-1 transition-colors hover:bg-secondary/60"
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            Listen
          </button>
        </div>
        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Lesson progress"
        >
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <Surface className="p-5 sm:p-7">
        {step.kind === "idea" ? (
          <div>
            <span
              className={cn(
                "inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium",
                areaSoft(track.tone)
              )}
            >
              One idea
            </span>
            <h1 className="mt-3 font-display text-[26px] leading-tight sm:text-[30px]">
              {step.title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{step.text}</p>
            {step.bullets?.length ? (
              <ul className="mt-4 space-y-2">
                {step.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-area-rose" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}

        {step.kind === "reveal" ? (
          <div>
            <p className="eyebrow">Tap when you're ready</p>
            <h1 className="mt-2 font-display text-[24px] leading-snug">{step.prompt}</h1>
            {revealed[index] ? (
              <p className="mt-4 rounded-xl bg-secondary/60 p-4 text-[15px] leading-relaxed">
                {step.text}
              </p>
            ) : (
              <Button
                type="button"
                onClick={() => setRevealed({ ...revealed, [index]: true })}
                variant="outline"
                className="mt-4 rounded-full"
              >
                Show me
              </Button>
            )}
          </div>
        ) : null}

        {step.kind === "check" ? (
          <div>
            <span className="inline-flex rounded-full bg-secondary px-2 py-0.5 text-[10.5px] font-medium text-secondary-foreground">
              Quick check · no score
            </span>
            <h1 className="mt-3 font-display text-[22px] leading-snug sm:text-[26px]">
              {step.question}
            </h1>
            <div className="mt-4 space-y-2">
              {step.options.map((option, optionIndex) => {
                const picked = answers[index];
                const isPicked = picked === optionIndex;
                const isRight = optionIndex === step.answer;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAnswers({ ...answers, [index]: optionIndex })}
                    aria-pressed={isPicked}
                    className={cn(
                      "flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors",
                      isPicked && isRight && "border-area-sage bg-area-sage/[0.10]",
                      isPicked && !isRight && "border-destructive/60 bg-destructive/[0.06]",
                      !isPicked && "border-border/70 bg-card hover:border-primary/30 hover:bg-secondary/40"
                    )}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isPicked && isRight ? (
                        <Check className="h-4 w-4 text-area-sage" aria-hidden="true" />
                      ) : isPicked ? (
                        <X className="h-4 w-4 text-destructive" aria-hidden="true" />
                      ) : (
                        <span className="block h-4 w-4 rounded-full border border-border" aria-hidden="true" />
                      )}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite" className="min-h-[1.5rem]">
              {answers[index] !== undefined ? (
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    answers[index] === step.answer ? "text-area-sage" : "text-muted-foreground"
                  )}
                >
                  {answers[index] === step.answer ? step.right : step.wrong}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {step.kind === "reflect" ? (
          <div>
            <p className="eyebrow">Private reflection</p>
            <h1 className="mt-2 font-display text-[22px] leading-snug sm:text-[26px]">
              {step.prompt}
            </h1>
            <Textarea
              value={reflection}
              onChange={(event) => setReflection(event.target.value)}
              onBlur={() => reflection.trim() && persist({})}
              placeholder={step.placeholder}
              className="mt-4 min-h-[110px] resize-y bg-card text-[15px] leading-relaxed"
              aria-label={step.prompt}
            />
            <p className="mt-2 text-[11px] text-muted-foreground">
              Only you can see this. You can also skip it.
            </p>
          </div>
        ) : null}

        {step.kind === "takeaway" ? (
          <div>
            <p className="eyebrow">One thing to remember</p>
            <p className="mt-3 font-display text-[26px] leading-snug sm:text-[30px]">
              {step.text}
            </p>
          </div>
        ) : null}
      </Surface>

      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          className="rounded-full text-muted-foreground"
          onClick={() => setIndex(Math.max(index - 1, 0))}
          disabled={index === 0}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden="true" />
          Back
        </Button>
        <Button type="button" onClick={advance} disabled={busy} className="rounded-full">
          {isLast ? "Finish lesson" : "Continue"}
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}