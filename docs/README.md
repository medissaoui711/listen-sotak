# SOTAK Engineering Documentation

حزمة الهندسة والتنفيذ للمراحل 00–13. الوثائق الحالية تعكس ما هو موجود في المستودع وتفصل بين الحقائق والقرارات المؤجلة.

| المرحلة | الوثيقة | المحتوى |
|---|---|---|
| 00 Foundation | [Project Charter](00-foundation/PROJECT_CHARTER.md) | ميثاق المشروع |
| 00 Foundation | [Project Overview](00-foundation/PROJECT_OVERVIEW.md) | تعريف المنتج والحالة الحالية |
| 00 Foundation | [Scope Statement](00-foundation/SCOPE_STATEMENT.md) | داخل/خارج النطاق |
| 00 Foundation | [Assumptions, Constraints & Risks](00-foundation/ASSUMPTIONS_CONSTRAINTS_RISKS.md) | الافتراضات والقيود والمخاطر |
| 01 Requirements | [Requirements Specification](01-requirements/REQUIREMENTS_SPECIFICATION.md) | BUS/FR/NFR |
| 01 Requirements | [Roles & Permissions](01-requirements/USER_ROLES_PERMISSIONS.md) | الأدوار والصلاحيات |
| 01 Requirements | [Traceability Matrix](01-requirements/REQUIREMENTS_TRACEABILITY.md) | ربط المتطلبات بالمواصفات والاختبارات |
| 02 Workflows | [User Journeys](02-workflows/USER_JOURNEYS.md) | الرحلات والحالات الاستثنائية |
| 03 UX/UI | [UX/UI Specification](03-ux-ui/UI_UX_SPECIFICATION.md) | بنية المعلومات والشاشات والوصول |
| 04 Architecture | [Architecture Baseline](04-architecture/APPROVED_ARCHITECTURE.md) | المعمارية الحالية وADRs |
| 04 Architecture | [Tech Stack](04-architecture/TECH_STACK.md) | التقنيات والإصدارات |
| 05 Database | [Database Specification](05-database/DATABASE_SPECIFICATION.md) | نموذج البيانات الحالي وقرار عدم وجود DB |
| 06 API | [API Specification](06-api/API_SPECIFICATION.md) | التكاملات الحالية وعدم وجود API |
| 07 Components | [Module Specifications](07-components/MODULE_SPECIFICATIONS.md) | مسؤوليات الوحدات وقواعدها |
| 08 Security | [Security Specification](08-security/SECURITY_SPECIFICATION.md) | الخصوصية والتهديدات والضوابط |
| 09 Build Plan | [Build Roadmap](09-build-plan/BUILD_ROADMAP.md) | المراحل وبوابات الانتقال |
| 09 Build Plan | [Build Tasks](09-build-plan/BUILD_TASKS.md) | المهام ومعايير القبول |
| 09 Build Plan | [Dependency Map](09-build-plan/DEPENDENCY_MAP.md) | الاعتماديات |
| 09 Build Plan | [Developer Agent Instructions](09-build-plan/DEVELOPER_AGENT_MASTER_INSTRUCTIONS.md) | تعليمات وكيل البناء |
| 10 Testing | [Testing Specification](10-testing/TESTING_SPECIFICATION.md) | استراتيجية الاختبار |
| 10 Testing | [Acceptance Criteria](10-testing/ACCEPTANCE_CRITERIA.md) | معايير القبول |
| 11 DevOps | [Environment & CI/CD](11-devops/ENVIRONMENT_CICD.md) | البيئات وسير CI |
| 12 Production | [Deployment Runbook](12-production/DEPLOYMENT_RUNBOOK.md) | الجاهزية والنشر والتراجع |
| 13 Handoff | [Open Decisions](13-handoff/OPEN_DECISIONS.md) | القرارات المانعة |
| 13 Handoff | [Final Handoff Report](13-handoff/FINAL_HANDOFF_REPORT.md) | تقرير التسليم وحدود الإنجاز |

## Operational status

- Current product: Arabic RTL frontend prototype.
- Backend/database/auth/payments: not implemented.
- Automated CI baseline: verified for commit cbd758457c40dedaab4cc5f8449b0dcc05a62345.
- Deployment: not configured or verified; see [Deployment Runbook](12-production/DEPLOYMENT_RUNBOOK.md).
- All documents are Draft unless explicitly stated otherwise. No future product decisions are silently approved.
