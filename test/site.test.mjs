import assert from "node:assert/strict";
import test from "node:test";
import { parseArticle } from "../scripts/article.mjs";
import { composeEnquiry, enquiryTypes } from "../src/lib/enquiry.js";
import { blockers, buildPlan } from "../src/mindguide/plan.js";

test("an enquiry keeps what was typed and leaves out empty fields", () => {
  const text = composeEnquiry("website", { name: " Amina ", organisation: " ", message: "Hi & hello" });
  assert.match(text, /Website development/);
  assert.match(text, /Name: Amina\n/);
  assert.match(text, /Hi & hello$/);
  assert.doesNotMatch(text, /Business:/);
  for (const { id } of enquiryTypes) assert.ok(composeEnquiry(id, { message: "x" }));
});

test("every goal plan fits the hours chosen", () => {
  for (const { id } of blockers)
    for (let hours = 1; hours <= 10; hours++) {
      const [, week, month] = buildPlan({ blocker: id, hours });
      const [sessions, minutes] = week.note.match(/\d+/g).map(Number);
      assert.ok(sessions >= 1 && sessions <= 5);
      assert.ok(Math.abs(sessions * minutes - hours * 60) <= 15, `${hours}h: ${week.note}`);
      assert.ok(month.note.includes(String(hours * 4)));
    }
});

test("articles are read, and mistakes are named", () => {
  const head = "title: A: B\nsummary: S\ncategory: C\ndate: 2027-01-15";
  const article = parseArticle(`---\n${head}\n---\n\n## Hi\n`, "/x/my-post.md");
  assert.equal(article.title, "A: B");
  assert.equal(article.slug, "my-post");
  assert.match(article.html, /<h2>Hi<\/h2>/);
  assert.throws(() => parseArticle("no details", "/x/a.md"), /a\.md must start/);
  assert.throws(() => parseArticle("---\ntitle: T\n---\nText", "/x/a.md"), /missing "summary"/);
});
