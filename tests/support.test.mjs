import test from "node:test";
import assert from "node:assert/strict";
import {
  buildSupportMailto,
  validateSupportForm,
} from "../.test-dist/src/lib/support.js";

const validInput = {
  name: "مستخدم تجريبي",
  email: "person@example.com",
  type: "تقني",
  message: "أحتاج مساعدة في التسجيل.",
};

test("support form rejects missing required fields", () => {
  assert.match(validateSupportForm({ ...validInput, name: " " }), /تعبئة/);
  assert.match(validateSupportForm({ ...validInput, email: "" }), /تعبئة/);
  assert.match(validateSupportForm({ ...validInput, message: "  " }), /تعبئة/);
});

test("support form rejects malformed email addresses", () => {
  assert.match(validateSupportForm({ ...validInput, email: "not-an-email" }), /بريد إلكتروني صحيح/);
  assert.match(validateSupportForm({ ...validInput, email: "person@" }), /بريد إلكتروني صحيح/);
});

test("support form accepts a valid trimmed submission", () => {
  assert.equal(
    validateSupportForm({ name: "  مستخدم  ", email: " person@example.com ", message: " رسالة " }),
    null,
  );
});

test("support mailto encodes subject and body and uses the configured support mailbox", () => {
  const mailto = buildSupportMailto(validInput);
  assert.ok(mailto.startsWith("mailto:support@sotak.app?"));
  assert.ok(mailto.includes("subject="));
  assert.ok(mailto.includes("body="));

  const parsed = new URL(mailto);
  assert.equal(parsed.searchParams.get("subject"), "[صَوْتَك] تقني");
  assert.match(parsed.searchParams.get("body"), /مستخدم تجريبي/);
  assert.match(parsed.searchParams.get("body"), /person@example.com/);
  assert.match(parsed.searchParams.get("body"), /أحتاج مساعدة في التسجيل/);
});
