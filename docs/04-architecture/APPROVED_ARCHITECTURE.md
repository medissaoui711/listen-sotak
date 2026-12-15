# المعمارية التقنية الحالية
**الحالة:** Draft — ليست موافقة على توسع مستقبلي — 2026-12-16

## ملخص
تطبيق SPA يعمل في المتصفح. React 18 يقدم الواجهة، TypeScript يضبط الأنواع، Vite يبني الأصول، Tailwind CSS للتنسيق. لا يوجد خادم تطبيق أو قاعدة بيانات أو نظام مصادقة.

## مكونات النظام
- Presentation: مكونات React داخل src/App.tsx.
- Content catalogue: src/data/practice.ts.
- Recording lifecycle helpers: src/lib/recording.ts.
- Support validation/mailto: src/lib/support.ts.
- Styling: src/index.css وTailwind.
- Build: Vite + TypeScript.
- Tests: Node built-in tests وPlaywright Chromium.
- Delivery: GitHub Actions يبني ويفحص؛ النشر الفعلي غير مثبت.

## تدفق البيانات
الموضوعات/الإعدادات الثابتة → React state → عرض محلي.
الميكروفون → MediaStream → MediaRecorder → Blob/Object URL → تشغيل/تنزيل محلي.
نموذج الدعم → validation → mailto إلى تطبيق البريد. لا يوجد انتقال إلى API.

## حدود الثقة
المتصفح هو بيئة تنفيذ العميل. لا يوجد حد ثقة خادمي حالياً. لا تُرسل تسجيلات أو بيانات شخصية إلى طرف ثالث من تدفقات المنتج الموثقة.

## قرارات معمارية
| ADR | القرار | الحالة |
|---|---|---|
| ADR-001 | إبقاء الإصدار الحالي SPA دون Backend | baseline قائم |
| ADR-002 | إبقاء التسجيل محلياً | baseline قائم |
| ADR-003 | عدم إضافة قاعدة بيانات حتى اعتماد الحسابات/التقدم | Pending product decision |
| ADR-004 | عدم إضافة مزود دفع حتى اعتماد نموذج الأعمال والمناطق والعملات | Pending |
| ADR-005 | فصل CI validation عن production deployment | مطلوب قبل الإطلاق |

## تقنية الاستضافة
يوجد تعارض توثيقي: docs/DEPLOYMENT_CLOUDFLARE.md يذكر Workers Static Assets، بينما workflow الحالي يحتوي خطوة اسمها Cloudflare Pages deployment تطبع رسائل فقط. لا تعتبر أي منهما دليلاً على نشر قائم. اعتماد وجهة نهائية وتفعيل النشر قرار معلق.

## التوسع
لا تُصمم microservices أو queues أو caching backend قبل وجود متطلبات حمل وخدمات خادمية مثبتة.
