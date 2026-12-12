import { createFileRoute, redirect } from "@tanstack/react-router";
import { Academy } from "@/components/haven/HavenPages";
export const Route = createFileRoute("/_authed/academy")({
  beforeLoad: () => {if(import.meta.env.VITE_HAVEN_INDEPENDENT !== "true")throw redirect({to:"/"});},
  head: () => ({meta:[{title:"Academy · HAVEN"}]}),
  component:Academy,
});
