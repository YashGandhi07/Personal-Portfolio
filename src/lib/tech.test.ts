import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { FLOAT, TECH, WORK, constellation, scatter } from "./tech.ts";

test("logos never overlap each other, the heading or the edges, even while floating", () => {
  for (const [width, minHeight] of [[320, 568], [390, 844], [768, 1024], [1024, 768], [1280, 720], [1440, 900], [1920, 1080], [2560, 1300]]) {
    const heading = { x: Math.max(0, width / 2 - 330), y: 0, w: Math.min(width, 660), h: 250 };
    const { height, items } = scatter(TECH.length, width, minHeight, heading);
    assert.equal(items.length, TECH.length);
    items.forEach((a, i) => {
      const r = a.size / 2;
      assert.ok(a.size >= 52 && a.size <= 76);
      assert.ok(a.x - r >= 0 && a.x + r <= width && a.y - r - FLOAT >= 0 && a.y + r + FLOAT <= height, `${width}: outside`);
      const inHeading = a.x + r > heading.x && a.x - r < heading.x + heading.w && a.y - r - FLOAT < heading.h;
      assert.ok(!inHeading, `${width}: on the heading`);
      for (const b of items.slice(i + 1)) {
        const reach = r + b.size / 2;
        assert.ok(Math.abs(a.x - b.x) >= reach || Math.abs(a.y - b.y) >= reach + FLOAT * 2, `${width}: overlap`);
      }
    });
  }
});

test("every logo file exists and no technology is listed twice", () => {
  assert.equal(new Set(TECH.map((t) => t.name)).size, TECH.length);
  for (const t of TECH) assert.ok(existsSync(`public${t.file}`), t.file);
});

test("a constellation reaches everything used in the same work, once", () => {
  for (const names of Object.values(WORK)) for (const n of names) assert.ok(TECH.some((t) => t.name === n), n);
  const { items } = scatter(TECH.length, 1440, 900, { x: 400, y: 0, w: 640, h: 250 });
  const at = (name: string) => TECH.findIndex((t) => t.name === name);
  const reached = constellation(at("NestJS"), items).map((l) => TECH[l.to].name);
  assert.deepEqual(reached.sort(), WORK["VJDS International"].filter((n) => n !== "NestJS").sort());
  assert.deepEqual(constellation(at("Excel"), items), []);
});
