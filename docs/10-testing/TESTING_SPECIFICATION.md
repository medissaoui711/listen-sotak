# استراتيجية الاختبار وضمان الجودة
**الحالة:** Draft — 2026-12-16

## مستويات الاختبار
| المستوى | الأدوات/المصادر | التغطية |
|---|---|---|
| Unit | Node test runner | practice helpers، support validation، recording lifecycle |
| Build/type | tsc + Vite | صحة الأنواع وبناء الإنتاج |
| Dependency security | npm audit | بوابة moderate/high/critical |
| Browser E2E | Playwright Chromium | RTL، skip link، FAQ، dialog، رفض الميكروفون mock، fill-in، discovery، responsive |
| Manual browser | HTTPS browser/device | ميكروفون فعلي، codecs، تشغيل الصوت، resource cleanup |
| Accessibility manual | Keyboard + NVDA/VoiceOver/TalkBack | dialog، timer، recording، FAQ، support |

## CI baseline
Run 49673022729 على commit cbd758457c40dedaab4cc5f8449b0dcc05a62345 نجح في TypeScript/build/unit/audit/Chromium E2E. لا يُستنتج منه اختبار أجهزة أو قارئ شاشة أو نشر.

## Regression suites
- topic count/search/filter/reset and ASCII digits.
- recorder denied/allowed/pause/resume/clear/unmount.
- object URL lifecycle and track cleanup.
- dialog focus trap/restore/Escape.
- FAQ ARIA.
- viewports 320/375/768/1024.
- support form validation and mailto encoding.

## بيانات الاختبار
استخدم مواضيع وبيانات اصطناعية فقط. لا تستخدم تسجيلات مستخدمين حقيقية أو معلومات شخصية.

## تقارير العيوب
كل عيب يتضمن ID، الخطوات، المتوقع، الفعلي، البيئة، evidence، severity، requirement ID، regression test.
