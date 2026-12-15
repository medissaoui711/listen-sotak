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
});

test("fill-in practice mode exposes its labelled input fields", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "وضع املأ الفراغ" }).click();
  await expect(page.getByRole("textbox", { name: "أكمل: لأن الكاميرا أصبحت مهمة في" })).toBeVisible();
  await expect(page.getByLabel("اكتب مثالك باختصار")).toBeVisible();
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
