import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { parseArticle } from "../scripts/article.mjs";
import { composeEnquiry, enquiryTypes } from "../src/lib/enquiry.js";
import { homePosters, posters, projectPosters } from "../src/content/posters.js";
import { products } from "../src/content/products.js";
import { categoryLabel, getProject, projectKinds, projects } from "../src/content/projects.js";
import { pillars } from "../src/content/services.js";
import { statuses } from "../src/content/status.js";
import { siteConfig } from "../src/siteConfig.js";
import { blockers, buildPlan } from "../src/selftrick/plan.js";

test("an enquiry keeps what was typed and leaves out empty fields", () => {
  const text = composeEnquiry(enquiryTypes[0].id, { name: " Amina ", organisation: " ", message: "Hi & hello" });
  if (siteConfig.takingClients) assert.match(text, /Website development/);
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

test("content only points at things that exist", () => {
  const files = projects.flatMap((p) => [p.cover, ...(p.screens ?? []).map((s) => s.src)]);
  for (const p of posters) {
    files.push(`/images/posters/${p.file}.webp`, `/images/posters/${p.file}-560.webp`);
    if (p.motion) files.push(`/video/posters/${p.file}.mp4`);
  }
  files.push("/images/content-month.webp", "/video/content-month.mp4", "/video/content-month-sound.mp4");
  for (const name of [...homePosters, ...projectPosters]) assert.ok(posters.some((p) => p.file === name), name);
  for (const file of files) assert.ok(existsSync(new URL(`../public${file}`, import.meta.url)), file);
  for (const p of projects) {
    assert.ok(statuses[p.status] && projectKinds[p.kind], p.slug);
    assert.ok(p.categories.every(categoryLabel), p.slug);
  }
  for (const p of products) assert.ok(statuses[p.status] && (!p.project || getProject(p.project)), p.id);
  const enquiries = enquiryTypes.map((t) => t.id);
  for (const pillar of pillars)
    for (const s of pillar.services) {
      if (siteConfig.takingClients) assert.ok(enquiries.includes(s.enquiry ?? pillar.enquiry), s.name);
      assert.ok(!s.project || getProject(s.project), s.name);
    }
});
