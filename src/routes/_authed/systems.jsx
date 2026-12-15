import {createFileRoute,redirect} from "@tanstack/react-router";
import {SystemsBuilder} from "@/components/haven/SystemsBuilder";
export const Route=createFileRoute("/_authed/systems")({
 beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
 validateSearch:s=>({system:typeof s.system==="string"&&s.system.length<=128?s.system:undefined}),
 head:()=>({meta:[{title:"Personal Systems Builder · HAVEN"}]}),
 component:SystemsRoute,
});
function SystemsRoute(){const {system}=Route.useSearch();return <SystemsBuilder systemId={system}/>;}
