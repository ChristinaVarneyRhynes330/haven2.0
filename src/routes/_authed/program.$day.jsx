import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProgramDayPage } from "@/components/program/ProgramDay";
import { dayByNumber } from "@/lib/program";

export const Route = createFileRoute("/_authed/program/$day")({
  head: ({ params }) => {
    const day = dayByNumber(params.day);
    return { meta: [{ title: `${day ? day.title : "Programme"} · LifeOS` }] };
  },
  component: DayRoute,
});

function DayRoute() {
  const { day } = Route.useParams();
  const entry = dayByNumber(day);
  if (!entry) throw notFound();
  return <ProgramDayPage key={entry.n} day={entry} />;
}