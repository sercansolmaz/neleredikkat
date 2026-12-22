/**
 * Arama sonucu (SERP) başlık/açıklama iyileştirmeleri.
 * Kaynak: Search Console, 9 Eyl – 7 Ara 2026. İlk sayfada görünüp tıklanmayan
 * ya da yüksek gösterimli rehberler. Sayfadaki H1 değişmez; yalnız <title>,
 * meta description ve OG/Twitter metinleri bu değerleri kullanır.
 * Başlıklar şablonla " | Nelere Dikkat" alır: ~55 karakteri geçmesin.
 */
export const SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  'buzdolabi-alirken': {
    title: 'Buzdolabı Alırken Dikkat: dB, No-Frost, Enerji (2026)',
    description:
      'Açık mutfakta kaç desibel sessiz sayılır, No-Frost mu statik mi, hangi hacim yeter? Kapıdan geçmeyen cihaz dahil 3 kırmızı bayrak ve kontrol listesi.'
  },
  'hava-temizleyici-alirken': {
    title: 'Hava Temizleyici Alırken: CADR ve m² Tuzağı (2026)',
    description:
      'Kutudaki 60 m² çoğu zaman en gürültülü mod içindir. CADR değerini oda ölçüne göre oku, HEPA sınıfını ve filtre maliyetini kontrol et.'
  },
  'aku-takviye-cihazi-alirken': {
    title: 'Akü Takviye Cihazı Alırken: Peak Amper Tuzağı',
    description:
      'Kutudaki peak amper değeri marş gücünü göstermez. Motor hacmine göre doğru akımı, koruma devrelerini ve kışın saklama kuralını öğren.'
  },
  'bulasik-makinesi-alirken': {
    title: 'Bulaşık Makinesi Alırken: Kurset, Ses ve Kurutma',
    description:
      'Kaç kurset yeter, yarım yük ve sessiz program gerçekten işe yarar mı? Abartılan kapasite ve belirsiz kurutma performansına karşı kontrol listesi.'
  },
  'kurutma-makinesi-alirken': {
    title: 'Kurutma Makinesi Kaç kg Olmalı? Isı Pompası ve Kapasite',
    description:
      'Isı pompalı, kondenserli ve havalandırmalı modellerin elektrik farkı, kaç kg yeter, nem sensörü neden şart? Alım öncesi kontrol listesi.'
  },
  'oto-koltugu-alirken': {
    title: 'Oto Koltuğu Seçimi – ADAC Puanı Nasıl Okunur?',
    description:
      'ADAC çarpışma testi puanı nasıl okunur, i-Size neden önemli, arkaya dönük ne kadar kullanılmalı? İkinci el koltuk riskiyle birlikte kontrol listesi.'
  },
  'monitor-alirken': {
    title: 'Monitör Alırken Dikkat: Panel, Hz, Parlaklık (2026)',
    description:
      'IPS mi VA mı, kaç inçte hangi çözünürlük, 200 nits neden az? Yazılımsal Hz iddiaları ve DisplayPort eksikliği dahil kontrol listesi.'
  },
  'mesh-wifi-alirken': {
    title: 'Mesh Wi-Fi Alırken: Üçlü Bant ve Repeater Farkı',
    description:
      'Repeater mesh diye satılabilir. Kaç ünite gerekir, üçlü bant backhaul neden önemli, bulut aboneliği şart mı? Evine göre kontrol listesi.'
  },
  'ankastre-firin-alirken': {
    title: 'Ankastre Fırın Alırken: Niş Ölçüsü ve Buhar Tuzağı',
    description:
      'Niş ölçüsü doğrulanmadan alınan fırın dolaba girmez. Isı dağılımı, gerçek buhar desteği, temizlik sistemi ve cam sayısı için kontrol listesi.'
  },
  'yagmurluk-alirken': {
    title: 'Yağmurluk Alırken: Su Kolonu, Nefes ve Dikiş',
    description:
      'Kaç mm su kolonu yeter, nefes değeri neden önemli, bantlı dikiş nasıl anlaşılır? Ucuz kaplama modellere karşı kontrol listesi.'
  },
  'paten-alirken': {
    title: 'Paten Numarası ve Tekerlek Boyu Nasıl Seçilir?',
    description:
      'Büyüyen ayarlı patenler yanlış ayarlanabilir. Bot sertliği, tekerlek çapı ve sertliği, ABEC rulman ve fren için yaşa göre kontrol listesi.'
  },
  'yazici-alirken': {
    title: 'Yazıcı Alırken: Sayfa Maliyeti, Tanklı mı Lazer mi?',
    description:
      'Ucuz yazıcının kartuşu pahalıya gelir. Sayfa başı maliyet, bölge kilitli kartuş ve başlangıç kartuşu tuzağına karşı kontrol listesi.'
  },
  'televizyon-alirken': {
    title: 'TV Alırken Nelere Dikkat Edilmeli? Ekran Türü ve Boyutu',
    description:
      'Oturma mesafene göre kaç inç TV almalısın, OLED mi Mini-LED mi, gerçek 120 Hz nasıl anlaşılır? Ekran boyutu hesaplayıcısı ve kontrol listesi.'
  },
  'yastik-alirken': {
    title: 'Uyku Pozisyonuna Göre Yastık Nasıl Seçilir?',
    description: 'Yan, sırtüstü veya yüzüstü yatarken hangi yastık yüksekliği uygun? Dolgu, sertlik ve yatak yapısına göre seçenekleri karşılaştır.'
  },
  'laptop-alirken': {
    title: 'Laptop Alırken Nelere Dikkat Edilmeli? (2026)',
    description:
      'Lehimli 8 GB RAM, sönük ekran ve tek fanlı soğutma: laptop alırken en sık yapılan 3 hata. Kullanım amacına göre işlemci, RAM ve ekran kriterleri.'
  }
};

export function getSeoOverride(slug: string) {
  return SEO_OVERRIDES[slug];
}
