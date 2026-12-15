import { expect, test } from "@playwright/test";

test("serves the Arabic RTL landing page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { name: /أول انتصار لك/ })).toBeVisible();
});

test("skip link becomes visible on keyboard focus", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "تجاوز إلى المحتوى الرئيسي" });
  await expect(skipLink).toBeFocused();
  const top = await skipLink.evaluate((element) => element.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(0);
});

test("FAQ controls keep their answer region connected and toggle visibility", async ({ page }) => {
  await page.goto("/");
  const firstQuestion = page.locator("#faq button").first();
  const answerId = await firstQuestion.getAttribute("aria-controls");
  expect(answerId).toBeTruthy();
  const answer = page.locator(`#${answerId}`);
  await expect(answer).toBeAttached();
  await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
  await expect(answer).toBeVisible();

  await firstQuestion.click();
  await expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
  await expect(answer).toBeHidden();

  await firstQuestion.click();
  await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
  await expect(answer).toBeVisible();
});

test("information dialog traps keyboard focus, closes on Escape and restores its trigger", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "سياسة الخصوصية" });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("aria-modal", "true");
  const initialFocus = dialog.getByRole("button", { name: "عودة", exact: true });
  await expect(initialFocus).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "العودة إلى الصفحة الرئيسية" })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("microphone permission denial is presented without crashing the practice flow", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: () => Promise.reject(new DOMException("Permission denied", "NotAllowedError")),
      },
    });
  });
  await page.goto("/");
  const recordButton = page.getByRole("button", { name: "ابدأ التسجيل" });
  await recordButton.scrollIntoViewIfNeeded();
  await recordButton.click();
  await expect(page.getByText("لم نستطع الوصول للميكروفون. اسمح بالوصول من المتصفح ثم حاول مرة أخرى.")).toBeVisible();
  await expect(page.getByRole("button", { name: "ابدأ التسجيل" })).toBeVisible();
  const timer = page.locator("#first-win").getByText(/60 ث متبقية/);
  await expect(timer).toBeVisible();
  await page.waitForTimeout(1100);
  await expect(timer).toContainText("60");
});

test("fill-in practice mode exposes its labelled input fields", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "وضع املأ الفراغ" }).click();
  await expect(page.getByRole("textbox", { name: "أكمل: لأن الكاميرا أصبحت مهمة في" })).toBeVisible();
  await expect(page.getByLabel("اكتب مثالك باختصار")).toBeVisible();
});

test("topic discovery searches Arabic text and filters by existing topic tag", async ({ page }) => {
  await page.goto("/");
  await page.locator("#topics").scrollIntoViewIfNeeded();

  const search = page.getByRole("searchbox", { name: "ابحث في الموضوعات" });
  const filter = page.getByLabel("المجال");
  const count = page.locator("#topic-results-count");

  await expect(filter).toHaveValue("رأي");
  await expect(count).toHaveText("عرض 3 من 30 موضوعاً");
  await filter.selectOption("");
  await expect(count).toHaveText("عرض 30 من 30 موضوعاً");
  await search.fill("الذكاء الاصطناعي");
  await expect(page.locator("#topics [data-topic-index]")).toHaveCount(2);
  await expect(count).toHaveText("عرض 2 من 30 موضوعاً");

  await filter.selectOption("مستقبل");
  await expect(page.locator("#topics [data-topic-index]")).toHaveCount(2);
  await expect(page.locator("#topics [data-topic-index]").nth(0)).toContainText("الشهادة الجامعية");

  await search.fill("كلمة غير موجودة");
  await expect(page.getByText("لم نعثر على موضوع مطابق")).toBeVisible();
  await expect(page.locator("#topics [data-topic-index]")).toHaveCount(0);

  await page.getByRole("button", { name: "عرض كل الموضوعات" }).click();
  await expect(page.locator("#topics [data-topic-index]")).toHaveCount(3);
  await expect(search).toHaveValue("");
  await expect(filter).toHaveValue("رأي");
});

test("selecting a filtered topic preserves its original topic identity and practice behavior", async ({ page }) => {
  await page.goto("/");
  await page.locator("#topics").scrollIntoViewIfNeeded();
  await page.getByLabel("المجال").selectOption("مقارنة");

  const topic = page.locator('#topics [data-topic-index="1"]');
  await expect(topic).toBeVisible();
  await topic.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#topics [data-topic-index=\"1\"]")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#topics [data-topic-index=\"1\"]")).toContainText("هل العمل الحر أفضل من الوظيفة؟");
});

test("layout has no horizontal document overflow at supported viewport widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 375, 390, 430, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(
      dimensions.document,
      `horizontal overflow at viewport width ${width}px`,
    ).toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});

 
test("practice timer stays readable and inside its card on narrow phones", async ({ page }) => {
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const timer = page.getByTestId("trial-timer");
    const timerValue = page.getByTestId("trial-timer-value");
    await timer.scrollIntoViewIfNeeded();
    await expect(timer).toBeVisible();
    await expect(timerValue).toBeVisible();
    const measurements = await timer.evaluate((element) => {
      const card = element.getBoundingClientRect();
      const value = element.querySelector('[data-testid="trial-timer-value"]')!.getBoundingClientRect();
      const ring = element.querySelector("svg")!.getBoundingClientRect();
      return { cardLeft: card.left, cardRight: card.right, valueLeft: value.left, valueRight: value.right, ringLeft: ring.left, ringRight: ring.right, viewport: window.innerWidth };
    });
    expect(measurements.cardLeft).toBeGreaterThanOrEqual(-1);
    expect(measurements.cardRight).toBeLessThanOrEqual(measurements.viewport + 1);
    expect(measurements.valueLeft).toBeGreaterThanOrEqual(measurements.cardLeft);
    expect(measurements.valueRight).toBeLessThanOrEqual(measurements.cardRight);
    expect(measurements.ringLeft).toBeGreaterThanOrEqual(measurements.cardLeft);
    expect(measurements.ringRight).toBeLessThanOrEqual(measurements.cardRight);
  }
});

test("pricing comparison presents the current three programs and their exact prices", async ({ page }) => {
  await page.goto("/");
  const section = page.getByTestId("pricing-section");
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("heading", { name: "قارن البرامج واختر مسارك" })).toBeVisible();
  const plans = section.getByTestId("pricing-plan");
  await expect(plans).toHaveCount(3);
  const expected = [
    { name: "انطلق", price: "$9", days: "7 أيام", features: ["موضوع سهل يوميًا", "إطار تدريب واحد", "فيديو واحد جاهز"] },
    { name: "ثِق", price: "$15", days: "14 يومًا", features: ["مواضيع عمل وحياة", "تقييم الطلاقة والوضوح", "3 فيديوهات جاهزة"] },
    { name: "تَصَدَّر", price: "$24", days: "30 يومًا", features: ["كل الأطر الأربعة", "10 فيديوهات جاهزة", "شهادة إتمام + ملف تقدّم"] },
  ];
  for (let index = 0; index < expected.length; index += 1) {
    const plan = plans.nth(index);
    await expect(plan).toHaveAttribute("data-plan", expected[index].name);
    await expect(plan.getByText(expected[index].price, { exact: true })).toBeVisible();
    await expect(plan.getByText(expected[index].days, { exact: true })).toBeVisible();
    for (const feature of expected[index].features) await expect(plan.getByText(feature, { exact: true })).toBeVisible();
  }
  await expect(section.getByText(/الأسعار المعروضة بالدولار الأمريكي تعريفية فقط/)).toBeVisible();
  await expect(section.getByText(/لا تتوفر حالياً عملية شراء أو بوابة دفع أو اشتراك مفعّل/)).toBeVisible();
});

test("pricing CTA selects a program without implying a purchase", async ({ page }) => {
  await page.goto("/");
  const section = page.getByTestId("pricing-section");
  const trustPlan = section.locator('[data-testid="pricing-plan"][data-plan="ثِق"]');
  await trustPlan.getByRole("button", { name: "استكشف البرنامج" }).click();
  await expect(section.getByTestId("selected-program")).toContainText("اخترت برنامج ثِق");
  await expect(trustPlan.getByRole("button", { name: "تم اختيار هذا البرنامج" })).toHaveAttribute("aria-pressed", "true");
});
