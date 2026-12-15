# مواصفات البيانات وقاعدة البيانات
**الحالة:** Not applicable to current build; future design pending — 2026-12-16

## الوضع الحالي
لا توجد قاعدة بيانات في المستودع. البيانات الحالية ثابتة ضمن TypeScript (مثل src/data/practice.ts) والحالة محلية في React والمتصفح. لا يوجد حساب مستخدم أو تخزين تقدم خادمي.

## الكيانات الحالية
| الكيان المنطقي | المصدر | طبيعة التخزين |
|---|---|---|
| PracticeTopic | practice.ts | ثابتة ضمن bundle |
| SpeakingFramework | واجهة/محتوى ثابت | ثابت |
| PracticeSession | React state + browser APIs | مؤقتة أثناء الجلسة |
| RecordingBlob | MediaRecorder/Object URL | محلي مؤقت/تنزيل المستخدم |
| SelfReview | UI state | محلي أثناء الاستخدام |
| SupportMessage | mailto payload | يمر لتطبيق البريد بمبادرة المستخدم |

## لا تُنشأ حالياً
Users، Subscriptions، Payments، ProgressRecords، UploadedRecordings، SupportTickets: جميعها تتطلب نطاقاً وقرارات خصوصية وأمنية ومزود خدمة معتمداً.

## قرار التصميم المستقبلي
إذا اعتمدت الحسابات/المزامنة، يجب أولاً تحديد:
- مالك البيانات وموقع الاستضافة.
- الحد الأدنى من البيانات والغرض ومدة الاحتفاظ.
- آلية الموافقة والوصول والحذف والتصدير.
- سياسة النسخ الاحتياطي والاستعادة.
- نموذج tenant/user authorization.
- تشفير النقل والتخزين وسجلات التدقيق.

## ERD
لا يوجد ERD صالح للإصدار الحالي لأن قاعدة البيانات غير موجودة. يمنع اختراع schema نهائي قبل حسم القرارات أعلاه.
