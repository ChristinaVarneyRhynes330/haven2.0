import { createFileRoute, redirect } from "@tanstack/react-router";
import { Execution } from "@/components/haven/HavenPages";
export const Route = createFileRoute("/_authed/execution")({
  beforeLoad: () => {if(import.meta.env.VITE_HAVEN_INDEPENDENT !== "true")throw redirect({to:"/"});},
  head: () => ({meta:[{title:"Execution Studio · HAVEN"}]}),
  component:Execution,
});
