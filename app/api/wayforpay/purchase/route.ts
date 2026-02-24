import { NextResponse } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { db } from "../../../../lib/db";
import { buildPurchaseSignature } from "../../../../lib/wayforpay";
import { createSession } from "../../../../lib/auth";
import { COURSE_KEY, COURSE_TITLE } from "../../../../lib/course";

const BodySchema = z.object({
  email: z.string().email(),
});

function baseUrl() {
  const u = process.env.NEXT_PUBLIC_BASE_URL;
  if (u) return u.replace(/\/$/, "");
  return "http://localhost:3000";
}

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = BodySchema.safeParse(json);
  if (!parsed.success) {
    return new NextResponse("Please enter a valid email.", { status: 400 });
  }

  const merchantAccount = process.env.WAYFORPAY_MERCHANT_ACCOUNT ?? "";
  const secretKey = process.env.WAYFORPAY_SECRET_KEY ?? "";
  const domain = process.env.WAYFORPAY_MERCHANT_DOMAIN ?? new URL(baseUrl()).host;

  if (!merchantAccount || !secretKey) {
    return new NextResponse("Server is not configured (missing WayForPay keys).", { status: 500 });
  }

  const amount = process.env.AMOUNT ?? "5.00";
  const currency = process.env.CURRENCY ?? "USD";

  const orderReference = "ord_" + nanoid(12);
  const orderDate = Math.floor(Date.now() / 1000);
  const productName = [COURSE_TITLE];
  const productCount = ["1"];
  const productPrice = [amount];

  const signature = buildPurchaseSignature({
    secretKey,
    merchantAccount,
    merchantDomainName: domain,
    orderReference,
    orderDate,
    amount,
    currency,
    productName,
    productCount,
    productPrice,
  });

  await db.order.create({
    data: {
      orderRef: orderReference,
      email: parsed.data.email.toLowerCase(),
      amount: Number(amount),
      currency,
      status: "CREATED",
    },
  });

  const returnUrl = `${baseUrl()}/success?orderReference=${encodeURIComponent(orderReference)}`;
  const serviceUrl = `${baseUrl()}/api/wayforpay/service`;

  // The simplest integration: POST form to https://secure.wayforpay.com/pay
  const fields: Record<string, string> = {
    merchantAccount,
    merchantDomainName: domain,
    orderReference,
    orderDate: String(orderDate),
    amount,
    currency,
    productName: productName[0],
    productCount: productCount[0],
    productPrice: productPrice[0],
    returnUrl,
    serviceUrl,
    signature,
  };

  const html = `<!doctype html>
<html>
  <head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Redirecting…</title></head>
  <body style="font-family:system-ui;background:#07090d;color:#e9eefc;display:flex;align-items:center;justify-content:center;height:100vh;margin:0">
    <div style="text-align:center;max-width:520px;padding:24px">
      <div style="font-size:18px;font-weight:600">Redirecting to secure payment…</div>
      <div style="opacity:.7;margin-top:10px">If you are not redirected, click the button below.</div>
      <form id="wfp" method="POST" action="https://secure.wayforpay.com/pay" style="margin-top:18px">
        ${Object.entries(fields)
          .map(([k,v]) => `<input type="hidden" name="${k}" value="${String(v).replace(/"/g,"&quot;")}"/>`)
          .join("")}
        <button type="submit" style="margin-top:10px;padding:12px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#fff;color:#000;font-weight:700;cursor:pointer">Continue</button>
      </form>
    </div>
    <script>document.getElementById("wfp").submit();</script>
  </body>
</html>`;

  return NextResponse.json({ html });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderReference = searchParams.get("orderReference");
  if (!orderReference) return NextResponse.json({ ok: false });

  const order = await db.order.findUnique({ where: { orderRef: orderReference } });
  if (!order) return NextResponse.json({ ok: false });

  if (order.status === "APPROVED") {
    // ensure user + enrollment + session
    const email = order.email.toLowerCase();
    const user = await db.user.upsert({
      where: { email },
      create: { email },
      update: {},
    });
    await db.enrollment.upsert({
      where: { userId_courseKey: { userId: user.id, courseKey: COURSE_KEY } },
      create: { userId: user.id, courseKey: COURSE_KEY },
      update: {},
    });
    await db.order.update({ where: { orderRef: orderReference }, data: { userId: user.id } });
    await createSession(user.id);
  }

  return NextResponse.json({ status: order.status });
}
