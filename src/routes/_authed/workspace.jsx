import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/HomeScreen";
export const Route=createFileRoute("/_authed/workspace")({head:()=>({meta:[{title:"Daily workspace"}]}),component:HomePage});
