import crypto from "crypto";

function hmacMd5Hex(secretKey: string, data: string) {
  return crypto.createHmac("md5", secretKey).update(data, "utf8").digest("hex");
}

/**
 * Purchase signature line (WayForPay Purchase):
 * merchantAccount;merchantDomainName;orderReference;orderDate;amount;currency;productName...;productCount...;productPrice...
 * Docs: Purchase request requires HMAC_MD5 signature with merchant SecretKey.
 */
export function buildPurchaseSignature(args: {
  secretKey: string;
  merchantAccount: string;
  merchantDomainName: string;
  orderReference: string;
  orderDate: number;
  amount: string;
  currency: string;
  productName: string[];
  productCount: string[];
  productPrice: string[];
}) {
  const {
    secretKey, merchantAccount, merchantDomainName, orderReference, orderDate,
    amount, currency, productName, productCount, productPrice
  } = args;

  const line = [
    merchantAccount,
    merchantDomainName,
    orderReference,
    String(orderDate),
    amount,
    currency,
    ...productName,
    ...productCount,
    ...productPrice
  ].join(";");

  return hmacMd5Hex(secretKey, line);
}

/**
 * Service URL callback signature (merchant response):
 * orderReference;status;time
 * Docs: signature is HMAC_MD5 of "orderReference;status;time" with SecretKey.
 */
export function buildMerchantResponseSignature(args: {
  secretKey: string;
  orderReference: string;
  status: string;
  time: number;
}) {
  const line = [args.orderReference, args.status, String(args.time)].join(";");
  return hmacMd5Hex(args.secretKey, line);
}

/**
 * Callback (invoice/charge) signature line from WayForPay to merchant:
 * merchantAccount;orderReference;amount;currency;authCode;cardPan;transactionStatus;reasonCode
 * Used for host2host flows. For Purchase serviceUrl payloads, WayForPay commonly sends "orderReference", "status", "time", "signature".
 * We'll verify using the merchant response signature format when available.
 */
export function hmacMd5Verify(secretKey: string, line: string, signature: string) {
  const calc = hmacMd5Hex(secretKey, line);
  return calc.toLowerCase() === String(signature).toLowerCase();
}
