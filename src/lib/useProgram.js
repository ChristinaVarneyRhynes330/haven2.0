import { useMemo } from "react";
import { entityService } from "@/services/entity-service";
import { useCollection } from "@/lib/data";
import { PROGRAM, PROGRAM_DAYS } from "@/lib/program";

/** The user's own progress through the programme. */
export function useProgram() {
  const { items, loading, reload } = useCollection(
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
  const next = PROGRAM_DAYS.find((day) => byDay.get(day.n)?.status !== "done") || null;

  const setDay = async (dayNumber, patch) => {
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
    reload,
    setDay,
  };
}