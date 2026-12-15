import test from "node:test";
import assert from "node:assert/strict";
import {
  frameworks,
  topics,
  sliderTopics,
  faqs,
  checkLabels,
  getNextIndex,
} from "../.test-dist/src/data/practice.js";

test("the practice catalogue contains thirty consecutively numbered topics", () => {
  assert.equal(topics.length, 30);
  assert.deepEqual(
    topics.map((topic) => topic.n),
    Array.from({ length: 30 }, (_, index) => String(index + 1).padStart(2, "0")),
  );
});

test("every topic has non-empty prompt and category metadata", () => {
  for (const topic of topics) {
    assert.ok(topic.text.trim().length > 0, `Topic ${topic.n} has no prompt`);
    assert.ok(topic.tag.trim().length > 0, `Topic ${topic.n} has no category`);
  }
});

test("speaking frameworks have unique IDs and actionable steps", () => {
  assert.equal(frameworks.length, 4);
  assert.equal(new Set(frameworks.map((framework) => framework.id)).size, frameworks.length);

  for (const framework of frameworks) {
    assert.ok(framework.title.trim());
    assert.ok(framework.desc.trim());
    assert.ok(framework.steps.length >= 3);
    assert.ok(framework.steps.every((step) => step.k && step.ar && step.d));
  }
});

test("slider items point to existing topic indices", () => {
  assert.ok(sliderTopics.length > 0);
  for (const item of sliderTopics) {
    assert.ok(Number.isInteger(item.topicIndex));
    assert.ok(item.topicIndex >= 0 && item.topicIndex < topics.length);
    assert.ok(item.text.trim());
  }
});

test("FAQ and self-review content are present", () => {
  assert.ok(faqs.length >= 3);
  assert.ok(faqs.every((item) => item.q.trim() && item.a.trim()));
  assert.equal(checkLabels.length, 3);
  assert.ok(checkLabels.every((label) => label.trim()));
});

test("next-index navigation wraps and handles invalid lengths safely", () => {
  assert.equal(getNextIndex(0, 4), 1);
  assert.equal(getNextIndex(2, 4), 3);
  assert.equal(getNextIndex(3, 4), 0);
  assert.equal(getNextIndex(-1, 4), 0);
  assert.equal(getNextIndex(Number.NaN, 4), 0);
  assert.equal(getNextIndex(0, 0), 0);
  assert.equal(getNextIndex(0, -1), 0);
  assert.equal(getNextIndex(0, 1.5), 0);
});
