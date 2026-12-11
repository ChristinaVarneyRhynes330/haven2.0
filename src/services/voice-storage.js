import { base44 } from "@/api/base44Client";
import { createBase44VoiceStorage } from "./voice-storage-contract.js";

export const voiceStorage = createBase44VoiceStorage(base44.integrations.Core);
