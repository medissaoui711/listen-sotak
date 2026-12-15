# مواصفات API والتكاملات
**الحالة:** No application API currently — 2026-12-16

## الوضع الحالي
لا توجد endpoints أو خدمة Backend أو webhooks في المستودع.

## تكاملات المتصفح
| التكامل | الغرض | البيانات | معالجة الفشل |
|---|---|---|---|
| navigator.mediaDevices.getUserMedia | الحصول على الميكروفون | stream محلي | رسالة رفض/عدم دعم |
| MediaRecorder | إنشاء الصوت | Blob محلي | فشل البدء أو عدم وجود chunks |
| URL.createObjectURL | تشغيل الصوت | blob URL | revoke عند المسح/التنظيف |
| mailto:support@sotak.app | تجهيز رسالة دعم | حقول يكتبها المستخدم | المستخدم يرسل يدوياً |

## واجهات غير معتمدة
لا تحدد REST/GraphQL أو auth endpoints أو payment webhooks في هذه المرحلة. عند اعتماد Backend، يجب أن تتضمن المواصفة:
- endpoint inventory وHTTP methods.
- schemas للطلب والاستجابة.
- authentication/authorization.
- validation وerror codes.
- rate limits وabuse controls.
- idempotency للعمليات المالية.
- webhook signature verification.
- privacy/retention and audit rules.

## شرط القبول
يجب ألا توحي الواجهة بوجود API أو إرسال تلقائي لا يحدث في التطبيق الحالي.
