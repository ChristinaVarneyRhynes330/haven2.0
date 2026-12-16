import { useMemo } from "react";
import { entityService } from "@/services/entity-service";
import { useCollection } from "@/lib/data";
import { LESSONS, LESSON_COUNT } from "@/lib/lessons";

/** The learner's own progress through the studio. */
export function useLessons() {
  const { items, loading, error, reload } = useCollection("LessonProgress", {}, { limit: 200 });

  const byLesson = useMemo(() => {
    const map = new Map();
    items.forEach((record) => map.set(record.lesson_id, record));
    return map;
  }, [items]);

  const done = LESSONS.filter((lesson) => byLesson.get(lesson.id)?.status === "done").length;
  const next = LESSONS.filter(lesson=>byLesson.get(lesson.id)?.status==="in_progress").sort((a,b)=>String(byLesson.get(b.id)?.updated_date||"").localeCompare(String(byLesson.get(a.id)?.updated_date||"")))[0] || LESSONS.find((lesson) => byLesson.get(lesson.id)?.status !== "done") || null;

  const save = async (lessonId, patch) => {
    const existing = byLesson.get(lessonId);
    if (existing?.id) {
      await entityService.update("LessonProgress", existing.id, patch);
    } else {
      await entityService.create("LessonProgress", { lesson_id: lessonId, ...patch });
    }
    await reload();
  };

  return {
    recordFor: (lessonId) => byLesson.get(lessonId) || null,
    done,
    total: LESSON_COUNT,
    next,
    loading,
    error,
    reload,
    save,
  };
}