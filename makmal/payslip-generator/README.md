# Payslip Generator (EN) — prototype

Prototype for idea #5 (KiraSlip one-time pack + English Payslip Generator), PR 1 in the team plan.
Single static file, no build, no dependencies, no network calls.

- Copy: from Kreatif & Pemasaran (Aina, comment on #5).
- Country-neutral: no local statutory deduction names.
- Number format selector (4 layouts). Amounts are parsed strictly in cents, max 2 decimals; text that does not fit the chosen format is highlighted and blocks "Download PDF".
- Free preview carries a "FREE PREVIEW" watermark; "Remove watermark" button is disabled (pricing/payment provider = `perlu-ceo`).
- `noindex` is set on purpose while it lives in this repo; remove it when ported to the KiraSlip repo/domain.

Test: open `index.html` in a browser, edit amounts, check net pay updates, click "Download PDF" → Save as PDF.
