// Compatibility binding: the existing runtime remains Base44 until auth and
// the independent database are verified. Components use the HAVEN contract.
import { base44 } from "@/api/base44Client";
import { createEntityService } from "./entity-contract.js";

export const entityService = createEntityService(base44.entities);
