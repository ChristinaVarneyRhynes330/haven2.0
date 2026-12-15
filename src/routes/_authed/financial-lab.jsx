import { createFileRoute, redirect } from "@tanstack/react-router";
import { FinancialLab } from "@/components/haven/FinancialLab";
export const Route=createFileRoute("/_authed/financial-lab")({
  beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
  validateSearch:search=>({snapshot:typeof search.snapshot==="string"&&search.snapshot.length<=128?search.snapshot:undefined}),
  head:()=>({meta:[{title:"Financial Reconstruction Lab · HAVEN"}]}),
  component:LabRoute,
});
function LabRoute(){const {snapshot}=Route.useSearch();return <FinancialLab snapshotId={snapshot}/>;}
