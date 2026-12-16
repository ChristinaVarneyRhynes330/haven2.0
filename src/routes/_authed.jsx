import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import {useAuth} from "@/lib/AuthContext";
import { AppShell } from "@/components/app/AppShell";

export const Route = createFileRoute("/_authed")({
  ssr: false,
  beforeLoad: requireSignedIn,
  errorComponent: AuthGateError,
  component: AuthedLayout,
});

function AuthedLayout() {
  const {user}=useAuth();
  return (
    <AppShell key={user?.id||"signed-out"}>
      <Outlet />
    </AppShell>
  );
}