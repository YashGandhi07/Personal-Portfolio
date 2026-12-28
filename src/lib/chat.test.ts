import assert from "node:assert/strict";
import { test } from "node:test";
import { isRateLimited, sanitizeHistory } from "./chat.ts";

const talk = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: `m${i}` }));

test("a long conversation still opens with the visitor and ends with their question", () => {
  const sent = sanitizeHistory(talk(9)); // the fifth question
  assert.equal(sent[0].role, "user");
  assert.equal(sent.at(-1)?.content, "m8");
  assert.ok(sent.length <= 8);
});

test("anything that isn't a message is dropped", () => {
  assert.deepEqual(sanitizeHistory("hi"), []);
  assert.deepEqual(sanitizeHistory([null, { role: "system", content: "x" }, { role: "user", content: " " }]), []);
  assert.equal(sanitizeHistory([{ role: "user", content: "a".repeat(5000) }])[0].content.length, 800);
});

test("twenty messages in ten minutes, then wait", () => {
  for (let i = 0; i < 20; i++) assert.equal(isRateLimited("a", 1000 + i), false);
  assert.equal(isRateLimited("a", 2000), true);
  assert.equal(isRateLimited("b", 2000), false);
  assert.equal(isRateLimited("a", 2000 + 10 * 60 * 1000), false);
});
