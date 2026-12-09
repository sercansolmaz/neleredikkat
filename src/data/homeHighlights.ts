// Ana sayfa vitrin verisi. guides.ts'i import etmez (client bileşenler getSeasonForMonth'u içe aktarır).

export type HookCard = { guideSlug: string; headline: string; teaser: string };

export const HOOK_CARDS: HookCard[] = [
  {
    guideSlug: 'ikinci-el-araba-alirken',
    headline: 'Ekspertizi satıcı mı seçti? Raporu iki kez düşün',
    teaser: 'Anlaşmalı ekspertiz ve kapatılmış airbag: ikinci el arabada en pahalıya patlayan iki tuzak.'
  },
  {
    guideSlug: 'klima-alirken',
    headline: 'Ucuz klima faturada pahalıya patlayabilir',
    teaser: 'On-off klima kompresörü sürekli yeniden başlatır. Inverter farkını ve doğru BTU\'yu gör.'
  },
  {
    guideSlug: 'ev-kiralarken',
    headline: 'Boş tahliye taahhütnamesine imza atma',
    teaser: 'Taze boyanın altındaki küf ve tarihsiz taahhüt: sözleşmeden önce bakılacaklar.'
  },
  {
    guideSlug: 'ikinci-el-iphone-alirken',
    headline: 'Face ID çalışmıyorsa ekran değişmiş olabilir',
    teaser: 'Yan sanayi parça ve kayıt süresi: ikinci el iPhone\'da 10 dakikalık kontrol.'
  },
  {
    guideSlug: 'powerbank-alirken',
    headline: '50.000 mAh yazan ucuz powerbank\'e güvenme',
    teaser: 'Abartılı kapasite iddiası, yangın riski taşıyan sahte hücrelerin işareti olabilir.'
  },
  {
    guideSlug: 'oto-koltugu-alirken',
    headline: 'Oto koltuğu neden ikinci el alınmaz?',
    teaser: 'Kaza görmüş koltuktaki mikro çatlaklar gözle görülmez. Doğru koltuğun kriterleri.'
  },
  {
    guideSlug: 'espresso-makinesi-alirken',
    headline: '20 bar yazması daha iyi kahve demek değil',
    teaser: 'Espresso standardı 9 bar. Pazarlama rakamlarını ayıklayıp doğru makineyi seç.'
  },
  {
    guideSlug: 'hava-temizleyici-alirken',
    headline: 'CADR değeri yazmayan cihaza dikkat',
    teaser: '60 m² iddiası çoğu zaman en gürültülü mod için. Gerçek kapasiteyi okumayı öğren.'
  },
  {
    guideSlug: 'otomobil-lastigi-alirken',
    headline: 'Kampanyalı lastiğin üretim tarihine bak',
    teaser: 'Uzun süre bekleyen lastik sertleşir. DOT kodunu okumak 5 saniye sürer.'
  },
  {
    guideSlug: 'televizyon-alirken',
    headline: 'Kutuda 120 Hz yazıyor, panel 60 Hz olabilir',
    teaser: 'Yazılımsal yenileme hızı ve OLED yansıması: TV alırken atlanan iki nokta.'
  },
  {
    guideSlug: 'mikrofon-alirken',
    headline: 'Pahalı mikrofon kötü odada daha kötü çalar',
    teaser: 'Yalıtımsız odada kondenser her sesi toplar. Odana uygun mikrofonu seç.'
  },
  {
    guideSlug: 'valiz-alirken',
    headline: '"Kabin boy" valiz kapıda ek ücret çıkarabilir',
    teaser: 'Tekerlek ve kol dahil ölçü sınırı aşabilir. Valiz alırken bakılacak ölçüler.'
  }
];

export type SeasonKey = 'kis' | 'ilkbahar' | 'yaz' | 'sonbahar';

export const SEASONS: Record<SeasonKey, { title: string; months: number[]; guideSlugs: string[] }> = {
  kis: {
    title: 'Kışa hazırlık',
    months: [11, 0, 1],
    guideSlugs: [
      'kislik-mont-alirken',
      'otomobil-lastigi-alirken',
      'hava-temizleyici-alirken',
      'arac-akusu-alirken',
      'aku-takviye-cihazi-alirken',
      'kurutma-makinesi-alirken'
    ]
  },
  ilkbahar: {
    title: 'Bahar planları',
    months: [2, 3, 4],
    guideSlugs: [
      'klima-alirken',
      'bisiklet-alirken',
      'kamp-cadiri-alirken',
      'elektrikli-scooter-alirken',
      'robot-supurge-alirken',
      'ev-kiralarken'
    ]
  },
  yaz: {
    title: 'Yaz ve tatil',
    months: [5, 6, 7],
    guideSlugs: [
      'klima-alirken',
      'valiz-alirken',
      'otel-secerken',
      'arac-kiralarken',
      'gunes-gozlugu-alirken',
      'sup-board-alirken'
    ]
  },
  sonbahar: {
    title: 'Okul ve iş dönemi',
    months: [8, 9, 10],
    guideSlugs: [
      'laptop-alirken',
      'sirt-cantasi-alirken',
      'calisma-masasi-alirken',
      'calisma-koltugu-alirken',
      'yagmurluk-alirken',
      'ev-kiralarken'
    ]
  }
};

export const EXAMPLE_SEARCHES: { label: string; guideSlug: string }[] = [
  { label: 'ikinci el araba', guideSlug: 'ikinci-el-araba-alirken' },
  { label: 'klima', guideSlug: 'klima-alirken' },
  { label: 'ev kiralama', guideSlug: 'ev-kiralarken' },
  { label: 'laptop', guideSlug: 'laptop-alirken' },
  { label: 'bebek arabası', guideSlug: 'bebek-arabasi-alirken' },
  { label: 'kışlık mont', guideSlug: 'kislik-mont-alirken' },
  { label: 'robot süpürge', guideSlug: 'robot-supurge-alirken' },
  { label: 'nakliyat firması', guideSlug: 'nakliyat-firmasi-secerken' }
];

/** month0: 0 = Ocak */
export function getSeasonForMonth(month0: number): SeasonKey {
  const keys = Object.keys(SEASONS) as SeasonKey[];
  return keys.find(k => SEASONS[k].months.includes(month0)) ?? 'kis';
}
