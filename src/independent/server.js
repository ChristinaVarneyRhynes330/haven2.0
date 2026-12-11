import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { assertPilotEnvironment } from "./pilot-guard.js";

export default createServerEntry({
  fetch(request, opts) {
    try {
      assertPilotEnvironment({hostname:new URL(request.url).hostname,confirmed:import.meta.env.VITE_HAVEN_DEV_PROJECT_CONFIRMED});
    } catch {
      return new Response("HAVEN independent pilot: local development configuration required.",{status:403,headers:{"Cache-Control":"no-store"}});
    }
    return handler.fetch(request,opts);
  }
});
