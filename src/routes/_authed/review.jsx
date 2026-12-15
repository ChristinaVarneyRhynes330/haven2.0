import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useMemo } from "react";
import { BarChart, Bar, LineChart, Line, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { useCollection } from "@/lib/data";
import { buildWeeklyReview } from "@/lib/haven-weekly-review.js";
export const Route=createFileRoute("/_authed/review")({
  beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
  head:()=>({meta:[{title:"Weekly review · HAVEN"}]}),
  component:WeeklyReview,
});
const tick={fill:"currentColor",fontSize:12};
function Frame({title,children,description}){return <section className="haven-review-panel haven-surface"><h2>{title}</h2><p>{description}</p>{children}</section>;}
function ItemList({items,empty}){return items.length?<ul className="haven-review-list">{items.slice(0,5).map(t=><li key={t.id}>{t.title}</li>)}</ul>:<p>{empty}</p>;}
function WeeklyReview(){
  const done=useCollection("Task",{status:"done"},{sort:"-updated_date",limit:200});
  const open=useCollection("Task",{status:"open"},{sort:"-created_date",limit:200});
  const checkins=useCollection("Checkin",{},{sort:"-created_date",limit:100});
  const lessons=useCollection("LessonProgress",{status:"done"},{sort:"-updated_date",limit:100});
  const sources=[done,open,checkins,lessons];
  const model=useMemo(()=>buildWeeklyReview({done:done.items,open:open.items,checkins:checkins.items,lessons:lessons.items}),[done.items,open.items,checkins.items,lessons.items]);
  const busy=sources.some(s=>s.loading),failed=sources.some(s=>s.error);
  const backlog=[{label:"Stalled",count:model.stalled.length},{label:"Consider dropping",count:model.drop.length},{label:"Other open",count:model.otherCount}];
  const hasMood=model.days.some(d=>d.mood!==null||d.energy!==null);
  return <div className="haven-pages">
    <header className="haven-page-heading"><p className="haven-kicker">Weekly review · last seven calendar days</p><h1>The week, honestly.</h1><p>See what moved, what needs attention and what you might release. No score. Nothing is changed by this review.</p></header>
    {busy?<p role="status">Reading your saved records…</p>:failed?<p role="alert">Some records could not be loaded, so the review is not shown. <button className="haven-inline" onClick={()=>sources.forEach(s=>s.reload())}>Try again</button></p>:<>
      <div className="haven-review-totals"><div><span>{model.completed.length}</span> tasks completed</div><div><span>{model.lessons}</span> lessons completed</div><div><span>{model.openCount}</span> open actions (current)</div></div>
      <div className="haven-review-charts">
        <Frame title="What moved" description="Tasks with a recorded completion date in the last seven days.">
          <div className="haven-review-chart" aria-hidden="true"><ResponsiveContainer width="100%" height="100%"><BarChart data={model.days}><CartesianGrid vertical={false} strokeDasharray="3 5" opacity={.24}/><XAxis dataKey="label" tick={tick}/><YAxis allowDecimals={false} tick={tick}/><Tooltip/><Bar dataKey="done" name="Completed" fill="#587c74" radius={[5,5,0,0]} isAnimationActive={false}/></BarChart></ResponsiveContainer></div>
          <div className="haven-review-values">{model.days.map(d=><span key={d.key}>{d.label}: <strong>{d.done}</strong></span>)}</div>
          {model.missingCompletion>0&&<p>{model.missingCompletion} completed records lack a valid completion date and are not included.</p>}
        </Frame>
        <Frame title="How the days felt" description="Only your recorded mood and energy ratings; missing days remain blank.">
          {hasMood?<><div className="haven-review-chart" aria-hidden="true"><ResponsiveContainer width="100%" height="100%"><LineChart data={model.days}><CartesianGrid vertical={false} opacity={.24}/><XAxis dataKey="label" tick={tick}/><YAxis domain={[1,5]} ticks={[1,3,5]} tick={tick}/><Tooltip/><Line dataKey="energy" stroke="#4caca3" strokeWidth={3} dot isAnimationActive={false}/><Line dataKey="mood" stroke="#bd789a" strokeWidth={3} strokeDasharray="4 3" dot isAnimationActive={false}/></LineChart></ResponsiveContainer></div><div className="haven-review-values">{model.days.map(d=><span key={d.key}>{d.label}: mood {d.mood??"—"}, energy {d.energy??"—"}</span>)}</div></>:<p>No ratings recorded in this period.</p>}
        </Frame>
        <Frame title="What could change" description="Current open actions, not a weekly performance score.">
          <div className="haven-review-chart" aria-hidden="true"><ResponsiveContainer width="100%" height="100%"><BarChart data={backlog}><XAxis dataKey="label" tick={{...tick,fontSize:10}} interval={0}/><YAxis allowDecimals={false} tick={tick}/><Tooltip/><Bar dataKey="count" fill="#ad9265" radius={[5,5,0,0]} isAnimationActive={false}/></BarChart></ResponsiveContainer></div>
          <div className="haven-review-values">{backlog.map(d=><span key={d.label}>{d.label}: <strong>{d.count}</strong></span>)}</div>
        </Frame>
      </div>
      <div className="haven-review-charts">
        <Frame title="What moved" description="A few completed actions worth acknowledging."><ItemList items={model.completed} empty="No dated completions this week. That is information, not a judgment."/></Frame>
        <Frame title="What stalled" description="Open actions with a past due date or a recorded postponement."><ItemList items={model.stalled} empty="No matching open actions in the loaded records."/></Frame>
        <Frame title="Consider letting go" description="Optional, undated actions created more than 21 calendar days ago, excluding stalled actions. Review them yourself."><ItemList items={model.drop} empty="No matching candidates in the loaded records."/><Link className="haven-inline" to="/tasks">Review your actions</Link></Frame>
      </div>
      <p className="haven-note">Based on up to 200 most recently updated completed tasks, 200 oldest open tasks, 100 recent check-ins and 100 recent completed lessons. Counts may be incomplete if a record limit is reached. Uses this device's calendar dates. No AI is called.</p>
      <Link className="haven-button haven-secondary" to="/brain-dump">Reflect on what you want to change</Link>
    </>}
  </div>;
}
