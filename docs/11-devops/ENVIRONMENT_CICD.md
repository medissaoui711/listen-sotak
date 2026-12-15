# مواصفات البيئة وCI/CD
**الحالة:** Draft — 2026-12-16

## البيئات
- Local: Node.js 20.19+ وnpm، تشغيل Vite.
- CI: GitHub Actions، Node 20، npm ci.
- Preview/Production: غير مثبتين حالياً؛ وجهة Cloudflare تحتاج حسم.

## سير CI الحالي
الملف .github/workflows/deploy.yml:
1. npm ci.
2. npm audit JSON.
3. npm test.
4. npm run build.
5. رفع dist وlockfile وتقرير audit كـ artifact.
6. security gate على moderate/high/critical.
7. خطوة اسمها Cloudflare Pages deployment لكنها حالياً تطبع echo فقط؛ ليست نشرًا.
8. Chromium E2E على ubuntu-24.04 بعد نجاح build.

## تحسينات لازمة
- تغيير اسم خطوة echo لتجنب الإيحاء بالنشر أو استبدالها بعملية نشر فعلية بعد قرار وتفويض.
- تفعيل E2E على pull_request إذا تقرر اعتماد PR flow.
- إضافة environment protection/approval عند النشر.
- الاحتفاظ بسجل artifact مناسب للإصدار.
- منع طباعة الأسرار؛ أقل صلاحيات ممكنة.
- إضافة health-check بعد النشر وrollback موثق.

## الأسرار
لا تُكتب القيم في الملفات. أسماء الأسرار المطلوبة فقط تعتمد بعد حسم مزود الاستضافة. runbook الحالي يذكر CLOUDFLARE_API_TOKEN وCLOUDFLARE_ACCOUNT_ID لكن لا يثبت أن workflow يستخدمهما.

## Rollback
يجب أن يعتمد على سجل الإصدارات لدى مزود الاستضافة بعد اختياره. لا توجد عملية rollback مجربة حالياً.
