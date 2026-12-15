import {createFileRoute,redirect} from "@tanstack/react-router";
import {DecisionStudio} from "@/components/haven/DecisionStudio";
export const Route=createFileRoute("/_authed/decisions")({
 beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
 validateSearch:s=>({decision:typeof s.decision==="string"&&s.decision.length<=128?s.decision:undefined}),
 head:()=>({meta:[{title:"Decision Studio · HAVEN"}]}),
 component:DecisionRoute,
});
function DecisionRoute(){const {decision}=Route.useSearch();return <DecisionStudio decisionId={decision}/>;}
