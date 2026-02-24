import { Container, Card, ButtonLink, SubtleLink } from "../_components";
import { COURSE_TITLE, COURSE_TAGLINE } from "../../lib/course";

export default function HomePage() {
  return (
    <Container>
      <div className="flex items-center justify-between">
        <div className="text-white/90 font-semibold">{COURSE_TITLE}</div>
        <div className="flex gap-4 text-sm">
          <SubtleLink href="/checkout">Buy</SubtleLink>
          <SubtleLink href="/app">My account</SubtleLink>
        </div>
      </div>

      <div className="mt-14 grid gap-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            {COURSE_TITLE}
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            {COURSE_TAGLINE} Short lessons. Clear tools. Real progress.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <ButtonLink href="/checkout">Get access — $5</ButtonLink>
            <div className="text-sm text-white/60">Text + video • Lifetime access</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="text-sm text-white/60">What you’ll learn</div>
            <div className="mt-2 text-xl font-semibold">Practical mechanisms</div>
            <p className="mt-3 text-white/70">
              No theory dumps. Only tools you can apply today.
            </p>
          </Card>
          <Card>
            <div className="text-sm text-white/60">Format</div>
            <div className="mt-2 text-xl font-semibold">Text + video</div>
            <p className="mt-3 text-white/70">
              Each lesson has a short video and a clear written summary.
            </p>
          </Card>
          <Card>
            <div className="text-sm text-white/60">Outcome</div>
            <div className="mt-2 text-xl font-semibold">Life upgrade</div>
            <p className="mt-3 text-white/70">
              Better thinking, emotional control, habits, confidence.
            </p>
          </Card>
        </div>

        <Card>
          <div className="text-2xl font-semibold">Modules</div>
          <ul className="mt-4 space-y-2 text-white/75">
            <li>Module 1 — Understanding Yourself</li>
            <li>Module 2 — Control Over Thinking</li>
            <li>Module 3 — Emotions & Stability</li>
            <li>Module 4 — Behavior & Habit Change</li>
            <li>Module 5 — Confidence & Personal Power</li>
            <li>Module 6 — Practical Life Upgrade</li>
          </ul>
          <div className="mt-6">
            <ButtonLink href="/checkout">Buy access — $5</ButtonLink>
          </div>
        </Card>

        <div className="text-center text-xs text-white/50">
          Payments by WayForPay. After payment you will be automatically logged in.
        </div>
      </div>
    </Container>
  );
}
