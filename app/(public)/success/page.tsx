"use client";

import { useEffect, useState } from "react";
import { Container, Card, ButtonLink, SubtleLink } from "../../_components";

export default function SuccessPage() {
  const [status, setStatus] = useState("Checking payment…");
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    const orderRef = url.searchParams.get("orderReference");
    if (!orderRef) {
      setStatus("Missing order reference. If you paid, open /app and log in using the same browser.");
      return;
    }
    let tries = 0;
    const t = setInterval(async () => {
      tries++;
      const res = await fetch("/api/wayforpay/purchase?orderReference=" + encodeURIComponent(orderRef));
      const data = await res.json().catch(() => null);
      if (data?.status === "APPROVED") {
        setOk(true);
        setStatus("Payment approved. Access unlocked.");
        clearInterval(t);
      } else if (tries > 15) {
        setStatus("Still processing. If it takes too long, contact support and share your email.");
        clearInterval(t);
      } else {
        setStatus("Processing…");
      }
    }, 1500);
    return () => clearInterval(t);
  }, []);

  return (
    <Container>
      <div className="flex items-center justify-between">
        <SubtleLink href="/">Home</SubtleLink>
        <SubtleLink href="/app">My account</SubtleLink>
      </div>

      <div className="mt-10 max-w-xl">
        <h1 className="text-3xl font-semibold">Payment status</h1>
        <Card>
          <div className="text-white/80">{status}</div>
          {ok && (
            <div className="mt-6">
              <ButtonLink href="/app">Go to the course</ButtonLink>
            </div>
          )}
        </Card>
      </div>
    </Container>
  );
}
