import { NextResponse } from "next/server";
import { db } from "../../../../lib/db";
import { buildMerchantResponseSignature, hmacMd5Verify } from "../../../../lib/wayforpay";

/**
 * WayForPay sends a JSON POST to serviceUrl with fields like:
 * orderReference, status (Approved/Declined), time, signature, etc.
 * We verify signature per docs: HMAC_MD5("orderReference;status;time", SecretKey).
 */
export async function POST(req: Request) {
  const secretKey = process.env.WAYFORPAY_SECRET_KEY ?? "";
  const merchantAccount = process.env.WAYFORPAY_MERCHANT_ACCOUNT ?? "";

  const payload = await req.json().catch(() => null);
  if (!payload) return new NextResponse("bad json", { status: 400 });

  const orderReference = String(payload.orderReference ?? "");
  const status = String(payload.status ?? "");
  const time = Number(payload.time ?? 0);
  const signature = String(payload.signature ?? "");

  if (!secretKey || !merchantAccount) {
    return new NextResponse("server not configured", { status: 500 });
  }
  if (!orderReference || !status || !time || !signature) {
    return new NextResponse("missing fields", { status: 400 });
  }

  const line = [orderReference, status, String(time)].join(";");
  const ok = hmacMd5Verify(secretKey, line, signature);
  if (!ok) return new NextResponse("bad signature", { status: 400 });

  // Map statuses: Approved -> APPROVED, Declined -> DECLINED, else keep
  const normalized = status.toLowerCase();
  const newStatus =
    normalized.includes("approved") ? "APPROVED" :
    normalized.includes("declined") || normalized.includes("refused") ? "DECLINED" :
    "CREATED";

  await db.order.updateMany({
    where: { orderRef: orderReference },
    data: {
      status: newStatus,
      transactionId: payload.transactionId ? String(payload.transactionId) : undefined,
    },
  });

  // WayForPay expects merchant response: { orderReference, status: "accept", time, signature }
  const respTime = Math.floor(Date.now() / 1000);
  const respStatus = "accept";
  const respSig = buildMerchantResponseSignature({
    secretKey,
    orderReference,
    status: respStatus,
    time: respTime,
  });

  return NextResponse.json({
    orderReference,
    status: respStatus,
    time: respTime,
    signature: respSig,
  });
}
