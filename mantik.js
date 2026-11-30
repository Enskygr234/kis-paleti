/* Kış Paleti: OKLCH ile renk üretimi ve WCAG kontrastı. Tarayıcıda ve Node'da çalışır. */
(function (kok) {
  "use strict";
  const TEMALAR = {
    ayaz: { ad: "Ayaz", tonlar: [205, 265], canlilik: [.03, .12] },
    kor: { ad: "Kor", tonlar: [20, 80], canlilik: [.06, .17] },
    orman: { ad: "Çam ormanı", tonlar: [135, 190], canlilik: [.03, .11] },
    safak: { ad: "Kış şafağı", tonlar: [280, 400], canlilik: [.05, .14] },
    kuzey: { ad: "Kuzey ışıkları", tonlar: [150, 310], canlilik: [.08, .17] },
  };
  const ACIKLIK = [.24, .42, .6, .78, .94]; // koyudan açığa beş basamak

  function dogrusalRgb(L, C, H) {
    const h = H * Math.PI / 180, a = C * Math.cos(h), b = C * Math.sin(h);
    const l = (L + .3963377774 * a + .2158037573 * b) ** 3;
    const m = (L - .1055613458 * a - .0638541728 * b) ** 3;
    const s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
    return [
      4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
      -.0041960863 * l - .7034186147 * m + 1.707614701 * s,
    ];
  }

  /* Renk sRGB'ye sığmıyorsa açıklığı bozmadan canlılığı azaltılır */
  function oklchHex(L, C, H) {
    let rgb = dogrusalRgb(L, C, H);
    while (C > 0 && rgb.some((v) => v < -1e-4 || v > 1.0001)) {
      C = Math.max(0, C - .004);
      rgb = dogrusalRgb(L, C, H);
    }
    return "#" + rgb.map((v) => {
      v = Math.max(0, Math.min(1, v));
      v = v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055;
      return Math.round(v * 255).toString(16).padStart(2, "0");
    }).join("");
  }

  function parlaklik(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    });
    return .2126 * r + .7152 * g + .0722 * b;
  }

  function kontrast(a, b) {
    const x = parlaklik(a), y = parlaklik(b);
    return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
  }

  const seviye = (k) => (k >= 7 ? "AAA" : k >= 4.5 ? "AA" : k >= 3 ? "AA büyük" : "Yetersiz");
  const yaziRengi = (hex) => (kontrast(hex, "#ffffff") >= kontrast(hex, "#000000") ? "#ffffff" : "#000000");

  /* kilitli: [{renk, kilit}] verilirse kilitli renkler aynen kalır */
  function palet(tema, r = Math.random, onceki = []) {
    const { tonlar: [t0, t1], canlilik: [c0, c1] } = TEMALAR[tema] || TEMALAR.ayaz;
    const ters = r() < .5;
    return ACIKLIK.map((L, i) => {
      if (onceki[i] && onceki[i].kilit) return { ...onceki[i] };
      const oran = Math.min(1, Math.max(0, (ters ? 4 - i : i) / 4 + (r() - .5) * .3));
      // En açık ve en koyu renkler daha sakin olur
      const orta = 1 - Math.abs(i - 2) / 2 * .6;
      const C = (c0 + (c1 - c0) * (.4 + .6 * r())) * orta;
      return { renk: oklchHex(L + (r() - .5) * .04, C, t0 + (t1 - t0) * oran), kilit: false };
    });
  }

  const cssYaz = (renkler) => ":root {\n" + renkler.map((x, i) => `  --renk-${i + 1}: ${x};`).join("\n") + "\n}";

  const Palet = { TEMALAR, palet, oklchHex, kontrast, seviye, yaziRengi, cssYaz };
  if (typeof module !== "undefined") module.exports = Palet; else kok.Palet = Palet;
})(this);
