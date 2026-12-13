# Nelere Dikkat · İçerik ve site mimarisi

13 Aralık 2026 · Planlama sürümü 1

## Başlangıç noktası

Ziyaretçi ana sayfada ürün arayabilir, menüden bir ihtiyaç alanı seçebilir veya karar asistanına gidebilir. Ürün rehberinin ilk ekranında kontrol listesi ve riskler erişilebilir olmalı. Alışveriş sırasında bir adımda listeye dönülebilmeli.

Bu plan 5.000 aday konuyu kapsar. 4.823 ürün veya ürün grubu, 97 hizmet ve 80 dijital konu vardır. 5.000 ayrı sayfa açmak bir başarı ölçütü değildir. Aynı karara çıkan konuları tek rehberde toplayın.

- `main@95f98e2` içinde 140 rehber bulunuyor.
- `feat/urun-rehberleri@2b12356` içinde ayrıca akıllı telefon, tablet, elektrikli süpürge ve mikrodalga fırın hazır. Bu dördü yayına alınmadan 144 sayısı canlı siteyi temsil etmez.
- Sıradaki 1.065 öneri editoryal listedir. İlk 356 aday bu gruptan gelir. İlk 20 konu için somut deneme veya karşılaştırma görevi yazıldı. Diğer satırlarda odak çoğunlukla ürün ailesi düzeyindedir.
- 3.791 aday [Google Türkçe ürün sınıflandırmasının](https://www.google.com/basepages/producttype/taxonomy-with-ids.tr-TR.txt) 21 Eylül 2021 sürümündeki en alt sınıflardan seçildi. Kategori isimleri taslak terimlerdir. Yerel karşılığını, talebi ve ayrı rehber gerektirip gerektirmediğini inceleyin. Bunlar arama hacmi veya satış verisi değildir.

## Menü ve gezinme

Masaüstünde beş menü grubu, telefonda aynı sırada açılır başlıklar kullanın. Menü grupları sayfa üretmez. Örneğin **Ev ve mutfak → Mutfak ve gıda → Kahve ve çay → Türk kahvesi makinesi** yolunda ilk iki seçim konuyu daraltır, üçüncü seçim listeyi süzer, son seçim rehberi açar. Her mobil adımda geri dönüşte seçili filtreyi koruyun.

| Menü | Kategori | Alt grup | Yayında | Dalda | İlk 356 | Tüm plan |
|---|---|---:|---:|---:|---:|---:|
| Aile ve yaşam | Anne, bebek ve çocuk | 5 | 13 | 0 | 17 | 124 |
| Aile ve yaşam | Giyim ve aksesuar | 8 | 10 | 0 | 18 | 269 |
| Aile ve yaşam | Kişisel bakım | 4 | 0 | 0 | 12 | 230 |
| Aile ve yaşam | Evcil hayvan | 5 | 0 | 0 | 12 | 144 |
| Ev ve mutfak | Beyaz eşya ve ev | 9 | 9 | 1 | 33 | 275 |
| Ev ve mutfak | Mutfak ve gıda | 13 | 3 | 1 | 42 | 719 |
| Ev ve mutfak | Mobilya ve dekorasyon | 10 | 11 | 0 | 25 | 311 |
| Ev ve mutfak | Yapı ve bahçe | 9 | 1 | 0 | 18 | 630 |
| Hobi ve hizmetler | Hobi, oyun ve ofis | 8 | 1 | 0 | 18 | 532 |
| Hobi ve hizmetler | Hizmet seçimi | 3 | 10 | 0 | 10 | 63 |
| Teknoloji ve medya | Teknoloji | 15 | 20 | 2 | 58 | 380 |
| Teknoloji ve medya | Ses, müzik ve görüntü | 9 | 16 | 0 | 25 | 391 |
| Teknoloji ve medya | Dijital hizmetler | 3 | 3 | 0 | 6 | 80 |
| Ulaşım ve doğa | Araç ve ulaşım | 10 | 24 | 0 | 25 | 320 |
| Ulaşım ve doğa | Spor ve doğa | 12 | 12 | 0 | 25 | 487 |
| Ulaşım ve doğa | Seyahat | 2 | 7 | 0 | 12 | 45 |
| **Toplam** | **16** | **125** | **140** | **4** | **356** | **5.000** |

Sayılar planlanan gezinme düzenini gösterir. Mevcut on kategoriye mutfak, mobilya, kişisel bakım, evcil hayvan, yapı ve hizmet başlıkları eklenir. Her kategori yalnızca içeriği hazır olduğunda görünür. Ana sayfada tüm grupları açmak yerine seçilmiş ürünler, arama ve tüm kategoriler bağlantısı kalır.

## Adresler ve geçiş

| Katman | Örnek | Uygulama |
|---|---|---|
| Eski rehber | `/ev-yasam/espresso-makinesi-alirken/` | Aynı adres korunur. Mutfak menüsü aynı rehbere bağlanır. |
| Yeni kategori | `/mutfak-gida/` | Yayında yeterli rehber ve özgün giriş olduğunda açılır. |
| Alt grup | `/mutfak-gida/#kahve-ve-cay` | Sayfa içi bağlantı ve filtre. Ayrı HTML veya site haritası kaydı üretmez. |
| Yeni ürün | `/mutfak-gida/turk-kahvesi-makinesi-alirken/` | Taslak adres. Yazım ve kapsam kontrolünden sonra atanır. |
| Hizmet | `/hizmet-secimi/ogrenci-yurdu-secerken/` | Kullanıcının yaptığı eyleme göre fiil seçilir. |
| Karar merkezi | `/konu/klima/` | Rehber, ilgili araç ve kurulum kararını birleştirir. |
| Arama | `/arama/?q=kahve` | Mevcut noindex davranışı korunur. Filtre bağlantıları site haritasına girmez. |

1. `kategori` gezinme alanıdır. `adres` doluysa her zaman bu adresi kullanın. Eski slug ve yerel kontrol listesi anahtarını koruyun. Mobilyaya taşınan çalışma koltuğuna iki farklı kanonik adres açmayın.
2. `src/data/categories.ts` içinde yeni kategoriyi yalnız ilk rehberler onaylandığında etkinleştirin. `src/app/[category]/page.tsx` içindeki seçimleri rehber kimlikleriyle ilişkilendirin. `CategoryResults` bileşeninde alt grup filtresini ve sayfa içi bağlantıları birlikte uygulayın. Menü, arama, asistan ve kartlar aynı adres alanını kullansın.
3. `src/app/[category]/[slug]/page.tsx` ve `src/app/sitemap.ts` yalnız yayımlanmış kayıtlardan rota üretmeli. Plan dosyasını mevcut GUIDES dizisine eklemeyin. Statik çıktıda sayfa başına bir kanonik adres, gerçek değişiklik tarihi, doğru görsel ve görünür içerikle uyumlu yapılandırılmış veri kontrol edin.
4. `src/lib/search.ts` için kısa başlık, kategori, eş anlamlılar ve adres içeren küçük arama dizini oluşturun. Arama açıldığında yükleyin. Tam rehber metinlerini ana sayfanın tarayıcı paketine koymayın. Ürün adındaki Türkçe harfleri, yazım farklarını ve kısa sorguları sınayın.
5. Rehberleri kategori bazında ayrı veri dosyalarında tutun. Derleme öncesi adresleri, görsel yollarını, ilişkili rehberleri ve senaryo kimliklerini doğrulayın. Paylaşım görsellerini kırmızı bayraklar değişince yeniden üretin. Derleme süresi, çıktı boyutu ve yüklenen dosya sayısını her aşamada kaydedin.

## Hangi içeriği önce yazmalı?

İlk 20 aday günlük kullanım, karşılaştırmanın yararı ve mevcut rehberleri tamamlama önceliğiyle seçildi. Sonraki adaylar ürün aileleri arasında dağıtıldı. Son aşamalardaki sınıflandırma terimleri genel konulardan daha dar alanlara doğru sıralandı. Trafik tahmini yapılmadı. Eksik arama kayıtları ve Search Console verisi geldikçe sıralamayı değiştirin.

| Sıra | Konu | İlk görev |
|---:|---|---|
| 1 | Derin dondurucu | Çekmeceli ve sandık tipi arasında kapağın açılma alanını ve paket erişimini ölç. |
| 2 | Türk kahvesi makinesi | Bir turda fincan sayısını, taşma algılamayı ve cezvenin temizliğini dene. |
| 3 | Modem | Bağlantı türünü operatörle doğrula. Router rehberini kablosuz kapsama için bağla. |
| 4 | Tost makinesi | İki sandviçin kullanılabilir plakaya sığmasını ve menteşe açıklığını dene. |
| 5 | Saç kurutma makinesi | Difüzörü ve dar başlığı kutu listesiyle eşleştir. Ağırlığı kol hizasında dene. |
| 6 | Telefon şarj adaptörü | Telefonun desteklediği protokolü ve iki port doluyken güç paylaşımını karşılaştır. |
| 7 | Halı yıkama makinesi | Temiz ve kirli su tanklarını ayrı ölç. Koltuk başlığının pakete dahil olduğunu doğrula. |
| 8 | Oyun konsolu | Sahip olunan oyunların uyumunu ve iki yıllık oyun, kol ve üyelik giderini hesapla. |
| 9 | Filtre kahve makinesi | Tek kupa ile dolu sürahideki demlemeyi ve yedek sürahi bulunabilirliğini karşılaştır. |
| 10 | Elektrikli diş fırçası | Yedek başlığın tam kodunu ve yıllık maliyetini çıkar. Sağlık iddialarını uzmanla doğrula. |
| 11 | Blender seti | Çorba tenceresine erişim, küçük doğrayıcı hacmi ve yedek kavrama parçasını incele. |
| 12 | Soundbar | TV ses çıkışını, kumanda uyumunu ve ekran altındaki yüksekliği kontrol et. |
| 13 | Masaüstü bilgisayar | İş yüküne göre işlemci ve ekran kartı bütçesini ayır. Monitör dahil toplamı çıkar. |
| 14 | Yenilenmiş telefon | Yenileme belgesi, pil durumu ve satış sonrası sorumluluğu doğrula. İkinci elle karşılaştır. |
| 15 | Vantilatör | Yatak mesafesinde düşük kademe sesi, salınım alanı ve ızgara temizliğini dene. |
| 16 | Düdüklü tencere | Kullanılabilir dolum sınırını, ocak uyumunu ve yedek conta erişimini kılavuzdan doğrula. |
| 17 | Bluetooth hoparlör | Taşınabilirlik, kullanım sesinde pil süresi ve eşleştirme seçeneklerini karşılaştır. |
| 18 | Çay makinesi | Demlik ve alt haznenin net hacmini, damlatmayı ve kireç temizliğini dene. |
| 19 | Köşe koltuk | Sağ ve sol yönü odada işaretle. Modüllerin merdiven dönüşünden geçip geçmediğini ölç. |
| 20 | Kahve öğütücü | Demleme yöntemine göre ayar aralığını, öğütüm tutarlılığını ve içeride kalan kahveyi karşılaştır. |

| Aşama | Ek aday | Hedef toplam | Geçiş ölçütü |
|---|---:|---:|---|
| Hazır | 144 | 144 | Daldaki dört sayfa yayın ve adres kontrolünden geçti. |
| 1 | 356 | 500 | Önce 20 konuyu inceleyin. Benzer adayları birleştirirseniz sonraki gruptan uygun bir konuyu öne alın. |
| 2 | 500 | 1.000 | Sonuçsuz site içi aramaları ve eksik kategori kapsamını değerlendirin. |
| 3 | 1.500 | 2.500 | Yeni kategorinin dilini ve arama niyetini örnek kullanıcı sorgularıyla sınayın. |
| 4 | 2.500 | 5.000 | Dar terimlere ayrı içerik ancak yeterli kanıt ve ayrı karar ihtiyacı varsa açılır. |

## Editoryal karar

- **Birleştir.** Aynı alışveriş sorusuna, aynı testlere ve aynı risklere çıkan iki terim için tek rehber kullanın. Diğer adı arama eş anlamlılarına ekleyin. Kısa bir farklılık varsa alt başlık veya senaryo ekleyin.
- **Ayır.** Örneğin modem alırken operatör hattı ve bağlantı türü incelenir. Router seçiminde ev içi kapsama ve bağlantı sayısı öne çıkar. Her ikisinde de bağımsız denemeler ve satıcı soruları varsa birbirine bağlantı veren iki rehber anlamlıdır.
- **Beklet.** Etiket Türkiye’de anlaşılmıyorsa, kullanım amacı açık değilse veya güvenilir kaynak yoksa sayfa açmayın.
- **Doğrula.** Önerileri teknik belge, üretici kılavuzu veya yetkili kurum kaynaklarıyla sınayın. Sağlık, çocuk güvenliği, elektrik ve taşıt konularını uzman kontrolüne ayırın. Kişisel inceleme yapılmadan imza eklemeyin.
- **Yayınla.** Somut seçim örneği, kullanım senaryosu, kontrol listesi, yanlış tercih riski ve sorulacak sorular bulunmalı. Gerekli olmayan tekrarları çıkarın. Bağlı kuruluş bağlantılarını yalnız uygun ürünlerde açık beyanla kullanın. Hizmet, kiralama, ikinci el ve taşıtlarda mevcut dışlama kurallarını koruyun.
- **Ölç.** Yayından iki ila dört hafta sonra benzer dönemlerde gösterim, tıklama oranı, arama sorguları ve kontrol listesi kullanımını karşılaştırın. Kontrol listesi kullanımı için ölçüm eklenmediyse veri varmış gibi raporlamayın.

## Veri sözlüğü ve bakım

`envanter.json` bir planlama anlık görüntüsüdür. `kategoriler` dizisi menüyü ve alt grup kodlarını, `kayitlar` içerik adaylarını taşır. Birincil anahtar `id`, değişebilir öncelik `sira`, grup `asama`, kaynak durumu `durum` alanıdır. `nd-` rehber kimliğini, `ed-` editoryal anahtarı, `gt-` Google ürün sınıfı numarasını içerir. Sıralama değişse de bu kimlikleri koruyun. Adaylar için boş adres bilinçli bir tercihtir.

`yakin` alanı bir kapsam karşılaştırma önerisidir. Adlardan Türkçe karakter ve yaygın çoğul ekleri sadeleştirildi. Aynı kategorideki ortak sözcükler, sözcük kapsaması ve elle belirlenen eşleşmeler kullanıldı. 833 kayıtta inceleme önerisi var, bunların 54’ü ilk 356 içindedir. Benzerlik ilişkisi otomatik silme veya yönlendirme kararı vermez. İşaretsiz kayıtlar da editör kontrolünden geçer.

Kategoriler ve öncelikler değiştiğinde sayıları yeniden hesaplayın. Önizleme paneli dosyayı açarken ağ isteği yapmaz. İçindeki veri aynı tarihli JSON kopyasıdır. Panelde seçim indirmek kaynak dosyayı değiştirmez.
