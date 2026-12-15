# قائمة مهام البناء
**الحالة:** Draft — 2026-12-16

| Task ID | الأولوية | المهمة | الملفات/المناطق | الاعتماديات | معيار القبول |
|---|---|---|---|---|---|
| BLD-001 | P0 | مراجعة FAQ وإزالة أي وعد بميزة غير موجودة | src/data/practice.ts / FAQ UI | قرار صياغة مالك المنتج عند تغير المعنى | لا ادعاء إلغاء/ملف تقدم قبل وجودها |
| BLD-002 | P0 | توحيد حقيقة النشر في docs وworkflow | README, docs/ENGINEERING_STATUS.md, docs/DEPLOYMENT_CLOUDFLARE.md, workflow | قرار الاستضافة | وصف CI لا يدعي deploy إذا لم ينفذه |
| BLD-003 | P0 | إنهاء مراجعة PRs #1 و#2 | PRs / main | مراجعة diff وCI | توثيق ما تم دمجه وما بقي مفتوحاً |
| BLD-004 | P1 | اختبار تسجيل حقيقي عبر HTTPS على متصفحات مدعومة | App/recording | بيئة HTTPS وأجهزة | سجل نتائج موثق؛ deny/grant/pause/resume/clear/unmount |
| BLD-005 | P1 | اختبار لوحة المفاتيح وقارئ الشاشة | App/CSS/dialog/FAQ | أجهزة/AT | لا عيوب حرجة؛ توثيق المتصفحات |
| BLD-006 | P1 | مراجعة responsive بصرياً | App/CSS | screenshots أو أجهزة | لا overflow ولا قص للمحتوى |
| BLD-007 | P1 | تدقيق الأرقام ASCII في الواجهة كلها | src | سياسة 0–9 | لا توجد أرقام ٠–٩ في أي عداد/إحصاء |
| BLD-008 | P2 | حسم نطاق التقدم المحلي أو السحابي | المنتج | DEC-002 | ADR + متطلبات محدثة |
| BLD-009 | P2 | حسم مزود Backend/DB إذا اعتمدت الحسابات | المنتج/الهندسة | DEC-002 | stack/DB/API/security approved |
| BLD-010 | P2 | حسم الدفع والخطط | المنتج/قانوني/مالي | DEC-003 | provider/country/currency/webhook/refund spec |
| BLD-011 | P2 | إعداد استضافة ونشر حقيقي | workflow/runbook | DEC-001 + credentials | deploy job حقيقي وURL health check |
| BLD-012 | P2 | مراجعة النصوص القانونية | policy content | تدفقات بيانات نهائية | مراجعة قانونية/تشغيلية قبل الإطلاق |

## مهام وكيل البناء
لكل BLD يجب إنشاء issue/task log أو تحديث هذا الملف مع حالة: Todo / In Progress / Blocked / Done. لا تغلق المهمة بناء على كتابة الوثيقة فقط.
