# مواصفات الوحدات والمكونات
**الحالة:** Draft — 2026-12-16

| Module ID | الوحدة | المسؤولية | المدخلات/المخرجات | قواعد أساسية |
|---|---|---|---|---|
| MOD-001 | Landing | تعريف المنتج والتنقل | محتوى ثابت → عرض | عربي RTL ومتجاوب |
| MOD-002 | Frameworks | شرح طرق بناء الإجابة | إطار مختار → شرح | PREP/STAR/PPF/MECE |
| MOD-003 | Topic Catalogue | عرض 30 موضوعاً | query/tag → قائمة | الحفاظ على هوية index الأصلية |
| MOD-004 | Practice Session | إدارة جلسة التدريب | topic/duration → state | مدة baseline 60 ثانية |
| MOD-005 | Recording | التسجيل المحلي | permission/stream → blob/url | تنظيف tracks وإبطال الجلسات القديمة |
| MOD-006 | Self Review | تقييم ذاتي | checklist → completion state | لا scoring آلي |
| MOD-007 | Pricing | عرض معلومات الخطط | content → comparison | لا شراء أو entitlement |
| MOD-008 | FAQ | إجابات شائعة | interaction → expanded state | ARIA relationships |
| MOD-009 | Support | التحقق وتجهيز mailto | form → mailto URI | لا تخزين ولا إرسال خادمي |
| MOD-010 | Info Dialog | عرض سياسات ومعلومات | trigger → modal | focus containment/restore/Escape |

## قواعد مشتركة
- جميع الأرقام المعروضة ASCII 0–9.
- أي عملية asynchronous مرتبطة بالتسجيل يجب أن تتحقق من session token قبل تحديث الحالة.
- إيقاف/مسح/فك تركيب المكون يجب أن ينظف الموارد.
- حالات الفشل لا تترك المؤقت أو التسجيل في حالة غير متسقة.
- تحديث البيانات الثابتة يجب أن يصاحبه تحديث اختبارات العدد والوسوم والبحث.
