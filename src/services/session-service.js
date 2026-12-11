import { base44 } from "@/api/base44Client";
import { createBase44SessionService } from "./session-contract.js";

export const sessionService = createBase44SessionService(base44.auth);
