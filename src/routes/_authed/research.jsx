import {createFileRoute,redirect} from "@tanstack/react-router";
import {ResearchWorkspace} from "@/components/haven/ResearchWorkspace";
export const Route=createFileRoute("/_authed/research")({
 beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
 validateSearch:s=>({record:typeof s.record==="string"&&s.record.length<=128?s.record:undefined,project:typeof s.project==="string"&&s.project.length<=128?s.project:undefined}),
 head:()=>({meta:[{title:"Research & Knowledge · HAVEN"}]}),
 component:ResearchRoute,
});
function ResearchRoute(){const {record,project}=Route.useSearch();return <ResearchWorkspace recordId={record} projectId={project}/>;}
