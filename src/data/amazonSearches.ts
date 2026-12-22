/**
 * Amazon.com.tr arama bağlantıları — kapsam kuralı:
 * - Yalnız yayınlanmış "…-alirken" ürün rehberleri kapsanır.
 * - Kapsam dışı: slug'ı `ikinci-el-` ile başlayanlar; `-secerken`, `-yaptirirken`,
 *   `-kiralarken` ile bitenler; taşıt rehberleri (motosiklet-alirken, hibrit-otomobil-alirken);
 *   ucak-bileti-alirken, tur-paketi-alirken, ev-sarj-istasyonu-alirken,
 *   pvc-pencere-alirken, takim-elbise-alirken.
 * - Sorgular doğal Türkçe ürün adıdır; marka/model, fiyat veya indirim ifadesi içermez.
 * - Anahtar: src/data/guides.ts ve essentials.ts'teki rehber slug'ı.
 */
export type AmazonSearch = { label: string; query: string };

const s = (label: string, query: string): AmazonSearch => ({ label, query });

export const AMAZON_SEARCHES: Record<string, AmazonSearch[]> = {
  'basili-kitap-alirken': [s('Basılı Kitap', 'kitap')],
  'kutu-oyunu-alirken': [s('Kutu Oyunu', 'kutu oyunu')],
  'yapboz-alirken': [s('Yapboz', 'yapboz')],
  'ajanda-alirken': [s('Ajanda', 'ajanda')],
  'oyun-konsolu-alirken': [s('Oyun Konsolu', 'oyun konsolu')],
  'sac-kurutma-makinesi-alirken': [s('Saç Kurutma Makinesi', 'saç kurutma makinesi')],
  'tiras-makinesi-alirken': [s('Tıraş Makinesi', 'tıraş makinesi')],
  'kopek-yatagi-alirken': [s('Köpek Yatağı', 'köpek yatağı')],
  'kedi-tirmalama-tahtasi-alirken': [s('Kedi Tırmalama Tahtası', 'kedi tırmalama tahtası')],
  'serit-metre-alirken': [s('Şerit Metre', 'şerit metre')],
  'akilli-telefon-alirken': [s('Akıllı telefon', 'akıllı cep telefonu')],
  'tablet-alirken': [s('Tablet', 'tablet bilgisayar'), s('Kalemli tablet', 'kalemli tablet')],
  'elektrikli-supurge-alirken': [s('Torbalı süpürge', 'toz torbalı elektrikli süpürge'), s('Torbasız süpürge', 'torbasız elektrikli süpürge')],
  'mikrodalga-firin-alirken': [s('Mikrodalga fırın', 'mikrodalga fırın')],
  'laptop-alirken': [s('Laptop', 'dizüstü bilgisayar'), s('Oyun laptopu', 'oyun laptopu'), s('Ofis laptopu', 'ofis dizüstü bilgisayar')],
  'televizyon-alirken': [s('Televizyon', 'televizyon'), s('OLED televizyon', 'oled televizyon'), s('Televizyon askı aparatı', 'televizyon duvar askı aparatı')],
  'guvenlik-kamerasi-alirken': [s('Güvenlik kamerası', 'güvenlik kamerası'), s('Wi-Fi ev kamerası', 'wifi ip kamera'), s('Dış mekan kamerası', 'dış mekan güvenlik kamerası')],
  'powerbank-alirken': [s('Powerbank', 'powerbank'), s('Hızlı şarj powerbank', 'hızlı şarj powerbank 20000 mah'), s('Laptop destekli powerbank', 'usb-c pd powerbank laptop')],
  'motosiklet-kaski-alirken': [s('Motosiklet kaskı', 'motosiklet kaskı'), s('Full face kask', 'full face kask'), s('Kask interkom', 'motosiklet kask interkom')],
  'klima-alirken': [s('Klima', 'klima'), s('Inverter klima', 'inverter klima'), s('Taşınabilir klima', 'portatif klima')],
  'robot-supurge-alirken': [s('Robot süpürge', 'robot süpürge'), s('Paspaslı robot süpürge', 'paspaslı robot süpürge'), s('Robot süpürge yedek parça', 'robot süpürge yedek fırça filtre')],
  'calisma-koltugu-alirken': [s('Çalışma koltuğu', 'çalışma koltuğu'), s('Ergonomik koltuk', 'ergonomik ofis koltuğu'), s('Oyuncu koltuğu', 'oyuncu koltuğu')],
  'bebek-arabasi-alirken': [s('Bebek arabası', 'bebek arabası'), s('Çift yönlü bebek arabası', 'çift yönlü bebek arabası'), s('Katlanabilir puset', 'katlanabilir puset')],
  'oto-koltugu-alirken': [s('Oto koltuğu', 'bebek oto koltuğu'), s('Isofix oto koltuğu', 'isofix oto koltuğu'), s('Yükseltici koltuk', 'çocuk yükseltici oto koltuğu')],
  'bebek-bezi-alirken': [s('Bebek bezi', 'bebek bezi'), s('Hassas ciltler için bez', 'hassas cilt bebek bezi'), s('Islak mendil', 'bebek ıslak mendil')],
  'kaykay-alirken': [s('Kaykay', 'kaykay'), s('Başlangıç kaykayı', 'yeni başlayanlar için kaykay'), s('Kaykay koruyucu seti', 'kaykay kask dirsek dizlik seti')],
  'kamp-cadiri-alirken': [s('Kamp çadırı', 'kamp çadırı'), s('2 kişilik çadır', '2 kişilik kamp çadırı'), s('Uyku tulumu', 'uyku tulumu')],
  'mikrofon-alirken': [s('Mikrofon', 'mikrofon'), s('USB mikrofon', 'usb mikrofon'), s('Podcast mikrofonu', 'podcast mikrofonu')],
  'ses-karti-alirken': [s('Ses kartı', 'harici ses kartı'), s('USB ses kartı', 'usb ses kartı arayüzü'), s('XLR girişli ses kartı', 'xlr girişli ses kartı')],
  'monitor-alirken': [s('Monitör', 'bilgisayar monitörü'), s('27 inç monitör', '27 inç monitör'), s('Monitör standı', 'monitör standı')],
  'oyuncu-monitoru-alirken': [s('Oyuncu monitörü', 'oyuncu monitörü'), s('144 Hz monitör', '144 hz monitör'), s('Kavisli oyuncu monitörü', 'kavisli oyuncu monitörü')],
  'e-kitap-okuyucu-alirken': [s('E-kitap okuyucu', 'e-kitap okuyucu'), s('E-kitap kılıfı', 'e-kitap okuyucu kılıfı')],
  'akilli-saat-alirken': [s('Akıllı saat', 'akıllı saat'), s('GPS spor saati', 'gps spor saati'), s('Akıllı bileklik', 'akıllı bileklik')],
  'wifi-router-alirken': [s('Wi-Fi router', 'wifi router'), s('Wi-Fi 6 router', 'wifi 6 router'), s('Sinyal güçlendirici', 'wifi sinyal güçlendirici')],
  'mesh-wifi-alirken': [s('Mesh Wi-Fi', 'mesh wifi sistemi'), s('Wi-Fi 6 mesh', 'wifi 6 mesh router')],
  'yazici-alirken': [s('Yazıcı', 'yazıcı'), s('Lazer yazıcı', 'lazer yazıcı'), s('Tanklı yazıcı', 'tanklı yazıcı')],
  'harici-ssd-alirken': [s('Harici SSD', 'harici ssd'), s('Taşınabilir SSD', 'taşınabilir ssd 1tb'), s('NVMe SSD kutusu', 'nvme ssd kutusu')],
  'usb-c-hub-alirken': [s('USB-C hub', 'usb-c hub'), s('HDMI çıkışlı hub', 'usb-c hdmi çoklayıcı'), s('Dock istasyonu', 'usb-c dock istasyonu')],
  'kulaklik-alirken': [s('Kulaklık', 'kulaklık'), s('Kablosuz kulaklık', 'bluetooth kulaklık'), s('Gürültü engelleyici kulaklık', 'aktif gürültü engelleme kulaklık')],
  'kablosuz-mikrofon-alirken': [s('Kablosuz mikrofon', 'kablosuz mikrofon'), s('Yaka mikrofonu', 'kablosuz yaka mikrofonu'), s('Telefon için mikrofon', 'telefon kablosuz mikrofon')],
  'podcast-mikseri-alirken': [s('Podcast mikseri', 'podcast mikseri'), s('Ses mikseri', 'ses mikseri'), s('USB mikser', 'usb ses mikseri')],
  'midi-klavye-alirken': [s('MIDI klavye', 'midi klavye'), s('49 tuşlu MIDI klavye', '49 tuşlu midi klavye'), s('Pad kontrolcü', 'midi pad kontrolcü')],
  'kamera-alirken': [s('Kamera', 'dijital kamera'), s('Aynasız kamera', 'aynasız fotoğraf makinesi'), s('Aksiyon kamerası', 'aksiyon kamerası')],
  'tripod-alirken': [s('Tripod', 'tripod'), s('Telefon tripodu', 'telefon tripodu'), s('Kamera tripodu', 'kamera tripodu')],
  'video-isigi-alirken': [s('Video ışığı', 'video ışığı'), s('LED panel ışık', 'led panel video ışığı'), s('Halka ışık', 'halka ışık')],
  'teleprompter-alirken': [s('Teleprompter', 'teleprompter'), s('Telefon teleprompter', 'telefon teleprompter')],
  'camasir-makinesi-alirken': [s('Çamaşır makinesi', 'çamaşır makinesi'), s('9 kg çamaşır makinesi', '9 kg çamaşır makinesi'), s('Kurutmalı çamaşır makinesi', 'kurutmalı çamaşır makinesi')],
  'kurutma-makinesi-alirken': [s('Kurutma makinesi', 'çamaşır kurutma makinesi'), s('Isı pompalı kurutma makinesi', 'ısı pompalı kurutma makinesi')],
  'bulasik-makinesi-alirken': [s('Bulaşık makinesi', 'bulaşık makinesi'), s('Ankastre bulaşık makinesi', 'ankastre bulaşık makinesi'), s('Bulaşık makinesi tableti', 'bulaşık makinesi tableti')],
  'buzdolabi-alirken': [s('Buzdolabı', 'buzdolabı'), s('No-frost buzdolabı', 'no frost buzdolabı'), s('Gardırop tipi buzdolabı', 'gardırop tipi buzdolabı')],
  'airfryer-alirken': [s('Airfryer', 'airfryer'), s('Çift hazneli airfryer', 'çift hazneli airfryer'), s('Airfryer aksesuarı', 'airfryer pişirme kağıdı aksesuar')],
  'espresso-makinesi-alirken': [s('Espresso makinesi', 'espresso makinesi'), s('Kahve değirmeni', 'kahve değirmeni'), s('Tamper seti', 'espresso tamper seti')],
  'dikey-supurge-alirken': [s('Dikey süpürge', 'dikey süpürge'), s('Kablosuz süpürge', 'kablosuz şarjlı süpürge'), s('Süpürge filtresi', 'dikey süpürge yedek filtre')],
  'hava-temizleyici-alirken': [s('Hava temizleyici', 'hava temizleyici'), s('HEPA filtreli cihaz', 'hepa filtreli hava temizleyici'), s('Nem ölçer', 'higrometre nem ölçer')],
  'su-aritma-cihazi-alirken': [s('Su arıtma cihazı', 'su arıtma cihazı'), s('Arıtma filtre seti', 'su arıtma filtre seti'), s('Tezgah üstü arıtma', 'tezgah üstü su arıtma')],
  'ankastre-firin-alirken': [s('Ankastre fırın', 'ankastre fırın'), s('Ankastre ocak', 'ankastre ocak'), s('Fırın tepsisi', 'ankastre fırın tepsisi')],
  'yatak-alirken': [s('Yatak', 'yatak'), s('Ortopedik yatak', 'ortopedik yatak'), s('Yatak koruyucu', 'sıvı geçirmez yatak koruyucu')],
  'koltuk-alirken': [s('Koltuk', 'koltuk takımı'), s('Köşe koltuk', 'köşe koltuk'), s('Koltuk örtüsü', 'koltuk örtüsü')],
  'yemek-masasi-alirken': [s('Yemek masası', 'yemek masası'), s('Açılır yemek masası', 'açılır yemek masası'), s('Yemek masası sandalyesi', 'yemek masası sandalyesi')],
  'gardirop-alirken': [s('Gardırop', 'gardırop'), s('Sürgülü gardırop', 'sürgülü kapaklı gardırop'), s('Gardırop düzenleyici', 'gardırop düzenleyici')],
  'calisma-masasi-alirken': [s('Çalışma masası', 'çalışma masası'), s('Yüksekliği ayarlanabilir masa', 'yüksekliği ayarlanabilir çalışma masası'), s('Kablo düzenleyici', 'masa altı kablo düzenleyici')],
  'yastik-alirken': [s('Yastık', 'yastık'), s('Visco yastık', 'visco yastık'), s('Boyun yastığı', 'ortopedik boyun yastığı')],
  'perde-alirken': [s('Perde', 'perde'), s('Karartma perde', 'karartma perde'), s('Perde rayı', 'perde rayı')],
  'hali-alirken': [s('Halı', 'halı'), s('Yıkanabilir halı', 'yıkanabilir halı'), s('Halı altlığı', 'kaymaz halı altlığı')],
  'avize-alirken': [s('Avize', 'avize'), s('LED avize', 'led avize'), s('Sarkıt avize', 'sarkıt avize')],
  'bahce-mobilyasi-alirken': [s('Bahçe mobilyası', 'bahçe mobilyası'), s('Bahçe oturma takımı', 'bahçe oturma takımı'), s('Koruma kılıfı', 'bahçe mobilyası koruma kılıfı')],

  // Otomobil, motosiklet ve mikromobilite ürünleri
  'otomobil-lastigi-alirken': [s('Oto lastiği', 'oto lastiği'), s('Kış lastiği', 'kış lastiği'), s('4 mevsim lastik', 'dört mevsim lastik')],
  'arac-akusu-alirken': [s('Araç aküsü', 'araç aküsü'), s('Akü test cihazı', 'akü test cihazı')],
  'arac-kamerasi-alirken': [s('Araç kamerası', 'araç kamerası'), s('Ön-arka araç kamerası', 'ön arka araç kamerası')],
  'elektrikli-scooter-alirken': [s('Elektrikli scooter', 'elektrikli scooter'), s('Scooter kaskı', 'scooter kaskı')],
  'bisiklet-alirken': [s('Bisiklet', 'bisiklet'), s('Dağ bisikleti', 'dağ bisikleti'), s('Bisiklet kaskı', 'bisiklet kaskı')],
  'tavan-bagaji-alirken': [s('Tavan bagajı', 'araç tavan bagajı'), s('Tavan barı', 'araç tavan barı')],
  'aku-takviye-cihazi-alirken': [s('Akü takviye cihazı', 'akü takviye cihazı'), s('Akü takviye kablosu', 'akü takviye kablosu')],
  'arac-kompresoru-alirken': [s('Araç kompresörü', 'araç hava kompresörü'), s('Şarjlı lastik şişirme', 'şarjlı lastik şişirme pompası')],
  'arac-brandasi-alirken': [s('Araç brandası', 'araç brandası'), s('Dolu brandası', 'dolu koruma brandası')],
  'elektrikli-bisiklet-alirken': [s('Elektrikli bisiklet', 'elektrikli bisiklet'), s('Katlanır elektrikli bisiklet', 'katlanır elektrikli bisiklet')],
  'motosiklet-lastigi-alirken': [s('Motosiklet lastiği', 'motosiklet lastiği'), s('Scooter lastiği', 'scooter lastiği')],
  'motosiklet-interkomu-alirken': [s('Motosiklet interkomu', 'motosiklet interkom'), s('Kask kulaklığı', 'motosiklet kask kulaklık')],
  'motosiklet-montu-alirken': [s('Motosiklet montu', 'motosiklet montu'), s('Korumalı mont', 'korumalı motosiklet montu')],
  'motosiklet-eldiveni-alirken': [s('Motosiklet eldiveni', 'motosiklet eldiveni'), s('Kışlık motosiklet eldiveni', 'kışlık motosiklet eldiveni')],
  'motosiklet-botu-alirken': [s('Motosiklet botu', 'motosiklet botu'), s('Motosiklet ayakkabısı', 'motosiklet ayakkabısı')],
  'motosiklet-kilidi-alirken': [s('Motosiklet kilidi', 'motosiklet kilidi'), s('Disk kilidi', 'motosiklet disk kilidi'), s('Zincir kilit', 'motosiklet zincir kilit')],
  'motosiklet-topcase-alirken': [s('Topcase', 'motosiklet topcase'), s('Motosiklet yan çanta', 'motosiklet yan çanta')],

  // Teknoloji ve creator
  'projeksiyon-cihazi-alirken': [s('Projeksiyon cihazı', 'projeksiyon cihazı'), s('Projeksiyon perdesi', 'projeksiyon perdesi')],
  'studyo-monitoru-alirken': [s('Stüdyo monitörü', 'stüdyo monitörü hoparlör'), s('Monitör izolasyon pedi', 'stüdyo monitör izolasyon pedi')],
  'kamera-lensi-alirken': [s('Kamera lensi', 'kamera lensi'), s('Sabit odaklı lens', 'sabit odaklı lens'), s('Lens filtresi', 'uv lens filtresi')],

  // Anne-bebek
  'bebek-besigi-alirken': [s('Bebek beşiği', 'bebek beşiği'), s('Anne yanı beşik', 'anne yanı beşik')],
  'bebek-yatagi-alirken': [s('Bebek yatağı', 'bebek yatağı'), s('Sıvı geçirmez alez', 'bebek sıvı geçirmez alez')],
  'mama-sandalyesi-alirken': [s('Mama sandalyesi', 'mama sandalyesi'), s('Portatif mama sandalyesi', 'portatif mama sandalyesi')],
  'bebek-tasiyici-alirken': [s('Bebek taşıyıcı', 'ergonomik bebek taşıyıcı'), s('Bebek sling', 'bebek sling')],
  'biberon-alirken': [s('Biberon', 'biberon'), s('Biberon emziği', 'biberon emziği'), s('Biberon sterilizatörü', 'biberon sterilizatörü')],
  'gogus-pompasi-alirken': [s('Göğüs pompası', 'elektrikli göğüs pompası'), s('Süt saklama poşeti', 'anne sütü saklama poşeti')],
  'bebek-telsizi-alirken': [s('Bebek telsizi', 'bebek telsizi'), s('Kameralı bebek telsizi', 'kameralı bebek telsizi')],
  'park-yatak-alirken': [s('Park yatak', 'park yatak')],
  'bebek-bakim-cantasi-alirken': [s('Bebek bakım çantası', 'bebek bakım çantası'), s('Sırt tipi bakım çantası', 'sırt tipi bebek bakım çantası')],
  'bebek-kuveti-alirken': [s('Bebek küveti', 'bebek küveti'), s('Banyo termometresi', 'bebek banyo termometresi')],

  // Giyim ve aksesuar
  'kosu-ayakkabisi-alirken': [s('Koşu ayakkabısı', 'koşu ayakkabısı'), s('Koşu çorabı', 'koşu çorabı')],
  'trekking-ayakkabisi-alirken': [s('Trekking ayakkabısı', 'trekking ayakkabısı'), s('Su geçirmez bot', 'su geçirmez trekking botu')],
  'kislik-mont-alirken': [s('Kışlık mont', 'kışlık mont'), s('Kaz tüyü mont', 'kaz tüyü mont')],
  'yagmurluk-alirken': [s('Yağmurluk', 'yağmurluk'), s('Su geçirmez ceket', 'su geçirmez ceket')],
  'kot-pantolon-alirken': [s('Kot pantolon', 'kot pantolon'), s('Esnek kot pantolon', 'likralı kot pantolon')],
  'gunes-gozlugu-alirken': [s('Güneş gözlüğü', 'güneş gözlüğü'), s('Polarize güneş gözlüğü', 'polarize güneş gözlüğü')],
  'sirt-cantasi-alirken': [s('Sırt çantası', 'sırt çantası'), s('Laptop sırt çantası', 'laptop sırt çantası')],
  'deri-canta-alirken': [s('Deri çanta', 'hakiki deri çanta'), s('Deri bakım kremi', 'deri bakım kremi')],
  'valiz-alirken': [s('Valiz', 'valiz'), s('Kabin boy valiz', 'kabin boy valiz'), s('Valiz tartısı', 'dijital valiz tartısı')],

  // Spor ve outdoor
  'paten-alirken': [s('Paten', 'paten'), s('Paten koruyucu set', 'paten koruyucu set')],
  'sup-board-alirken': [s('SUP board', 'sup board'), s('SUP kürek', 'sup kürek')],
  'uyku-tulumu-alirken': [s('Uyku tulumu', 'uyku tulumu'), s('Kışlık uyku tulumu', 'kışlık uyku tulumu')],
  'kamp-mati-alirken': [s('Kamp matı', 'kamp matı'), s('Şişme kamp matı', 'şişme kamp matı')],
  'kamp-ocagi-alirken': [s('Kamp ocağı', 'kamp ocağı'), s('Kamp gaz kartuşu', 'kamp gaz kartuşu')],
  'trekking-batonlari-alirken': [s('Trekking batonu', 'trekking batonu'), s('Katlanır baton', 'katlanır trekking batonu')],
  'kafa-lambasi-alirken': [s('Kafa lambası', 'kafa lambası'), s('Şarjlı kafa lambası', 'şarjlı kafa lambası')],
  'olta-alirken': [s('Olta takımı', 'olta takımı'), s('Olta makinesi', 'olta makinesi')],
  'durbin-alirken': [s('Dürbün', 'dürbün'), s('Kompakt dürbün', 'kompakt dürbün')],
  'teleskop-alirken': [s('Teleskop', 'teleskop'), s('Teleskop göz merceği', 'teleskop göz merceği')]
};

export function getAmazonSearches(slug: string): AmazonSearch[] {
  if (exclusionReason(slug) || !Object.hasOwn(AMAZON_SEARCHES, slug)) return [];
  return AMAZON_SEARCHES[slug];
}

// Kural sırası önemlidir. Kapsam dışı rehbere yanlışlıkla sorgu eklense bile yayımlanmaz.
const excluded = new Set([
  'motosiklet-alirken', 'hibrit-otomobil-alirken', 'ucak-bileti-alirken',
  'tur-paketi-alirken', 'ev-sarj-istasyonu-alirken', 'pvc-pencere-alirken',
  'takim-elbise-alirken'
]);

export function exclusionReason(slug: string): string | null {
  if (slug.startsWith('ikinci-el-') || slug.startsWith('2-el-')) return 'İkinci el';
  if (!slug.endsWith('-alirken')) return 'Hizmet, kiralama veya seçim';
  if (excluded.has(slug) || /^(?:.*-)?(?:otomobil|araba|motosiklet|minibus|kamyonet|karavan|pikap|panelvan)-alirken$/.test(slug)) {
    return 'Taşıt veya editoryal istisna';
  }
  return null;
}

export function getGiftSearch(slug: string, query?: string): AmazonSearch | undefined {
  if (!query) return;
  return getAmazonSearches(slug).find(item => item.query === query);
}
