// A seven-calendar-day view plus a separately labeled current backlog.
export function localDay(value){
  if(typeof value==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(value)){
    const [y,m,d]=value.split("-").map(Number);
    const parsed=new Date(y,m-1,d);
    if(parsed.getFullYear()!==y||parsed.getMonth()!==m-1||parsed.getDate()!==d)return "";
    return value;
  }
  if(!value)return "";
  const date=value instanceof Date?value:new Date(value);
  if(!Number.isFinite(date.getTime()))return "";
  return [String(date.getFullYear()).padStart(4,"0"),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
}
export function buildWeeklyReview({done=[],open=[],checkins=[],lessons=[],now=new Date()}={}){
  const days=Array.from({length:7},(_,i)=>{
    const date=new Date(now);date.setDate(date.getDate()-6+i);
    const key=localDay(date);
    return {key,label:date.toLocaleDateString("en-US",{weekday:"short"}),done:0,mood:null,energy:null};
  });
  const byDay=new Map(days.map(d=>[d.key,d]));
  const completed=done.filter(t=>t.status==="done"&&byDay.has(localDay(t.completed_at)));
  for(const t of completed)byDay.get(localDay(t.completed_at)).done++;
  for(const day of days){
    const matches=checkins.filter(c=>localDay(c.day_key||c.created_date)===day.key);
    for(const field of ["mood","energy"]){
      const values=matches.map(c=>Number(c[field])).filter(n=>Number.isFinite(n)&&n>=1&&n<=5);
      day[field]=values.length?Math.round(values.reduce((sum,n)=>sum+n,0)/values.length*10)/10:null;
    }
  }
  const today=localDay(now);
  const current=open.filter(t=>t.status==="open");
  const stalled=current.filter(t=>{const due=localDay(t.due_date);return Boolean(due&&due<today)||Number(t.postponed_count)>0;});
  const stalledSet=new Set(stalled.map(t=>t.id));
  const cutoff=new Date(now);cutoff.setDate(cutoff.getDate()-21);
  const drop=current.filter(t=>!stalledSet.has(t.id)&&!t.due_date&&["could","future"].includes(t.priority)&&localDay(t.created_date)&&localDay(t.created_date)<localDay(cutoff));
  return {days,completed,stalled,drop,openCount:current.length,otherCount:current.length-stalled.length-drop.length,lessons:lessons.filter(l=>l.status==="done"&&byDay.has(localDay(l.completed_at))).length,missingCompletion:done.filter(t=>t.status==="done"&&!localDay(t.completed_at)).length};
}
