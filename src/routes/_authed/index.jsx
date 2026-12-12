import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/HomeScreen";
import { Headquarters } from "@/components/haven/HavenPages";

export const Route = createFileRoute("/_authed/")({
  head: () => ({ meta: [{ title: import.meta.env.VITE_HAVEN_INDEPENDENT === "true" ? "Headquarters · HAVEN" : "Home · LifeOS" }] }),
  component: import.meta.env.VITE_HAVEN_INDEPENDENT === "true" ? Headquarters : HomePage,
});