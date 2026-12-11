/**
 * Yılbaşı hediye rehberi verisi.
 * Her öneri mevcut bir rehbere bağlanır (guideSlug); hediyeyi alırken kontrol
 * edilecek tek kritik nokta `checkTip` alanındadır ve rehberin kendi
 * kriterleri/kırmızı bayraklarıyla çelişmemelidir. Marka/model ve fiyat yazılmaz.
 * amazonQuery yalnız amazonSearches.ts kapsamındaki ürün rehberlerinde verilir.
 */
export type GiftIdea = {
  name: string;
  why: string;
  checkTip: string;
  guideSlug: string;
  amazonQuery?: string;
};

export type GiftGroup = {
  id: string;
  title: string;
  intro: string;
  ideas: GiftIdea[];
};

export const GIFT_GUIDE_UPDATED = '2026-12-11';

export const GIFT_GROUPS: GiftGroup[] = [
  {
    id: 'teknoloji',
    title: 'Teknoloji meraklısına',
    intro: 'Her gün kullanılan, ama alırken teknik bir ayrıntıyı atlamanın kolay olduğu hediyeler.',
    ideas: [
      {
        name: 'Akıllı saat',
        why: 'Bildirim, spor takibi ve uyku ölçümü; telefonla yaşayan herkes için günlük kullanım.',
        checkTip: 'Alıcının telefonuyla uyumunu kontrol et: bazı saatler yalnız tek işletim sistemiyle tam çalışır.',
        guideSlug: 'akilli-saat-alirken',
        amazonQuery: 'akıllı saat'
      },
      {
        name: 'E-kitap okuyucu',
        why: 'Gözü yormayan ekran ve haftalarca süren pil; çok okuyanlar için kalıcı bir hediye.',
        checkTip: 'Ekran ışığının sıcak tona ayarlanabildiğinden ve kullanmak istediği kitap formatını desteklediğinden emin ol.',
        guideSlug: 'e-kitap-okuyucu-alirken',
        amazonQuery: 'e-kitap okuyucu'
      },
      {
        name: 'Powerbank',
        why: 'Küçük ama her gün çantada taşınan, yolculukta kurtaran bir hediye.',
        checkTip: 'Gerçekçi kapasite ve sertifika ara; markasız, abartılı mAh iddiaları yangın riski taşıyabilir.',
        guideSlug: 'powerbank-alirken',
        amazonQuery: 'powerbank'
      }
    ]
  },
  {
    id: 'ev',
    title: 'Evine yeni taşınana',
    intro: 'Yeni evin ilk aylarında eksikliği hissedilen, işi kolaylaştıran cihazlar.',
    ideas: [
      {
        name: 'Robot süpürge',
        why: 'Zaman kazandıran, her gün çalışan bir ev yardımcısı.',
        checkTip: 'Lazer (LiDAR) haritalamalı modelleri tercih et; rastgele gezen modeller alanları atlar ve takılır.',
        guideSlug: 'robot-supurge-alirken',
        amazonQuery: 'robot süpürge'
      },
      {
        name: 'Airfryer',
        why: 'Az yağla pratik yemek; küçük mutfaklarda fırının yerini kısmen tutar.',
        checkTip: 'Hazne hacmini hane büyüklüğüne göre seç; küçük hazne kalabalık evde iki tur pişirme demektir.',
        guideSlug: 'airfryer-alirken',
        amazonQuery: 'airfryer'
      },
      {
        name: 'Espresso makinesi',
        why: 'Kahve sevenler için her sabah kullanılan bir hediye.',
        checkTip: '"20 bar" vurgusuna aldanma: espresso için 9 bar yeterlidir, öğütme ve süt köpürtme daha belirleyicidir.',
        guideSlug: 'espresso-makinesi-alirken',
        amazonQuery: 'espresso makinesi'
      }
    ]
  },
  {
    id: 'bebek',
    title: 'Yeni ebeveyne',
    intro: 'Bebek ürünlerinde güvenlik standartları hediyenin kendisinden önemlidir.',
    ideas: [
      {
        name: 'Bebek telsizi',
        why: 'Ebeveynin evin başka odasındayken rahat etmesini sağlar.',
        checkTip: 'Bağlantı menzilini ve kameralı modellerde şifreli bağlantı olup olmadığını kontrol et.',
        guideSlug: 'bebek-telsizi-alirken',
        amazonQuery: 'bebek telsizi'
      },
      {
        name: 'Bebek bakım çantası',
        why: 'Dışarı çıkarken her gün kullanılan, pratik bir hediye.',
        checkTip: 'Su geçirmez iç astar, ayrı ıslak bölme ve bebek arabasına takma aparatına bak.',
        guideSlug: 'bebek-bakim-cantasi-alirken',
        amazonQuery: 'bebek bakım çantası'
      },
      {
        name: 'Bebek taşıyıcı',
        why: 'Ellerin serbest kalırken bebeği yakında tutmanın yolu.',
        checkTip: 'Bebeğin kalçasını "M" pozisyonunda tutan ergonomik modelleri seç; dar oturaklı kanguru tipleri önerilmez.',
        guideSlug: 'bebek-tasiyici-alirken',
        amazonQuery: 'ergonomik bebek taşıyıcı'
      }
    ]
  },
  {
    id: 'outdoor',
    title: 'Doğa ve spor sevene',
    intro: 'Kamp, yürüyüş ve şehir sporları için doğru seçildiğinde yıllarca kullanılan ekipmanlar.',
    ideas: [
      {
        name: 'Kafa lambası',
        why: 'Kamp, yürüyüş ve elektrik kesintisinde elleri serbest bırakan ışık.',
        checkTip: 'Şarjlı modelleri ve kırmızı ışık modunu tercih et; lümen değeri tek başına yeterli değildir.',
        guideSlug: 'kafa-lambasi-alirken',
        amazonQuery: 'şarjlı kafa lambası'
      },
      {
        name: 'Uyku tulumu',
        why: 'Kamp sevenin en çok fark ettiği ekipman.',
        checkTip: 'Konfor sıcaklığına bak, ekstrem sıcaklığa değil; ekstrem değer hayatta kalma sınırıdır.',
        guideSlug: 'uyku-tulumu-alirken',
        amazonQuery: 'uyku tulumu'
      },
      {
        name: 'Koşu ayakkabısı',
        why: 'Yeni yıl hedefi koşmak olanlar için en doğrudan hediye.',
        checkTip: 'Numara ve ayak tipi kişiye özeldir; değişim koşullarını önceden öğren ya da birlikte seçin.',
        guideSlug: 'kosu-ayakkabisi-alirken',
        amazonQuery: 'koşu ayakkabısı'
      }
    ]
  },
  {
    id: 'seyahat',
    title: 'Gezgine',
    intro: 'Sık seyahat edenlerin yolculuğunu kolaylaştıran hediyeler.',
    ideas: [
      {
        name: 'Kabin boy valiz',
        why: 'Kısa seyahatlerde bagaj ücretinden ve bekleme sırasından kurtarır.',
        checkTip: 'Tekerlek ve kol dahil dış ölçüyü havayolu sınırıyla karşılaştır; "kabin boy" etiketi tek başına yetmez.',
        guideSlug: 'valiz-alirken',
        amazonQuery: 'kabin boy valiz'
      },
      {
        name: 'Sırt çantası',
        why: 'Hem günlük işte hem seyahatte kullanılır.',
        checkTip: 'Laptop bölmesi ölçüsünü ve sırt panelinin havalandırmasını kontrol et.',
        guideSlug: 'sirt-cantasi-alirken',
        amazonQuery: 'laptop sırt çantası'
      }
    ]
  },
  {
    id: 'creator',
    title: 'İçerik üreticisine ve müzisyene',
    intro: 'Kayıt kalitesini doğrudan iyileştiren hediyeler; yanlış seçildiğinde ise çekmecede kalır.',
    ideas: [
      {
        name: 'Mikrofon',
        why: 'Podcast, video ve canlı yayında en hızlı fark yaratan ekipman.',
        checkTip: 'Yalıtımsız odada kondenser mikrofon her sesi toplar; ev ortamı için dinamik mikrofon çoğu zaman daha doğru seçimdir.',
        guideSlug: 'mikrofon-alirken',
        amazonQuery: 'usb mikrofon'
      },
      {
        name: 'Kulaklık',
        why: 'Kurgu, miks ve günlük dinleme için.',
        checkTip: 'Kayıt ve kurgu için kapalı kulak üstü, miks için açık arkalı model düşün; bluetooth gecikmesi kayıtta sorun çıkarır.',
        guideSlug: 'kulaklik-alirken',
        amazonQuery: 'stüdyo kulaklık'
      },
      {
        name: 'Video ışığı',
        why: 'Kamerayı değiştirmeden görüntüyü en çok iyileştiren ekipman.',
        checkTip: 'Renk doğruluğu (CRI/TLCI 95 üzeri) ve titreşimsiz (flicker-free) çalışma değerlerine bak.',
        guideSlug: 'video-isigi-alirken',
        amazonQuery: 'video ışığı'
      }
    ]
  },
  {
    id: 'arac',
    title: 'Araç sahibine',
    intro: 'Kışın ve uzun yolda işe yarayan, ama alırken ayrıntısı önemli olan ekipmanlar.',
    ideas: [
      {
        name: 'Akü takviye cihazı',
        why: 'Kış sabahlarında aracı başkasına muhtaç etmeden çalıştırır.',
        checkTip: 'Kutudaki "peak amper" yerine motor hacmine uygun marş akımına ve ters bağlantı korumasına bak.',
        guideSlug: 'aku-takviye-cihazi-alirken',
        amazonQuery: 'akü takviye cihazı'
      },
      {
        name: 'Araç kamerası',
        why: 'Kaza ve anlaşmazlıklarda kayıt; uzun yolda içi rahat ettirir.',
        checkTip: 'Gece görüntü kalitesine, park modu için güç bağlantısına ve sıcakta dayanıklılığa (süperkapasitör) bak.',
        guideSlug: 'arac-kamerasi-alirken',
        amazonQuery: 'araç kamerası'
      },
      {
        name: 'Araç kompresörü',
        why: 'Lastik basıncını kontrol etmek güvenlik ve yakıt tasarrufu demek.',
        checkTip: 'Otomatik durdurmalı, dijital basınç göstergeli modelleri tercih et.',
        guideSlug: 'arac-kompresoru-alirken',
        amazonQuery: 'araç hava kompresörü'
      }
    ]
  }
];
