import { Link, useRouterState } from "@tanstack/react-router";
import { useTheme } from "next-themes";
import { Compass, BookOpen, Layers, Sparkles, Sun, Moon, Settings, Search, Menu } from "lucide-react";

const places=[{to:"/",label:"Headquarters",icon:Compass,exact:true},{to:"/academy",label:"Academy",icon:BookOpen},{to:"/execution",label:"Execution",icon:Layers}];
export function HavenShell({children}){
  const {resolvedTheme,setTheme}=useTheme();
  const dark=resolvedTheme==="dark";
  const pathname=useRouterState({select:s=>s.location.pathname});
  const studio=pathname==="/learn"||pathname.startsWith("/learn/");
  const immersive=["/onboarding","/morning","/evening","/focus"].some(p=>pathname===p||pathname.startsWith(p+"/"));
  // Existing full-screen learning and ritual interfaces retain their controls.
  if(studio||immersive)return <div className="haven-legacy-flow"><a className="sr-only-focusable" href="#main">Skip to content</a><main id="main" className={immersive?"mx-auto max-w-3xl px-4 py-6 sm:px-6":""}>{children}</main><Link className="haven-return" to={studio?"/academy":"/execution"}>Return to {studio?"Academy":"Execution"}</Link></div>;
  return <div className="haven-shell">
    <a className="sr-only-focusable fixed top-2 left-2 z-50 haven-button" href="#main">Skip to content</a>
    <header className="haven-header">
      <Link to="/" className="haven-brand" aria-label="HAVEN Headquarters"><span className="haven-brand-emblem" aria-hidden="true">✧</span><span><strong>H A V E N</strong><small>THE ART &amp; SCIENCE OF LIVING</small></span></Link>
      <nav aria-label="Main environments" className="haven-nav">{places.map(p=><Link key={p.to} to={p.to} activeOptions={{exact:!!p.exact}} activeProps={{"aria-current":"page",className:"haven-nav-link is-active"}} className="haven-nav-link"><p.icon size={19} strokeWidth={1.6} aria-hidden="true"/><span>{p.label}</span></Link>)}</nav>
      <div className="haven-header-tools">
        <Link className="haven-icon-button" to="/search" aria-label="Search your records" title="Search"><Search size={19}/></Link>
        <button className="haven-icon-button" onClick={()=>setTheme(dark?"light":"dark")} type="button" title={dark?"Antique Reverie light theme":"Enchanted Forest dark theme"} aria-label={dark?"Switch to Antique Reverie light theme":"Switch to Enchanted Forest dark theme"}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>
        <Link className="haven-icon-button" to="/settings" aria-label="Settings" title="Settings"><Settings size={19}/></Link>
        <Link className="haven-icon-button" to="/more" aria-label="All existing tools" title="All tools"><Menu size={20}/></Link>
      </div>
    </header>
    <main id="main" className="haven-main">{children}</main>
    <footer className="haven-footer"><span>HAVEN · Develop at your own pace.</span><Link to="/assistant"><Sparkles size={16}/> Genius workspace <small>AI offline in pilot</small></Link><Link to="/workspace">Original daily workspace</Link><Link to="/more">All tools</Link></footer>
  </div>;
}
