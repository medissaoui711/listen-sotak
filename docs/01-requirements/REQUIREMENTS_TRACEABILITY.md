# مصفوفة تتبع المتطلبات
**الحالة:** Draft — 2026-12-16

| Requirement | Specification / Module | Test | Acceptance |
|---|---|---|---|
| BUS-001 | FR-001, FR-006 / App | E2E RTL + practice flow | بدء تجربة دون حساب |
| BUS-002 | FR-002, FR-003, FR-004 / practice data + App | topic discovery E2E | تصفية/بحث/اختيار صحيح |
| BUS-003 | FR-005 / framework UI | مراجعة محتوى + E2E عند الحاجة | الأطر الأربعة معروضة |
| BUS-004 | FR-007, NFR-003 / recording.ts + App | recording unit tests + manual HTTPS | لا upload وتنظيف الموارد |
| FR-001 | App + index.html | RTL E2E | lang=ar وdir=rtl |
| FR-002/003 | practice.ts + App | topic discovery E2E | نتائج وعدد دقيقان |
| FR-006/007/008 | App + recording.ts | recording unit + microphone denial E2E + manual | timer/recorder متزامنان |
| FR-009 | App | manual UX | التقييم ذاتي وغير آلي |
| FR-010 | FAQ component | FAQ E2E | aria-expanded صحيح |
| FR-011 | support.ts + App | support unit tests | mailto آمن ومشفر |
| FR-012/NFR-008 | App | exact ASCII assertions | النصوص الرقمية ASCII |
| NFR-001 | CSS + layout | viewport E2E | لا overflow أفقي |
| NFR-002 | CSS + dialog/FAQ | keyboard E2E + manual AT | focus/ARIA يعملان |
| NFR-007 | package-lock + workflow | npm audit CI | لا moderate+ vulnerabilities |

## فجوات تتبع
- اختبارات اختبار حقيقي للأجهزة والميكروفون لم تُنفذ بعد.
- فحص قارئات الشاشة لم يُنفذ بعد.
- نشر Cloudflare غير مثبت.
- متطلبات الاشتراك والحسابات غير معتمدة؛ لذلك لا توجد اختبارات أو API لها.
