import { useRouterState } from "@tanstack/react-router";
import { MobileNav, SidebarNav } from "./Navigation";
import { ShellHeader } from "./ShellHeader";
import { HavenShell } from "@/components/haven/HavenShell";

/** Flows that take over the screen and hide the app chrome. */
const IMMERSIVE = ["/onboarding", "/morning", "/evening", "/focus"];
/** The Learning Studio is its own place: same system, its own chrome. */
const STUDIO = ["/learn"];

export function AppShell({ children }) {
  if (import.meta.env.VITE_HAVEN_INDEPENDENT === "true") return <HavenShell>{children}</HavenShell>;
  return <LegacyAppShell>{children}</LegacyAppShell>;
}

function LegacyAppShell({ children }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const immersive = IMMERSIVE.some((p) => pathname.startsWith(p));
  const studio = STUDIO.some((p) => pathname.startsWith(p));
  const bare = immersive || studio;

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-3 z-50 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground"
      >
        Skip to content
      </a>
      {!bare && <SidebarNav />}
      <div className={bare ? "" : "lg:pl-[17rem]"}>
        {!bare && <ShellHeader />}
        <main
          id="main"
          className={
            studio
              ? ""
              : immersive
                ? "mx-auto w-full max-w-3xl px-4 py-6 sm:px-6"
                : "mx-auto w-full max-w-6xl px-4 pb-32 pt-6 sm:px-6 lg:pb-16"
          }
        >
          {children}
        </main>
      </div>
      {!bare && <MobileNav />}
    </div>
  );
}