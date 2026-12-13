# neleredikkat.com — Devir notu (13 Aralık 2026)

Bu belge, projeyi başka bir yapay zekâ aracıyla ya da elle sürdürmek için gereken her şeyi özetler.

## Nerede?

- **Yerel klasör:** `~/neleredikkat` (Next.js 16.3.5, statik export → `out/`)
- **GitHub:** https://github.com/sercansolmaz/neleredikkat
- **Canlı site:** https://neleredikkat.com (Cloudflare Workers + statik assets; `wrangler.toml`)
- **Çalışılan dal:** `feat/gelistirme-paketi` — 10 adımlık geliştirme paketi burada, **henüz `main`'e alınmadı ve yayınlanmadı**.
- `main` = canlıdaki sürüm (son yayın: ana sayfa kartları + Amazon TR bağlantıları, 10 Aralık).

## Önce okunacaklar

1. `AGENTS.md` — Bu Next.js sürümü farklı; kod yazmadan önce `node_modules/next/dist/docs/` altındaki ilgili kılavuz okunmalı.
2. `docs/search/google-search-policy.md` ve `docs/search/site-specific-rules.md` — içerik kalite kuralları.
3. Bu dosya.

## Derleme ve yayın

```bash
npm ci                 # ilk kez
npm run lint
npx tsc --noEmit -p .
npm run build          # out/ üretir
npx -y wrangler@4 deploy   # Cloudflare'e yayın (wrangler global kurulu değil; Cloudflare girişi bu Mac'te hazır)
```

GitHub'a push etmek siteyi **yayınlamaz**; yayın yalnız `wrangler deploy` ile olur. Test altyapısı yoktur; hakem lint + tip kontrolü + derleme + tarayıcıda göz kontrolüdür.

## Kalan iş (adım 10): inceleme ve yayın

1. `git diff main...feat/gelistirme-paketi` için bağımsız bir kod incelemesi yaptır (değişiklik büyük: ~30 dosya, yeni sayfalar, `guides.ts` içerik değişiklikleri).
2. Aşağıdaki "Yayından önce doğrulanmalı" listesine bak.
3. `git switch main && git merge --ff-only feat/gelistirme-paketi && git push origin main`
4. `npm run build && npx -y wrangler@4 deploy`
5. Canlıda kontrol: `/ne-almaliyim/`, `/yilbasi-hediye-rehberi/`, `/araclar/tv-ekran-boyutu-hesaplama/`, `/teknoloji/televizyon-alirken/` (SSS + paylaşım bölümü), `/sitemap.xml` (tarihler `new Date()` olmamalı).

## Bu dalda yapılanlar

| # | İş | Dosyalar |
|---|---|---|
| 1 | Search Console verisine göre 14 rehberin `<title>`/description'ı (sayfa H1'i değişmedi) | `src/data/seoOverrides.ts`, rehber sayfası `generateMetadata` |
| 1 | Site haritası: `new Date()` kaldırıldı; statik sayfalar elle tarihli, kategori/merkez tarihleri rehberlerden | `src/app/sitemap.ts` (`STATIC_PAGES` listesi) |
| 2 | Televizyon rehberi genişletildi (7 kriter, 4 senaryo, sorular) | `src/data/guides.ts` |
| 2,5 | Üç yeni araç: TV ekran boyutu, bulaşık makinesi kapasitesi, espresso seçici | `src/app/araclar/*`, `src/components/{TvSizeCalculator,DishwasherCapacityCalculator,EspressoSelector}.tsx` |
| 3 | Yılbaşı hediye rehberi + ana sayfada 15 Kas–6 Oca arası görünen bant | `src/data/giftGuide.ts`, `src/app/yilbasi-hediye-rehberi/`, `src/components/SeasonalPicks.tsx` |
| 4 | "Ne almalıyım?" 3 adımlı karar asistanı + menü ve ana sayfa bağlantısı | `src/app/ne-almaliyim/`, `src/components/PurchaseAssistant.tsx`, `Navbar.tsx` |
| 6 | 12 rehbere "Sık Sorulanlar" + FAQPage JSON-LD | `src/data/guideFaqs.ts` |
| 7 | Kalite: 18 kalıp açıklama/giriş yeniden yazıldı; en ince 14 rehber genişletildi | `src/data/guides.ts` |
| 8 | Ses/creator rehberlerinde "Yazar hakkında" kutusu, yazar şeması editoryal sayfaya bağlı | rehber sayfası |
| 9 | 140 rehber için 1080×1350 "kırmızı bayrak" paylaşım görseli + paylaşım bölümü | `public/paylas/`, `scripts/gen-share-cards.py`, `scripts/export-guides.mjs`, `ShareRedFlags.tsx` |
| — | Yeni araçlar/asistan/hediye rehberi site içi aramada | `src/lib/search.ts` |

## Yayından önce doğrulanmalı (içerik)

- **Yazar imzası:** `studyo-monitoru-alirken` ve `kamera-lensi-alirken` rehberlerine `reviewedBy: "Sercan Solmaz"` eklendi. Mikrofon ve ses kartı rehberleri de genişletildi ve "Sercan Solmaz gözden geçirdi" olarak görünüyor. **Sercan bu 4 rehberi gerçekten okumalı**; okumadan yayınlanacaksa imza kaldırılmalı.
- **Ses rehberleri:** tampon/gecikme (128 örnek @48 kHz ≈ 2,7 ms), şerit mikrofonda phantom power riski, `rf_sk4` ("phantom anahtarı tüm kanalları açan kartlar") ifadesi sert olabilir.
- **Motosiklet:** A1/A2 ehliyet sınırları ve ABS zorunluluğu AB düzenlemesine göre yazıldı; Türkiye için doğrulanmalı.
- **Bebek/çocuk güvenliği:** bebek arabası (EN 1888), oto koltuğu (i-Size, arkaya dönük), kask ömrü (~5 yıl) gibi ifadeler genel kabule dayanıyor.
- **Powerbank:** uçak kuralı IATA çerçevesine göre (100 / 160 Wh).
- **Espresso seçici:** sonuç kuralları işçi tarafından kuruldu (`EspressoSelector.tsx`), mantığı gözden geçirilmeli.

## Kurallar ve kararlar

- **Amazon TR:** Arama bağlantıları `src/data/amazonSearches.ts`'te; etiket `ekipmantavsiy-21` (`src/lib/amazon.ts`, `NEXT_PUBLIC_AMAZON_TR_TAG` ile değiştirilebilir). İkinci el, kiralama, hizmet seçimi ve taşıt rehberleri kapsam dışı. Sorgu eklerken rehberin güvenlik uyarılarıyla çelişmemeli (ör. park yatağa ek yatak araması kaldırıldı). Bağlantılar `rel="sponsored nofollow noopener"` ve açıklama metniyle.
- **Diğer siteler:** ekipmantavsiyesi.com ve audiogearprices.com ile çapraz bağlantı/entegrasyon **istenmiyor** (kullanıcı kararı).
- **`guides.ts`:** ~9.500 satır; ilk ~57 rehber tek tırnaklı TS nesnesi, kalanlar çift tırnaklı JSON biçiminde. Düzenlerken biçimi koru. Yeni içerik için mümkünse ayrı veri dosyası kullan (`seoOverrides.ts`, `guideFaqs.ts` gibi).
- **Site haritası:** yeni statik sayfa eklenince `STATIC_PAGES`'e gerçek tarihle ekle; `new Date()` kullanma.
- **Paylaşım görselleri:** rehber kırmızı bayrakları değişince `npm run share-cards` (Pillow kurulu `/usr/bin/python3` gerekir).
- **Ölçüm:** Search Console, Workexe'de `sc-domain:neleredikkat.com` olarak bağlı (proje "Nelere Dikkat"). Analitik: Simple Analytics; olaylar `affiliate_click`, `assistant_result`, `share_click`.

## Search Console'dan öne çıkanlar (9 Eyl – 7 Ara 2026)

- 444 sorguda gösterim, tıklama çok az. İlk sayfada olup tıklanmayan: buzdolabı (6,8), hava temizleyici (7,5), akü takviye (7) → `seoOverrides.ts` bunun için.
- En çok gösterim: televizyon rehberi (202, ort. 40. sıra) → rehber ve araç bunun için.
- Yayından 2–4 hafta sonra aynı sayfaların CTR ve sıralaması karşılaştırılmalı.

## Sonraki fikirler (yapılmadı)

- Puanı hâlâ düşük kalan 3 rehber (kalite denetimi betiği: oturumdaki `audit.mts` mantığı — kriter/kontrol/kırmızı bayrak/soru sayıları + kalıp metin).
- Kartlara gerçek fotoğraf (lisanslı kaynak).
- Yılbaşından sonra hediye bandı kendiliğinden kaybolur; hediye rehberi sayfası 2027 için güncellenmeli.
- neleredikkat için ayrı Amazon izleme kimliği (şu an ekipmantavsiyesi ile ortak).
