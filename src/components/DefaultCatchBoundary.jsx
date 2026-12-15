import { ErrorComponent, Link, rootRouteId, useMatch, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function DefaultCatchBoundary({ error }) {
  if(import.meta.env.VITE_HAVEN_INDEPENDENT === "true")return <HavenRecovery/>;
  return <LegacyCatchBoundary error={error}/>;
}

function HavenRecovery(){
  return <div className="mx-auto max-w-lg px-6 py-20" role="alert"><p className="eyebrow">HAVEN · Connection or display issue</p><h1 className="mt-3 font-display text-3xl">This page could not open.</h1><p className="mt-3 text-sm text-muted-foreground">Your saved records have not been intentionally changed by this recovery screen. Try reopening the page. If it keeps happening, check your browser console for the error.</p><div className="mt-6 flex flex-wrap gap-3"><Button onClick={()=>window.location.reload()}>Reload this page</Button><Button variant="outline" asChild><a href="/">Headquarters</a></Button></div></div>;
}

function LegacyCatchBoundary({ error }) {
  const router = useRouter();
  const isRoot = useMatch({ strict: false, select: (state) => state.id === rootRouteId });


  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 py-24">
      <ErrorComponent error={error} />
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => router.invalidate()}>
          Try again
        </Button>
        <Button asChild>{isRoot ? <Link to="/">Home</Link> : <Link to="/" onClick={(e) => { e.preventDefault(); window.history.back(); }}>Go back</Link>}</Button>
      </div>
    </div>
  );
}

export function HavenPending(){return <div className="mx-auto max-w-lg px-6 py-16" role="status"><p className="eyebrow">HAVEN</p><h1 className="mt-3 font-display text-3xl">Opening your workspace…</h1><p className="mt-3 text-sm text-muted-foreground">Checking your session and preparing this page.</p></div>;}
