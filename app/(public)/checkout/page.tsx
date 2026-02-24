"use client";

import { useState } from "react";
import { Container, Card, Button, SubtleLink } from "../../_components";

export default function CheckoutPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startPayment(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/wayforpay/purchase", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      const txt = await res.text();
      setError(txt || "Payment init failed");
      setLoading(false);
      return;
    }
    const { html } = await res.json();
    // Inject auto-submitting form
    const w = window.open("", "_self");
    if (!w) return;
    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  return (
    <Container>
      <div className="flex items-center justify-between">
        <SubtleLink href="/">← Back</SubtleLink>
        <SubtleLink href="/app">My account</SubtleLink>
      </div>

      <div className="mt-10 max-w-xl">
        <h1 className="text-3xl font-semibold">Checkout</h1>
        <p className="mt-3 text-white/70">
          Enter your email — we’ll link your payment to this email and unlock the course.
        </p>

        <Card>
          <form onSubmit={startPayment} className="space-y-4">
            <div>
              <label className="text-sm text-white/70">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                className="mt-2 w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                placeholder="you@email.com"
              />
            </div>
            {error && <div className="text-sm text-red-300">{error}</div>}
            <Button disabled={loading}>{loading ? "Redirecting…" : "Pay $5"}</Button>
          </form>
        </Card>

        <div className="mt-6 text-xs text-white/50">
          If your WayForPay account requires UAH, set CURRENCY=UAH and AMOUNT_UAH in env.
        </div>
      </div>
    </Container>
  );
}
