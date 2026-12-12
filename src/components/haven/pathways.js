// The starting point is a choice, not a diagnosis or a mandatory assessment.
export const CAPACITIES = [
  {id:"gentle",label:"Very little",detail:"2–5 minutes",energy:"very_low"},
  {id:"steady",label:"Some room",detail:"5–10 minutes",energy:"low"},
  {id:"explore",label:"Room to explore",detail:"10–20 minutes",energy:"moderate"},
];
export const PATHWAYS = [
  {id:"stability",title:"Find my footing",description:"Understand what needs attention first, without trying to fix everything.",department:"Personal Foundation",day:5,lesson:"read-todays-capacity",steps:[
    ["Name one immediate need",2],["Write one need and one source of support",5],["Identify three needs and one possible resource",10]]},
  {id:"money",title:"Make money less confusing",description:"Begin with what is available, even when the answer is zero.",department:"Financial Reconstruction",day:8,lesson:"one-bill-one-step",steps:[
    ["Write down the money available to me today",3],["List one essential expense and when it is due",7],["Make a simple list of available money and essential expenses",15]]},
  {id:"direction",title:"Discover a direction",description:"Explore what matters and what a different future might look like.",department:"Vision & Direction",day:1,lesson:"the-smallest-version",steps:[
    ["Write one thing I want to change",2],["Describe what a more stable week would look like",5],["Write a short vision and choose one achievable next step",15]]},
  {id:"capacity",title:"Make life easier to navigate",description:"Start with your energy, attention and the support you need.",department:"Executive Function",day:16,lesson:"low-energy-day",steps:[
    ["Name one thing that is taking my energy",2],["Choose one task and make a smaller version",5],["Design a minimum version of a routine that suits my capacity",12]]},
  {id:"income",title:"Explore a way to earn",description:"Identify skills and possibilities before spending money.",department:"Identity & Income",day:15,lesson:"park-the-idea",steps:[
    ["Name one skill I already have",3],["List three things I can do without buying anything",7],["Choose a skill and outline one free way to test demand",15]]},
];
export function getPathway(id,capacity) {
  const path=PATHWAYS.find(p=>p.id===id);
  const index=CAPACITIES.findIndex(c=>c.id===capacity);
  if(!path||index<0)return null;
  const [title,minutes]=path.steps[index];
  return {...path,action:{title,minutes,energy:CAPACITIES[index].energy},short:index===0};
}
export function buildPathwayTask(path) {
  if(!path?.action?.title||!CAPACITIES.some(c=>c.energy===path.action.energy))throw new Error("Choose a starting point and capacity first");
  return {title:path.action.title,description:"From HAVEN Headquarters • "+path.department+". Connected learning: Starting From Zero, day "+path.day+".",estimate_min:path.action.minutes,energy:path.action.energy,priority:"could",status:"open",source:"manual",tags:["haven-pathway",path.id]};
}
export const DEPARTMENTS = [
  {name:"Vision & Direction",number:"01",icon:"compass",description:"Clarify what matters and where to go.",pathway:"direction"},
  {name:"Personal Foundation",number:"02",icon:"sprout",description:"Understand needs, stability and support.",pathway:"stability"},
  {name:"Financial Reconstruction",number:"03",icon:"wallet",description:"Build financial understanding from any starting point.",pathway:"money"},
  {name:"Executive Function",number:"04",icon:"brain",description:"Build systems around your real capacity.",pathway:"capacity"},
  {name:"Identity & Income",number:"05",icon:"fingerprint",description:"Discover skills and possibilities for income.",pathway:"income"},
  {name:"Learning Academy",number:"06",icon:"book",description:"Develop understanding and apply it.",to:"/academy"},
  {name:"Execution Studio",number:"07",icon:"layers",description:"Turn intentions into manageable action.",to:"/execution"},
  {name:"Digital Life Vault",number:"08",icon:"vault",description:"Find your saved records and manage your data.",to:"/settings",note:"Data controls available · dedicated vault in development"},
];
