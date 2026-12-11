import { createFileRoute, Outlet } from "@tanstack/react-router";
import { LearnChrome } from "@/components/learn/LearnChrome";

export const Route = createFileRoute("/_authed/learn")({
  component: LearnLayout,
});

function LearnLayout() {
  return (
    <LearnChrome>
      <Outlet />
    </LearnChrome>
  );
}