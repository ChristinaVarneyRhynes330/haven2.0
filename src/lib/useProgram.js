import { useMemo } from "react";
import { entityService } from "@/services/entity-service";
import { useCollection } from "@/lib/data";
import {useAuth} from "@/lib/AuthContext";
import {withUserScope} from "@/services/entity-service";
import {withReadDeadline} from "@/lib/read-reliability.js";
import {saveLearningProgress} from "@/components/haven/learning-core.js";
import { PROGRAM, PROGRAM_DAYS } from "@/lib/program";

/** The user's own progress through the programme. */
export function useProgram() {
  const {user}=useAuth();
  const { items, loading, error, reload } = useCollection(
    "ProgramDay",
    { program_id: PROGRAM.id },
    { limit: 60 }
  );

  const byDay = useMemo(() => {
    const map = new Map();
    items.forEach((record) => map.set(Number(record.day_number), record));
    return map;
  }, [items]);

  const done = PROGRAM_DAYS.filter((day) => byDay.get(day.n)?.status === "done").length;
  const next = PROGRAM_DAYS.filter(day=>byDay.get(day.n)?.status==="in_progress").sort((a,b)=>String(byDay.get(b.n)?.updated_date||"").localeCompare(String(byDay.get(a.n)?.updated_date||"")))[0] || PROGRAM_DAYS.find((day) => byDay.get(day.n)?.status !== "done") || null;

  const setDay = async (dayNumber, patch) => {
    if(import.meta.env.VITE_HAVEN_INDEPENDENT==="true"){if(loading||error||!user?.id)throw Error("Progress unavailable.");const run=()=>withUserScope(user.id,s=>saveLearningProgress(s,"ProgramDay",{program_id:PROGRAM.id,day_number:Number(dayNumber)},patch,fn=>withReadDeadline(fn)));await (navigator.locks?.request?navigator.locks.request("haven-learning",{ifAvailable:true},held=>{if(!held)throw Error("Save in progress.");return run();}):run());await reload();return;}
    const existing = byDay.get(Number(dayNumber));
    if (existing?.id) {
      await entityService.update("ProgramDay", existing.id, patch);
    } else {
      await entityService.create("ProgramDay", {
        program_id: PROGRAM.id,
        day_number: Number(dayNumber),
        ...patch,
      });
    }
    await reload();
  };

  return {
    recordFor: (dayNumber) => byDay.get(Number(dayNumber)) || null,
    done,
    total: PROGRAM_DAYS.length,
    next,
    loading,
    error,
    reload,
    setDay,
  };
}