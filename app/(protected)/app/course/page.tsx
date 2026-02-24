import Link from "next/link";
import { Container, Card, SubtleLink } from "../../../_components";
import { requireUser } from "../../../../lib/auth";
import { COURSE_KEY, lessons } from "../../../../lib/course";

export default async function CoursePage() {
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

  return (
    <Container>
      <div className="flex items-center justify-between">
        <SubtleLink href="/app">← Account</SubtleLink>
        <SubtleLink href="/">Landing</SubtleLink>
      </div>

      <div className="mt-10">
        <h1 className="text-3xl font-semibold">Course</h1>
        <div className="mt-6 grid gap-4">
          {lessons.map((l) => (
            <Card key={l.id}>
              <div className="text-xs text-white/60">{l.module}</div>
              <div className="mt-1 text-xl font-semibold">{l.title}</div>
              <div className="mt-4">
                <Link className="underline underline-offset-4 text-white/80 hover:text-white" href={`/app/lesson/${l.id}`}>
                  Open lesson →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
