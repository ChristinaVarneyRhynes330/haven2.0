import { createFileRoute } from "@tanstack/react-router";
import { StudioHome } from "@/components/learn/StudioHome";

export const Route = createFileRoute("/_authed/learn/")({
  head: () => ({ meta: [{ title: "Learning Studio · LifeOS" }] }),
  component: StudioHome,
});