# Remit Transfer website starter

Responsive Next.js prototype for Remit Transfer, designed around an original remittance UX with a left-side homepage message and right-side transfer estimate panel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a private GitHub repository.
2. Import the repository in Vercel.
3. Keep the framework preset as Next.js and deploy.

## Prototype boundaries

- Exchange rates are illustrative demo values, not live quotes.
- Wallet balance and transaction history are demonstration states only.
- Deposit and transfer actions do not move money.
- Mobile OTP, email verification, Emirates ID verification, beneficiary persistence, staff workflows, admin controls, and payment/payout integrations are not connected.
- Do not connect production money movement until the licensed operating model, approved providers, compliance controls, security review, reconciliation, and required regulatory approvals are confirmed.

## Next engineering phase

Add authenticated customer/support/admin roles, a secure database, audit logging, double-entry ledger, idempotent deposit approval, beneficiary validation, and authorized payment/payout provider integrations. Keep customer wallet liabilities separate from company operating funds and internal pool accounting.
