# خريطة الاعتماديات
**الحالة:** Draft — 2026-12-16

```mermaid
flowchart TD
  A[00 Baseline] --> B[01 Requirements]
  B --> C[02 Journeys]
  C --> D[03 UX/UI]
  B --> E[04 Architecture]
  E --> F[05 Data baseline]
  E --> G[06 API inventory]
  D --> H[07 Module specs]
  F --> H
  G --> H
  H --> I[08 Security]
  I --> J[09 Build backlog]
  J --> K[10 QA]
  E --> L[11 DevOps]
  K --> M[12 Production readiness]
  L --> M
  M --> N[13 Handoff]
  X[Backend decision] -. gates .-> Y[Accounts / DB / API]
  Z[Payments decision] -. gates .-> P[Subscriptions / Billing]
  Q[Hosting decision + secrets] -. gates .-> R[Actual deployment]
```

## المسارات المتوازية
- UX review، security baseline، توثيق test plan يمكن تنفيذها بالتوازي بعد baseline.
- مهام Backend لا تبدأ قبل قرارات الحسابات والبيانات.
- مهام الدفع لا تبدأ قبل قرار تجاري وقانوني ومزود موثق.
- Production deploy لا يبدأ قبل اعتماد الاستضافة والأسرار والنطاق والتفويض.
