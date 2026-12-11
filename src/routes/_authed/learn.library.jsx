import { createFileRoute } from "@tanstack/react-router";
import { Library } from "@/components/learn/Library";

export const Route = createFileRoute("/_authed/learn/library")({
  head: () => ({ meta: [{ title: "Lesson library · LifeOS" }] }),
  component: Library,
});