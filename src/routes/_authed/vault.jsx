import {createFileRoute,redirect} from "@tanstack/react-router";
import {DigitalVault} from "@/components/haven/DigitalVault";
import {CATEGORIES,validateSelection} from "@/components/haven/vault-records.js";
export const Route=createFileRoute("/_authed/vault")({
 beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
 validateSearch:s=>{const entity=CATEGORIES.includes(s.entity)?s.entity:"Note";return {entity,record:validateSelection(entity,s.record)?s.record:undefined};},
 head:()=>({meta:[{title:"Digital Life Vault · HAVEN"}]}),
 component:VaultRoute,
});
function VaultRoute(){const {entity,record}=Route.useSearch();return <DigitalVault entity={entity} recordId={record}/>;}
