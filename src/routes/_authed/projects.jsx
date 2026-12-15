import {createFileRoute,redirect} from "@tanstack/react-router";
import {ProjectWorkspace} from "@/components/haven/ProjectWorkspace";
export const Route=createFileRoute("/_authed/projects")({
 beforeLoad:()=>{if(import.meta.env.VITE_HAVEN_INDEPENDENT!=="true")throw redirect({to:"/"});},
 validateSearch:s=>({project:typeof s.project==="string"&&s.project.length<=128?s.project:undefined}),
 head:()=>({meta:[{title:"Project workspaces · HAVEN"}]}),
 component:ProjectsRoute,
});
function ProjectsRoute(){const {project}=Route.useSearch();return <ProjectWorkspace projectId={project}/>;}
