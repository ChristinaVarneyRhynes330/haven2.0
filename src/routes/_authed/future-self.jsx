import {createFileRoute,redirect} from "@tanstack/react-router";
import {FutureSelf} from "@/components/haven/FutureSelf";
export const Route=createFileRoute("/_authed/future-self")({
 beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
 validateSearch:s=>({direction:typeof s.direction==="string"&&s.direction.length<=128?s.direction:undefined}),
 head:()=>({meta:[{title:"Future Self Studio · HAVEN"}]}),
 component:FutureRoute,
});
function FutureRoute(){const {direction}=Route.useSearch();return <FutureSelf directionId={direction}/>;}
