import { Container, Card, ButtonLink, SubtleLink } from "../../_components";

export default function FailedPage() {
  return (
    <Container>
      <div className="flex items-center justify-between">
        <SubtleLink href="/">Home</SubtleLink>
        <SubtleLink href="/checkout">Try again</SubtleLink>
      </div>

      <div className="mt-10 max-w-xl">
        <h1 className="text-3xl font-semibold">Payment failed</h1>
        <Card>
          <p className="text-white/70">
            Your payment wasn’t completed. You can try again.
          </p>
          <div className="mt-6">
            <ButtonLink href="/checkout">Back to checkout</ButtonLink>
          </div>
        </Card>
      </div>
    </Container>
  );
}
