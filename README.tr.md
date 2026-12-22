<div align="center">

[English](README.md) · **Türkçe**

</div>

<div align="center">

# Argun Tools

**Tarayıcıda çalışan 100 ücretsiz araç. Kurulum yok, üyelik yok, dosyaların cihazından çıkmaz.**

[tools.argun.dev](https://tools.argun.dev) · [argun.dev](https://argun.dev)

</div>

---

## Ne var?

| Kategori | Araç | Örnekler |
|---|---:|---|
| Görsel | 22 | Arka plan silici, SVG'ye çevirme, sıkıştırma ve boyutlandırma |
| Geliştirici | 22 | JWT çözücü, SQL biçimlendirici, Base64, chmod |
| Metin | 18 | Kelime sayacı, Markdown editörü, karşılaştırma |
| Hesaplama | 12 | Yüzde, KDV, kredi, bileşik faiz |
| Günlük | 12 | Birim çevirici, saat dilimleri, Pomodoro |
| Tasarım | 8 | Renk dönüştürücü, CSS gradyan, favicon |
| PDF | 6 | Birleştirme, bölme, resme çevirme, döndürme |

## Öne çıkanlar

- **Gizlilik önce:** Bütün işlemler tarayıcıda yapılır; dosyalar sunucuya yüklenmez.
- **Hızlı:** Derleme adımı yok, her araç tek bir statik sayfa.
- **İki dil:** Türkçe ve İngilizce arayüz.
- **Klavye dostu:** `⌘K` komut paleti ile her araca anında ulaş.

## Proje yapısı

```
index.html          Ana sayfa (sürükle-bırak alanı, arama, ⌘K)
<araç>/index.html   Her araç kendi klasöründe
assets/             Ortak stil, yardımcılar ve araç kataloğu (catalog.js)
```

## Yerelde çalıştırma

```bash
python3 -m http.server 8080
```

Ardından `http://localhost:8080` adresini aç.

## Yayın

Dockerfile ile `nginx` üzerinde statik olarak yayınlanır.

---

<div align="center">

Argun tarafından yapıldı · [argun.dev](https://argun.dev)

© Argun. Tüm hakları saklıdır.

</div>
