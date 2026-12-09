/**
 * Amazon.com.tr arama bağlantıları — kapsam kuralı:
 * - Yalnız yayınlanmış "…-alirken" ürün rehberleri kapsanır.
 * - Kapsam dışı: slug'ı `ikinci-el-` ile başlayanlar; `-secerken`, `-yaptirirken`,
 *   `-kiralarken` ile bitenler; taşıt rehberleri (motosiklet-alirken, hibrit-otomobil-alirken);
 *   ucak-bileti-alirken, tur-paketi-alirken, ev-sarj-istasyonu-alirken,
 *   pvc-pencere-alirken, takim-elbise-alirken.
 * - Sorgular doğal Türkçe ürün adıdır; marka/model, fiyat veya indirim ifadesi içermez.
 * - Anahtar: src/data/guides.ts ve new-guides.ts'teki rehber slug'ı.
 */
export type AmazonSearch = { label: string; query: string };

const s = (label: string, query: string): AmazonSearch => ({ label, query });

export const AMAZON_SEARCHES: Record<string, AmazonSearch[]> = {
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
  'mesh-wifi-alirken': [s('Mesh Wi-Fi', 'mesh wifi sistemi'), s('Wi-Fi 6 mesh', 'wifi 6 mesh router'), s('Powerline adaptör', 'powerline adaptör')],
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
  'kurutma-makinesi-alirken': [s('Kurutma makinesi', 'kurutma makinesi'), s('Isı pompalı kurutma makinesi', 'ısı pompalı kurutma makinesi')],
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
  'bahce-mobilyasi-alirken': [s('Bahçe mobilyası', 'bahçe mobilyası'), s('Bahçe oturma takımı', 'bahçe oturma takımı'), s('Koruma kılıfı', 'bahçe mobilyası koruma kılıfı')]
};

export function getAmazonSearches(slug: string): AmazonSearch[] {
  return AMAZON_SEARCHES[slug] ?? [];
}
