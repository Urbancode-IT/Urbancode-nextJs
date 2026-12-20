import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeTelHref, normalizeSwappedText } from "./phoneSwap.mjs";

test("toll-free forwarding numbers are dialled as plain 1800XXXXXXX", () => {
  assert.equal(normalizeTelHref("tel:+18002083049"), "tel:18002083049");
  assert.equal(normalizeTelHref("tel:+9118002083049"), "tel:18002083049");
  assert.equal(normalizeTelHref("tel:+91 1800 208 3049"), "tel:18002083049");
  assert.equal(normalizeTelHref("tel:+91-1860-208-3049"), "tel:18602083049");
  assert.equal(normalizeTelHref("tel:01800 208 3049"), "tel:18002083049");
});

test("already-correct and normal numbers are left alone", () => {
  assert.equal(normalizeTelHref("tel:18002083049"), null);
  assert.equal(normalizeTelHref("tel:+919878798797"), null);
  assert.equal(normalizeTelHref("tel:+918598095980"), null);
  assert.equal(normalizeTelHref("/study-abroad-redirect?type=call"), null);
  assert.equal(normalizeTelHref(undefined), null);
});

test("stray + is removed from swapped display text only", () => {
  assert.equal(normalizeSwappedText("+1800 208 3049"), "1800 208 3049");
  assert.equal(normalizeSwappedText("Call +1800-208-3049 now"), "Call 1800-208-3049 now");
  assert.equal(normalizeSwappedText("+91 9878798797"), null);
  assert.equal(normalizeSwappedText("1800 208 3049"), null);
  assert.equal(normalizeSwappedText("+1800 208 30491"), null);
});
