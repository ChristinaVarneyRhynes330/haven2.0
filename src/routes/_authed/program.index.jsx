import { createFileRoute } from "@tanstack/react-router";
import { ProgramOverview } from "@/components/program/ProgramOverview";

export const Route = createFileRoute("/_authed/program/")({
  head: () => ({ meta: [{ title: "Starting From Zero · LifeOS" }] }),
  component: ProgramOverview,
});