import { base44 } from "@/api/base44Client";
import { createBase44AccountService } from "./account-contract.js";

export const accountService = createBase44AccountService(base44.auth);
