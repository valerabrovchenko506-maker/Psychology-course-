# Psychology Course Site (MVP)

Premium landing + checkout + WayForPay payment + auto-unlock course access.

## What you need
- Node.js 18+
- WayForPay merchant account (merchantAccount + secretKey)
- (Optional) Vercel account for deployment

## Quick start (local)
1) Copy env:
```bash
cp .env.example .env
```

2) Install deps:
```bash
npm install
```

3) Init DB:
```bash
npx prisma migrate dev --name init
```

4) Run:
```bash
npm run dev
```

Open http://localhost:3000

## Configure WayForPay
Set in `.env`:
- WAYFORPAY_MERCHANT_ACCOUNT
- WAYFORPAY_SECRET_KEY
- NEXT_PUBLIC_BASE_URL (your deployed domain)
- (optional) WAYFORPAY_MERCHANT_DOMAIN

In WayForPay merchant settings, set Service URL to:
`https://YOUR_DOMAIN/api/wayforpay/service`

Return URL in this MVP is:
`https://YOUR_DOMAIN/success?orderReference=...`

## Editing course content
Edit `lib/course.ts`:
- lessons array: title, module, videoUrl, content.

## Notes
- This MVP logs the user in automatically on APPROVED order (cookie session).
- If your WayForPay account requires UAH, set CURRENCY=UAH and adjust AMOUNT.
# Psychology-course-
