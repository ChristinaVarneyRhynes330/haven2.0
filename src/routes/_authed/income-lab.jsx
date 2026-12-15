import {createFileRoute,redirect} from "@tanstack/react-router";
import {IncomeLab} from "@/components/haven/IncomeLab";
export const Route=createFileRoute("/_authed/income-lab")({
 beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
 validateSearch:s=>({experiment:typeof s.experiment==="string"&&s.experiment.length<=128?s.experiment:undefined}),
 head:()=>({meta:[{title:"Identity and Income Lab · HAVEN"}]}),
 component:LabRoute,
});
function LabRoute(){const {experiment}=Route.useSearch();return <IncomeLab experimentId={experiment}/>;}
