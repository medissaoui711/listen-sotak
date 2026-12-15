# معايير القبول
**الحالة:** Draft — 2026-12-16

| AC ID | المعيار | التحقق |
|---|---|---|
| AC-001 | صفحة التطبيق عربية RTL | E2E html lang/dir |
| AC-002 | البحث والتصفية يعرضان نتائج وعدداً متسقين | Playwright discovery |
| AC-003 | الأرقام في واجهة العربية ASCII 0–9 | assertions حرفية + مراجعة نصوص |
| AC-004 | رفض إذن الميكروفون لا يبدأ المؤقت | E2E mock |
| AC-005 | المؤقت والتسجيل لا ينفصلان عند pause/resume/reset | unit + E2E + manual |
| AC-006 | مسح/خروج الجلسة يوقف كل المسارات ويبطل callbacks | unit + manual |
| AC-007 | الملف الصوتي محلي وقابل للتشغيل/التنزيل عند دعم المتصفح | manual HTTPS |
| AC-008 | FAQ/dialog قابلان للتنقل بلوحة المفاتيح وARIA | E2E + manual AT |
| AC-009 | لا overflow أفقي على عروض الاختبار | E2E |
| AC-010 | support validates and opens mailto; does not claim auto-send | unit/manual |
| AC-011 | TypeScript/build/unit/E2E/audit كلها ناجحة | GitHub Actions run |
| AC-012 | لا يعلن التطبيق الدفع/الحساب/التقدم السحابي كميزات متاحة | content review |
| AC-013 | لا يعلن النشر دون URL حي واختبار HTTP/refresh | deployment evidence |

## حالات غير مقبولة
- أي تسرب موارد للميكروفون أو استئناف مؤقت دون recorder صالح.
- أرقام هندية شرقية glyphs في العدادات الرقمية.
- أي endpoint أو تكامل غير موثق.
- أي سر أو credential في repository.
- إعلان نشر بناءً على خطوة echo.
