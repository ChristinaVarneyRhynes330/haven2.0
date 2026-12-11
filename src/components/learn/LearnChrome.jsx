import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const tabClass =
  "rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground";
const tabActive = "bg-secondary text-foreground";

/** The studio's own chrome, so learning feels like its own place. */
export function LearnChrome({ children }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const inLesson = pathname !== "/learn" && pathname !== "/learn/library";

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/learn" className="flex min-w-0 items-center gap-2">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="truncate font-display text-[17px] tracking-tight">
              Learning Studio
            </span>
          </Link>

          <nav aria-label="Learning studio" className="flex shrink-0 items-center gap-1">
            {!inLesson ? (
              <>
                <Link
                  to="/learn"
                  activeOptions={{ exact: true }}
                  className={tabClass}
                  activeProps={{ className: cn(tabClass, tabActive), "aria-current": "page" }}
                >
                  Studio
                </Link>
                <Link
                  to="/learn/library"
                  className={tabClass}
                  activeProps={{ className: cn(tabClass, tabActive), "aria-current": "page" }}
                >
                  Library
                </Link>
              </>
            ) : null}
            <Link
              to="/"
              className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Haven
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6">{children}</div>
    </div>
  );
}