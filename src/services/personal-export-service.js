import { base44 } from "@/api/base44Client";
import { sessionService } from "./session-service.js";
import { createBase44ExportReader, exportPersonalRecords } from "./personal-export.js";

export function exportCurrentUserRecords(owner) {
  return exportPersonalRecords({
    owner,
    readPage: createBase44ExportReader(base44),
    verifyOwner: async () => (await sessionService.resolve()).user?.id,
  });
}
