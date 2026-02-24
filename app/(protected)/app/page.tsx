import { Container, Card, ButtonLink, SubtleLink } from "../../_components";
import { getAuthedUser } from "../../../lib/auth";
import { COURSE_KEY, COURSE_TITLE } from "../../../lib/course";

export default async function AppHome() {
  const user = await getAuthedUser();

  return (
    <Container>
      <div className="flex items-center justify-between">
        <div className="text-white/90 font-semibold">{COURSE_TITLE}</div>
        <div className="flex gap-4 text-sm">
          <form action="/api/auth/logout" method="post">
            <button className="text-white/70 hover:text-white underline underline-offset-4">Logout</button>
          </form>
          <SubtleLink href="/">Landing</SubtleLink>
        </div>
      </div>

      <div className="mt-10 max-w-2xl">
        <h1 className="text-3xl font-semibold">My account</h1>
        <Card>
          <div className="text-white/70">Email</div>
          <div className="mt-1 font-semibold">{user?.email}</div>

          <div className="mt-6 text-white/70">
            Course access:{" "}
            <span className="font-semibold">
              {user?.enrollments?.some((e) => e.courseKey === COURSE_KEY) ? "Unlocked" : "Locked"}
            </span>
          </div>

          <div className="mt-6">
            {user?.enrollments?.some((e) => e.courseKey === COURSE_KEY) ? (
              <ButtonLink href="/app/course">Open course</ButtonLink>
            ) : (
              <ButtonLink href="/checkout">Buy access — $5</ButtonLink>
            )}
          </div>
        </Card>
      </div>
    </Container>
  );
}
