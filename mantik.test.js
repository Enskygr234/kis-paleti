const test = require("node:test");
const assert = require("node:assert");
const P = require("./mantik.js");

test("OKLCH dönüşümü", () => {
  assert.equal(P.oklchHex(1, 0, 0), "#ffffff");
  assert.equal(P.oklchHex(0, 0, 0), "#000000");
  assert.equal(P.oklchHex(.62796, .25768, 29.234), "#ff0000");
  assert.match(P.oklchHex(.8, .4, 250), /^#[0-9a-f]{6}$/); // sRGB dışındaki renk
});

test("kontrast ve seviyeler", () => {
  assert.equal(P.kontrast("#000000", "#ffffff"), 21);
  assert.equal(P.kontrast("#123456", "#123456"), 1);
  assert.equal(P.kontrast("#777777", "#ffffff").toFixed(2), "4.48");
  assert.deepEqual([7, 4.5, 4.49, 3, 2.99].map(P.seviye), ["AAA", "AA", "AA büyük", "AA büyük", "Yetersiz"]);
});

test("her temada uç renkler okunur kontrast verir", () => {
  for (const tema of Object.keys(P.TEMALAR)) {
    for (let i = 0; i < 300; i++) {
      const p = P.palet(tema);
      assert.equal(p.length, 5);
      p.forEach((x) => {
        assert.match(x.renk, /^#[0-9a-f]{6}$/);
        assert.ok(P.kontrast(x.renk, P.yaziRengi(x.renk)) >= 4.5);
      });
      assert.ok(P.kontrast(p[0].renk, p[4].renk) >= 7, `${tema}: ${p[0].renk} ${p[4].renk}`);
    }
  }
});

test("kilitli renk değişmez", () => {
  const p = P.palet("ayaz");
  p[2].kilit = true;
  const y = P.palet("kor", Math.random, p);
  assert.deepEqual(y[2], p[2]);
  assert.notEqual(y[0].renk, p[0].renk);
});

test("CSS çıktısı", () => {
  assert.equal(P.cssYaz(["#000000", "#ffffff"]), ":root {\n  --renk-1: #000000;\n  --renk-2: #ffffff;\n}");
});
