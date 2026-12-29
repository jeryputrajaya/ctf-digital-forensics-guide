import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { matchesQuery, normalizeQuery } from "../js/search.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const count = (pattern) => (html.match(pattern) ?? []).length;

test("all six investigation stages are present", () => {
  for (const id of ["stage1", "stage2", "stage3", "stage4", "stage5", "stage6"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test("file-type guide and methodology sections are present", () => {
  assert.match(html, /id="filetypes"/);
  assert.match(html, /id="methodology"/);
  assert.equal(count(/data-filetype-pill="/g), 15);
  assert.equal(count(/data-filetype-panel="/g), 15);
  assert.equal(count(/class="step-item"/g), 5);
});

test("command content is preserved from the original single-file version", () => {
  // Original: 226 terminal blocks, 226 copy buttons, 41 tool cards.
  assert.equal(count(/<pre[\s>]/g), 226);
  assert.equal(count(/data-copy/g), 226);
  assert.equal(count(/class="card[ "]/g), 41);
  assert.equal(count(/data-search=/g), 41);
});

test("no inline event handlers remain", () => {
  assert.equal(count(/\sonclick=/g), 0);
  assert.equal(count(/\son\w+=/g), 0);
});

test("page has professional metadata and modular assets", () => {
  assert.match(html, /name="description"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /href="css\/styles\.css"/);
  assert.match(html, /src="js\/main\.js"/);
});

test("search matching is case-insensitive and multi-term", () => {
  assert.equal(normalizeQuery("  PNG  "), "png");
  assert.equal(matchesQuery("zsteg png steganography", "PNG"), true);
  assert.equal(matchesQuery("zsteg png steganography", "png steg"), true);
  assert.equal(matchesQuery("zsteg png steganography", "pcap"), false);
  assert.equal(matchesQuery("anything", ""), true);
  assert.equal(matchesQuery("", "png"), false);
});

import { TRANSLATIONS, UI_STRINGS, normalizeLanguage } from "../js/i18n.js";

test("bilingual: every data-i18n key in HTML has complete en+id", () => {
  const keys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(keys.length >= 690, `expected >=690 translated blocks, got ${keys.length}`);
  for (const key of new Set(keys)) {
    assert.ok(TRANSLATIONS[key], `missing translation key ${key}`);
    assert.ok(TRANSLATIONS[key].en.trim(), `empty en for ${key}`);
    assert.ok(TRANSLATIONS[key].id.trim(), `empty id for ${key}`);
  }
});

test("bilingual: code contents identical across languages", () => {
  const codes = (s) => [...s.matchAll(/<code>.*?<\/code>/gs)].map((m) => m[0]);
  for (const [key, entry] of Object.entries(TRANSLATIONS)) {
    assert.deepEqual(codes(entry.en), codes(entry.id), `code differs for ${key}`);
  }
});

test("bilingual: UI strings complete and toggle present, English default", () => {
  for (const [key, entry] of Object.entries(UI_STRINGS)) {
    assert.ok(entry.en.trim() && entry.id.trim(), `incomplete UI string ${key}`);
  }
  assert.match(html, /data-lang-btn="en"/);
  assert.match(html, /data-lang-btn="id"/);
  assert.match(html, /<html lang="en">/);
  assert.equal(normalizeLanguage("id"), "id");
  assert.equal(normalizeLanguage("en"), "en");
  assert.equal(normalizeLanguage("fr"), "en");
  assert.equal(normalizeLanguage(null), "en");
});
