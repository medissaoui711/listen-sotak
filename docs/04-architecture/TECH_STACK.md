# المكدس التقني
**الحالة:** Baseline verified — 2026-12-16

| الطبقة | التقنية | الحالة |
|---|---|---|
| UI | React 18.3 | موجودة |
| Language | TypeScript 5 | موجود |
| Build/dev server | Vite 8 | موجود |
| Styling | Tailwind CSS 3.4 | موجود |
| Icons | Lucide React | موجود |
| Unit tests | Node.js test runner | موجود |
| Browser E2E | Playwright 1.56.1 في CI install | موجود في سير العمل |
| Hosting | Cloudflare (وجهة غير محسومة بين Pages/Workers) | غير مثبت |
| Backend | لا يوجد | خارج النطاق الحالي |
| Database | لا توجد | خارج النطاق الحالي |
| Auth | لا يوجد | خارج النطاق الحالي |
| Payments | لا يوجد | خارج النطاق الحالي |

## إصدارات التشغيل
- Node.js 20 في CI؛ README يطلب Node 20.19+.
- npm مع package-lock.json وnpm ci.

## سياسة الاعتماديات
- تثبيت التبعيات من lockfile.
- تجنب اعتماديات runtime جديدة دون حاجة موثقة.
- عدم إضافة SDK لمزود دفع أو Backend قبل القرار.
- تشغيل npm audit كجزء من بوابة CI.
