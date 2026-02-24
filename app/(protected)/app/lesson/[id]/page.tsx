import { notFound } from "next/navigation";
import { Container, Card, SubtleLink } from "../../../../_components";
import { requireUser } from "../../../../../lib/auth";
import { COURSE_KEY, lessons } from "../../../../../lib/course";

export default async function LessonPage({ params }: { params: { id: string } }) {
  const user = await requireUser();
  const has = user.enrollments.some((e) => e.courseKey === COURSE_KEY);
  if (!has) {
    return (
      <Container>
        <SubtleLink href="/app">← Back</SubtleLink>
        <div className="mt-10 text-white/80">Access locked. Please purchase first.</div>
      </Container>
    );
  }

  const lesson = lessons.find((l) => l.id === params.id);
  if (!lesson) return notFound();

  return (
    <Container>
      <div className="flex items-center justify-between">
        <SubtleLink href="/app/course">← Course</SubtleLink>
        <SubtleLink href="/app">Account</SubtleLink>
      </div>

      <div className="mt-10">
        <div className="text-sm text-white/60">{lesson.module}</div>
        <h1 className="mt-2 text-3xl font-semibold">{lesson.title}</h1>

        {lesson.videoUrl && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              className="w-full aspect-video"
              src={lesson.videoUrl}
              title="Lesson video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        <Card>
          <div className="whitespace-pre-wrap text-white/80 leading-relaxed">{lesson.content}</div>
        </Card>
      </div>
    </Container>
  );
}
