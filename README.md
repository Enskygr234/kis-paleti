# Kış Paleti

**[▶ Palet üret](https://enskygr234.github.io/kis-paleti/)**

![Kış Paleti ekran görüntüsü](docs/ekran.png)

Beş renkli paletler üretir ve hangi renklerin birlikte okunabildiğini gösterir.

- **Beş tema:** Ayaz, Kor, Çam ormanı, Kış şafağı ve Kuzey ışıkları
- **Kilitle:** beğendiğin rengi kilitle, `Boşluk` ile kalanları değiştir
- **Kontrast tablosu:** her renk çiftinin WCAG kontrast oranını ve düzeyini gösterir
- **Kopyala:** tek bir renk kodunu, CSS değişkenlerini ya da paletin bağlantısını kopyala

```css
:root {
  --renk-1: #0b2a2b;
  --renk-2: #1c5f6b;
  --renk-3: #5d86c4;
  --renk-4: #c1abea;
  --renk-5: #f6e8f7;
}
```

Renkler OKLCH renk uzayında koyudan açığa doğru üretilir. Ekranda gösterilemeyen bir renk çıkarsa canlılığı azaltılır, açıklığı korunur. Testlerde her temadan 300 palet üretilir ve en koyu ile en açık rengin kontrastının en az 7 (AAA) olduğu denetlenir.

## Bilgisayarında çalıştır

Kurulum gerekmez. Dosyaları indir ve `index.html` dosyasını tarayıcında aç.

## Testler

```bash
node --test
```

Testler her gönderimde GitHub Actions'ta da çalışır (Node.js 22 ya da üstü gerekir).

## Lisans

[MIT](LICENSE)
