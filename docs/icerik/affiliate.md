# Amazon TR yayın ve ölçüm akışı

Bu dosya neleredikkat.com için geçerlidir. Etiket `neleredikkat-21`. Rapor, kod ve planın anlık görüntüsüdür. Satış veya gelir verisi içermez.

## Bir rehber eklerken

1. Plan kimliğini ve mevcut benzer rehberi kontrol edin. Adayı yayımladığınızda envanterde adresini ve durumunu güncelleyin. Kodda ve içerik planında aynı slug kullanılmalı.
2. İkinci el, kiralama, hizmet, dijital abonelik, taşıt ve editoryal istisnalara bağlantı eklemeyin. Yeni istisnayı `src/data/amazonSearches.ts` içindeki dışlama kurallarına ekleyin. Bilinmeyen slug varsayılan olarak bağlantısızdır.
3. Uygun ürünlerde rehberin riskleriyle çelişmeyen, marka, fiyat ve kampanya içermeyen en fazla üç doğal arama seçin. Arama sonuçlarını editör kontrol etsin. Kataloğa eklemek bu sorguların görünmesine izin verir. İlk iki sorgu karar asistanında da kullanılır. İstenen yerleşimde sonuçları ve komisyon açıklamasını gözden geçirin.
4. Hediye rehberi yalnız aynı rehberin katalog sorgularından birini kullanabilir. Araçlar için sınırlı seçenekler `src/data/amazonTools.ts` içindedir. Ziyaretçi metni, serbest arama, kullanıcı kimliği ve hesaplanan ham değerler dış bağlantıya aktarılmaz.
5. Bir rehberi devre dışı bırakırken katalog satırını ve varsa ilişkili hediye ve araç sorgularını birlikte kaldırın. Yalnızca plan dosyasında değişiklik yapmak sitedeki bağlantıyı değiştirmez.

## Doğrulama

- `npm run affiliate:check` katalog, etiket, kapsam, yinelenen metin, hediye ve araç ilişkilerini sınar. Node 22.18 veya daha yeni bir sürüm önerilir.
- `npm run affiliate:report -- /tmp/amazon-tr.json` aynı dizinde JSON ve çevrimdışı HTML oluşturur. Raporu public veya out dizinine koymayın. Envanterdeki adayların kapsamı konu ve tür üzerinden ön değerlendirmedir. Yayın izni vermez.
- `npm run build` ön denetimin ardından statik HTML çıktısında hedefi, etiketi, açıklamayı, bağlantı niteliklerini ve katalog uyumunu denetler. Doğrudan next build çağrısı npm denetimlerini atlar.
- Karar asistanı ve araçların farklı seçimleri tarayıcıda ayrıca denenmelidir. Kira ve araç maliyeti araçlarında bağlantı beklenmez. TV boyutu standart aralığın dışına çıktığında veya klima hesabı kapasiteyi aştığında bağlantı verilmez.

## Performans

`affiliate_click` olayını `placement` alanına göre ayırın. Değerler `checklist`, `assistant`, `gift`, `tool`. `guide` rehber slug’ıdır. `label` görünen sorgu etiketi, `merchant` ise `amazon_tr` değeridir. Aynı dönem için Amazon TR’de takip kimliğinin sipariş ve komisyon raporunu ayrı inceleyin. Tek etiketle bir siparişi belirli bir rehbere ya da yerleşime bağlamayın. Analitik engelleyiciler ve farklı sayım yöntemleri nedeniyle sayılar farklı olabilir.
