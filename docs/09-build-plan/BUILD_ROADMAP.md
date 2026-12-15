# خارطة البناء والتنفيذ
**الحالة:** Draft — 2026-12-16

## ترتيب المراحل والبوابات
| Phase | الهدف | المخرج | بوابة الانتقال |
|---|---|---|---|
| 00 | تثبيت الأساس | charter/overview/scope/risks | توثيق النطاق والقيود |
| 01 | المتطلبات | requirements/roles/traceability | لا متطلب جوهري مجهول داخل النطاق الحالي |
| 02 | العمليات | user journeys/error flows | حالات النجاح والفشل موثقة |
| 03 | UX/UI | screen/component/accessibility spec | تطابق الواجهة مع السلوك الفعلي |
| 04 | المعمارية | current-state architecture/stack/ADRs | لا توسع غير معتمد |
| 05 | البيانات | data baseline/no DB | قرار واضح بشأن عدم وجود DB |
| 06 | API | integration inventory/no app API | عدم اختراع endpoints |
| 07 | الوحدات | module specs | كل وحدة لها سلوك وقبول |
| 08 | الأمن | threat baseline/security tests | privacy boundaries موثقة |
| 09 | البناء | tasks/dependencies/agent instructions | القرارات المانعة محسومة |
| 10 | QA | test plan/acceptance | automated + manual gaps واضحة |
| 11 | DevOps | CI/environment inventory | validation/deployment مفصولان |
| 12 | Production prep | runbook/rollback/health checks | مزود الاستضافة والأسرار والنطاق محددة |
| 13 | Handoff | open decisions/final report | package review and handoff |

## مسارات التنفيذ
- المسار A: تثبيت المنتج الحالي وتحسين UX/accessibility/recording؛ يمكن تنفيذه دون Backend.
- المسار B: استضافة وإطلاق النسخة الثابتة؛ ينتظر حسم Cloudflare Pages مقابل Workers وإعداد الحساب.
- المسار C: حسابات وتقدم ومزامنة؛ متوقف حتى قرار backend/data ownership.
- المسار D: الدفع والاشتراكات؛ متوقف حتى اعتماد نموذج الأعمال والمزود والبلدان/العملات.
- المسار E: تحليل صوت آلي؛ خارج النطاق حتى قرار المنتج والخصوصية والتكلفة.

## Definition of Done لكل مهمة
- المتطلبات والملفات المتأثرة معروفة.
- التنفيذ يتبع المعمارية الحالية.
- اختبارات مناسبة ناجحة.
- الوثائق المترابطة محدثة.
- لا أسرار أو بيانات حساسة.
- دليل CI/اختبار محفوظ، ولا ادعاء غير مثبت.
