import { createFileRoute, notFound } from "@tanstack/react-router";
import { IndependentLesson } from "@/components/haven/IndependentLesson";
import { LessonPlayer } from "@/components/learn/LessonPlayer";
import { lessonById } from "@/lib/lessons";

export const Route = createFileRoute("/_authed/learn/$lessonId")({
  head: ({ params }) => {
    const lesson = lessonById(params.lessonId);
    return { meta: [{ title: `${lesson ? lesson.title : "Lesson"} · Learning Studio` }] };
  },
  component: LessonRoute,
});

function LessonRoute() {
  const { lessonId } = Route.useParams();
  const lesson = lessonById(lessonId);
  if (!lesson) throw notFound();
  return import.meta.env.VITE_HAVEN_INDEPENDENT==="true"?<IndependentLesson key={lesson.id} lesson={lesson}/>:<LessonPlayer key={lesson.id} lesson={lesson} />;
}