export interface SupportFormInput {
  name: string;
  email: string;
  type: string;
  message: string;
}

export function validateSupportForm(input: Pick<SupportFormInput, "name" | "email" | "message">): string | null {
  if (!input.name.trim() || !input.email.trim() || !input.message.trim()) {
    return "يرجى تعبئة الاسم والبريد والرسالة.";
  }

  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.email.trim())) {
    return "يرجى إدخال بريد إلكتروني صحيح.";
  }

  return null;
}

export function buildSupportMailto(input: SupportFormInput): string {
  const subject = encodeURIComponent(`[صَوْتَك] ${input.type.trim()}`);
  const body = encodeURIComponent(
    `الاسم: ${input.name.trim()}\\nالبريد: ${input.email.trim()}\\nنوع الطلب: ${input.type.trim()}\\n\\nالرسالة:\\n${input.message.trim()}`
  );

  return `mailto:support@sotak.app?subject=${subject}&body=${body}`;
}
