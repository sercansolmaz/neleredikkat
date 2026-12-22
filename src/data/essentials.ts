import type { Guide } from '@/types/guide';

type Entry = {
  slug: string;
  name: string;
  category: string;
  keywords: string[];
  description: string;
  intro: string[];
  criteria: [id: string, title: string, description: string, check: string][];
  flags: [string, string][];
  questions: [string, string][];
  scenarios: [string, string, string[]][];
  related: string[];
};

// Her kriteri, kullanıcının alışveriş sırasında işaretleyebileceği bir kontrolle eşleştir.
function product(e: Entry): Guide {
  const slug = e.slug + '-alirken';
  return {
    id: slug, slug, categorySlug: e.category, shortTitle: e.name,
    title: e.name + ' Alırken Nelere Dikkat Edilmeli?',
    status: 'published', lastUpdated: '2026-12-13', estimatedReadTimeMinutes: 4,
    description: e.description, intro: e.intro, keywords: e.keywords, aliases: e.keywords.slice(0, 3),
    importanceItems: e.criteria.map(([id, title, description], i) => ({
      id, title: (i + 1) + '. ' + title, description, importance: i < 3 ? 'critical' : 'important'
    })),
    checklistItems: e.criteria.map(([id, , , text], i) => ({
      id: 'check-' + id, text, importance: i < 3 ? 'critical' : 'important'
    })),
    redFlags: e.flags.map(([title, explanation], i) => ({id: 'risk-' + i, title, explanation})),
    questions: e.questions.map(([question, whyItMatters], i) => ({id: 'ask-' + i, question, whyItMatters, target: 'seller'})),
    scenarios: e.scenarios.map(([title, description, recommendedCriteriaIds], i) => ({id: 'use-' + i, title, description, recommendedCriteriaIds})),
    relatedGuideIds: e.related.map(id => id + '-alirken')
  };
}

export const ESSENTIALS: Guide[] = [
  product({
  "slug": "basili-kitap",
  "name": "Basılı Kitap",
  "category": "hobi",
  "keywords": [
    "kitap",
    "roman",
    "basılı kitap"
  ],
  "description": "Aynı kitabın farklı baskılarını ISBN, çeviri, sayfa düzeni ve cilt türüne göre karşılaştırın. Setin eksiksiz olduğunu nasıl kontrol edeceğinizi öğrenin.",
  "intro": [
    "Bir romanı okuma grubunuz için alıyorsanız çevirmen ve baskı bilgisi önem kazanır. Aynı bölümün farklı sayfalara denk gelmesi ortak okuma sırasında sizi yavaşlatabilir.",
    "İlandaki ISBN’yi yayınevi kataloğuyla karşılaştırın. Bir örnek sayfada yazı boyutuna, satır aralarına ve iç kenar boşluğuna birlikte bakın."
  ],
  "criteria": [
    [
      "c0",
      "Baskı bilgisi",
      "Ürün kodunu, dili ve yayınevini kitabın künye sayfasıyla eşleştirin.",
      "Beklediğim baskının ISBN’sini doğruladım."
    ],
    [
      "c1",
      "Çeviri",
      "Aynı paragrafı iki çeviriden okuyup dilin size uygunluğunu değerlendirin.",
      "Çevirmen adını kontrol ettim."
    ],
    [
      "c2",
      "Okuma rahatlığı",
      "Örnek sayfayı gerçek boyutuna yakın görüntüleyerek dipnotları okuyun.",
      "Yazı boyutunu denedim."
    ],
    [
      "c3",
      "Set içeriği",
      "Cilt numaralarını ayrı listeleyip paket içeriğiyle eşleştirin.",
      "Beklediğim bütün ciltleri saydım."
    ]
  ],
  "flags": [
    [
      "Kapak görseli başka baskıya ait",
      "Kapağa bakarak çevirmeni veya baskı yılını belirleyemezsiniz."
    ],
    [
      "Kısaltılmış sürüm",
      "Tam metin arıyorsanız uyarlama ibaresini kontrol edin."
    ]
  ],
  "questions": [
    [
      "Künye fotoğrafını görebilir miyim?",
      "Yayınevi ve baskı bilgisini birlikte doğrularsınız."
    ]
  ],
  "scenarios": [],
  "related": [
    "e-kitap-okuyucu",
    "ajanda"
  ]
}),
  product({
  "slug": "kutu-oyunu",
  "name": "Kutu Oyunu",
  "category": "hobi",
  "keywords": [
    "kutu oyunu",
    "masa oyunu",
    "aile oyunu"
  ],
  "description": "Kutu oyunu seçerken gerçek oyuncu sayınızı, öğrenme süresini, kart dilini ve ana oyun gereksinimini karşılaştırın.",
  "intro": [
    "Dört kişilik bir arkadaş grubu her buluşmada dört kişi olmayabilir. En sık iki kişi oynuyorsanız kutudaki alt sınırın yanında iki kişilik kuralların nasıl işlediğini de okuyun.",
    "Bir saatlik buluşmanın ilk bölümünü kurallar ve masa hazırlığı alabilir. Örnek bir turun anlatımını izleyip herkesin sırayla mı yoksa birlikte mi oynadığını görün."
  ],
  "criteria": [
    [
      "c0",
      "Oyuncu sayısı",
      "İki kişilik oyunda ek bir sanal oyuncuyu yönetmeniz gerekiyor mu diye bakın.",
      "En sık toplanan kişi sayısıyla kuralları inceledim."
    ],
    [
      "c1",
      "Masa alanı",
      "Açık oyun tahtasının çevresine oyuncu kartları için de yer ayırın.",
      "Masa ölçümü kutu içeriğiyle karşılaştırdım."
    ],
    [
      "c2",
      "Dil",
      "Kart metnini ve kural kitapçığının dilini ayrı ayrı doğrulayın.",
      "Grubum kartları okuyabiliyor."
    ],
    [
      "c3",
      "Tekrar oynama",
      "Senaryo kartlarının yeniden kullanılıp kullanılamadığını öğrenin.",
      "Tekrar oynama koşullarını biliyorum."
    ]
  ],
  "flags": [
    [
      "Genişleme paketi",
      "Tek başına oynanamayan bir paket ana kutuyu gerektirebilir."
    ],
    [
      "Kısa görünen süre",
      "Kuralların açıklanmasını ve ilk kurulumu ayrıca hesaba katın."
    ]
  ],
  "questions": [
    [
      "Bu sürüm ana kutu olmadan oynanıyor mu?",
      "Ek paketin toplam maliyete etkisini öğrenirsiniz."
    ]
  ],
  "scenarios": [],
  "related": [
    "yapboz",
    "oyun-konsolu"
  ]
}),
  product({
  "slug": "yapboz",
  "name": "Yapboz",
  "category": "hobi",
  "keywords": [
    "yapboz",
    "puzzle",
    "parça"
  ],
  "description": "Yapbozda bitmiş ölçüyü, görsel yoğunluğunu, parça biçimini ve saklama alanını karşılaştırarak masanıza uygun seti seçin.",
  "intro": [
    "Bin parçalık iki yapbozun tamamlanma süresi farklı olabilir. Tek renk gökyüzü geniş bir alan kaplıyorsa parça biçimlerine daha çok zaman ayırmanız gerekebilir.",
    "Yemek masasını her akşam boşaltıyorsanız bitmiş görsel ölçüsünde bir karton kesin. Kartonu düz taşıyıp kaldırabileceğiniz yeri sipariş öncesinde belirleyin."
  ],
  "criteria": [
    [
      "c0",
      "Bitmiş ölçü",
      "Kutu ölçüsüyle tamamlanmış görselin boyunu ayırın.",
      "Bitmiş yapboz masama sığıyor."
    ],
    [
      "c1",
      "Ayırma alanı",
      "Kenarlara renk grupları için küçük tepsiler yerleştirin.",
      "Parçaları ayıracak alanım var."
    ],
    [
      "c2",
      "Görsel",
      "Büyük düz alanlarla belirgin desenlerin oranına bakın.",
      "Zorluk düzeyini görselden değerlendirdim."
    ],
    [
      "c3",
      "Saklama",
      "Altlığın dolapta bükülmeden kalabildiğini kontrol edin.",
      "Yarım kalan çalışmayı kaldırabiliyorum."
    ]
  ],
  "flags": [
    [
      "Tek ölçü bilgisi",
      "Kutunun ölçüsü bitmiş görselin ölçüsünü vermeyebilir."
    ],
    [
      "Eksik referans",
      "Örnek resmin üzerinde büyük bir logo bulunuyorsa ayrı poster olup olmadığını sorun."
    ]
  ],
  "questions": [
    [
      "Eksik parça için nasıl başvurulur?",
      "Kutu üzerindeki hangi kodları saklamanız gerektiğini öğrenirsiniz."
    ]
  ],
  "scenarios": [],
  "related": [
    "kutu-oyunu",
    "ajanda"
  ]
}),
  product({
  "slug": "ajanda",
  "name": "Ajanda",
  "category": "hobi",
  "keywords": [
    "ajanda",
    "planlayıcı",
    "haftalık ajanda"
  ],
  "description": "Haftalık ve günlük ajanda düzenlerini, kalem uyumunu ve çantada taşınacak boyutu örnek bir iş günüyle sınayın.",
  "intro": [
    "Son yoğun gününüzün toplantılarını, yapılacak işlerini ve notlarını bir kâğıda yazın. İlandaki örnek sayfanın ölçülerini çizerek bu bilgileri kutulara yerleştirin.",
    "Hafta sonu da çalışıyorsanız cumartesi ve pazarın tek küçük alana sıkıştırıldığı düzenler zorlayabilir. Her gün aynı miktarda not alıp almadığınızı düşünün."
  ],
  "criteria": [
    [
      "c0",
      "Takvim aralığı",
      "Başlangıç ayını ve son kullanılabilir haftayı kontrol edin.",
      "Tarih aralığı planıma uyuyor."
    ],
    [
      "c1",
      "Sayfa düzeni",
      "Toplantı saatleri ve not alanını gerçek bir günle deneyin.",
      "Günlük notlarımı sığdırdım."
    ],
    [
      "c2",
      "Kâğıt",
      "Kullandığınız kalemle örnek sayfanın arkasındaki izi inceleyin.",
      "Yazının arkaya geçişini kontrol ettim."
    ],
    [
      "c3",
      "Cilt",
      "Sayfa ortasına yakın yazarken elinizin spirale değip değmediğine bakın.",
      "Ajanda masada rahat açılıyor."
    ]
  ],
  "flags": [
    [
      "Geçmiş yıl baskısı",
      "Kapak tasarımı değişmeden farklı yıllar satışta olabilir."
    ],
    [
      "Küçük yazım alanı",
      "Dış ölçüden kenar paylarını ve dekoratif alanları çıkarın."
    ]
  ],
  "questions": [
    [
      "İç sayfanın tam fotoğrafı var mı?",
      "Hafta başlangıcını ve saat aralıklarını doğrularsınız."
    ]
  ],
  "scenarios": [],
  "related": [
    "yazici",
    "basili-kitap"
  ]
}),
  product({
  "slug": "oyun-konsolu",
  "name": "Oyun Konsolu",
  "category": "teknoloji",
  "keywords": [
    "oyun konsolu",
    "konsol",
    "video oyunu"
  ],
  "description": "Oyun konsolu alırken oyun kitaplığını, disk desteğini, depolamayı ve aynı evde iki kişi oynama maliyetini birlikte değerlendirin.",
  "intro": [
    "İlk ay oynayacağınız üç oyunu yazın. Her birinin tam sürümünü, desteklediği cihazı ve aynı ekranda birlikte oynamaya izin verip vermediğini kontrol edin.",
    "Eski oyunlarınızı fiziksel diskten kullanmayı planlıyorsanız aday sürümde disk okuyucu bulunduğunu doğrulayın. Oyun bazında uyumluluğu yayıncının sayfasından kontrol edin."
  ],
  "criteria": [
    [
      "c0",
      "Oyun erişimi",
      "En çok kullanacağınız oyunların hangi sürümde bulunduğuna bakın.",
      "Üç oyunun uyumunu doğruladım."
    ],
    [
      "c1",
      "Depolama",
      "Kurulum boyutlarını toplayıp kullanıma açık alanla karşılaştırın.",
      "Oyunlar için gereken alanı hesapladım."
    ],
    [
      "c2",
      "Kumanda",
      "İki kişilik oturum için kutudaki kumanda sayısını kontrol edin.",
      "Ek kumanda giderini ekledim."
    ],
    [
      "c3",
      "Abonelik",
      "Çevrim içi modların hangi üyelikleri gerektirdiğini oyun bazında okuyun.",
      "İlk yılın toplam giderini yazdım."
    ]
  ],
  "flags": [
    [
      "Sürüm farkı",
      "Benzer isimli dijital ve diskli paketlerin içeriği farklı olabilir."
    ],
    [
      "Paketin süresi",
      "Oyun erişiminin süreli üyelikle verilip verilmediğini öğrenin."
    ]
  ],
  "questions": [
    [
      "Kutuda fiziksel oyun mu indirme kodu mu var?",
      "Kodu hangi hesapta kullanabileceğinizi kontrol edersiniz."
    ]
  ],
  "scenarios": [],
  "related": [
    "televizyon",
    "kutu-oyunu"
  ]
}),
  product({
  "slug": "sac-kurutma-makinesi",
  "name": "Saç Kurutma Makinesi",
  "category": "kisisel-bakim",
  "keywords": [
    "saç kurutma makinesi",
    "fön makinesi",
    "difüzör"
  ],
  "description": "Kurutma makinesinin tutuşunu, düğme yerleşimini, paket başlıklarını ve saklama boyunu kendi kullanım düzeninize göre karşılaştırın.",
  "intro": [
    "Her gün kullandığınız başlığın gövdeye takılı hâliyle ne kadar yer kapladığını düşünün. Uzun bir difüzör küçük bir çekmeceye ayrı yerleştirilmeyi gerektirebilir.",
    "Mağazadaki kapalı teşhir ürününü iki elinizle sırayla kavrayın. Tutuşunuzu değiştirmeden hangi düğmelere ulaşabildiğinize bakın."
  ],
  "criteria": [
    [
      "c0",
      "Ağırlık dağılımı",
      "Başlık takıldığında dengenin ne kadar değiştiğini gözlemleyin.",
      "Gövdeyi başlıkla denedim."
    ],
    [
      "c1",
      "Ayarlar",
      "Hız ve sıcaklık seçeneklerinin bağımsız seçilip seçilemediğini inceleyin.",
      "Kontrollerin yerlerini denedim."
    ],
    [
      "c2",
      "Başlıklar",
      "İhtiyaç duyduğunuz parçaların adını paket listesinde bulun.",
      "Beklediğim başlıklar pakette."
    ],
    [
      "c3",
      "Saklama",
      "Sap ve kablo çıkışını da ölçüye dahil edin.",
      "Makine çekmeceme sığıyor."
    ]
  ],
  "flags": [
    [
      "Aksesuar görseli",
      "Tanıtım fotoğrafındaki her parça standart pakette olmayabilir."
    ],
    [
      "Eksik ağırlık bilgisi",
      "Sadece ambalaj ağırlığı tutuş hakkında fikir vermez."
    ]
  ],
  "questions": [
    [
      "Başlıklar ayrı satın alınabiliyor mu?",
      "Kayıp hâlinde tam seti yenileme gereğini değerlendirirsiniz."
    ]
  ],
  "scenarios": [],
  "related": [
    "tiras-makinesi",
    "valiz"
  ]
}),
  product({
  "slug": "tiras-makinesi",
  "name": "Tıraş Makinesi",
  "category": "kisisel-bakim",
  "keywords": [
    "tıraş makinesi",
    "sakal düzeltici",
    "tıraş seti"
  ],
  "description": "Sakal uzunluğuna uygun tarakları, şarj aksesuarlarını ve yedek başlık maliyetini tıraş makinesi paketleri arasında karşılaştırın.",
  "intro": [
    "En sık kullandığınız iki uzunluğu milimetre olarak not edin. Bir modelin ilanında çok sayıda kademe yazması bu iki ayarın ikisinin de bulunduğu anlamına gelmeyebilir.",
    "Seyahatlerde bütün standı taşımak istemiyorsanız cihazın hangi kablo veya yuva ile şarj olduğunu ve çantaya hangi parçaların girdiğini kontrol edin."
  ],
  "criteria": [
    [
      "c0",
      "Uzunluk aralığı",
      "Kılavuzdaki tarak tablosunda kullandığınız iki ölçüyü bulun.",
      "İstediğim iki kademe mevcut."
    ],
    [
      "c1",
      "Yedek başlık",
      "Tam model numarasıyla uyumlu parça kodunu arayın.",
      "Yedek başlığın maliyetini öğrendim."
    ],
    [
      "c2",
      "Şarj seti",
      "Standın ve kablonun pakette olup olmadığına bakın.",
      "Şarj için gereken parçaları belirledim."
    ],
    [
      "c3",
      "Taşıma",
      "Kutuya en sık kullandığınız taraklarla birlikte sığıp sığmadığını inceleyin.",
      "Taşıma düzenini kontrol ettim."
    ]
  ],
  "flags": [
    [
      "Benzer parça kodları",
      "Aynı seride farklı başlık tipleri bulunabilir."
    ],
    [
      "Kademe sayısı",
      "Ara ölçüleri görmeden yalnızca toplam kademe sayısını karşılaştırmayın."
    ]
  ],
  "questions": [
    [
      "Taraklar tek tek satılıyor mu?",
      "Tek parçanın kaybı durumunda gideri bilirsiniz."
    ]
  ],
  "scenarios": [],
  "related": [
    "sac-kurutma-makinesi",
    "valiz"
  ]
}),
  product({
  "slug": "kopek-yatagi",
  "name": "Köpek Yatağı",
  "category": "evcil-hayvan",
  "keywords": [
    "köpek yatağı",
    "evcil hayvan yatağı",
    "minder"
  ],
  "description": "Köpeğinizin uyuma biçimiyle yatağın iç ölçüsünü karşılaştırın. Kılıfın çıkarılmasını ve evdeki yıkama imkânını değerlendirin.",
  "intro": [
    "Köpeğinizin en sık uzandığı alanın uzunluğunu ve genişliğini not edin. Kıvrıldığı ve tamamen uzandığı iki farklı pozisyon için ayrı ölçü alın.",
    "Örneğin dış genişliği 80 cm olan bir yatakta iki yandaki kenarlar onar santimetreyse iç genişlik yaklaşık 60 cm kalır. Satıcıdan kullanılabilir alanı isteyin."
  ],
  "criteria": [
    [
      "c0",
      "İç ölçü",
      "Dolgun kenarların arasında kalan yüzeyi ölçün.",
      "Yatma alanını karşılaştırdım."
    ],
    [
      "c1",
      "Kılıf",
      "Fermuarın tabanı ve kenarları ayrı çıkarmaya izin verip vermediğine bakın.",
      "Kılıfın nasıl ayrıldığını gördüm."
    ],
    [
      "c2",
      "Yıkama",
      "Etiketteki bakım talimatını evdeki makineyle karşılaştırın.",
      "Temizlik yöntemini belirledim."
    ],
    [
      "c3",
      "Yerleşim",
      "Yerde şablonla kapı açılımını ve geçişi deneyin.",
      "Yatak için uygun köşeyi ölçtüm."
    ]
  ],
  "flags": [
    [
      "Sadece dış ölçü",
      "Kalın kenarlar kullanılabilir yüzeyi daraltır."
    ],
    [
      "Belirsiz bakım açıklaması",
      "Yıkanabilir ibaresinin hangi katman için kullanıldığını sorun."
    ]
  ],
  "questions": [
    [
      "Yedek kılıf aynı ölçüde bulunuyor mu?",
      "Yıkama günleri için alternatif hazırlarsınız."
    ]
  ],
  "scenarios": [],
  "related": [
    "kedi-tirmalama-tahtasi",
    "elektrikli-supurge"
  ]
}),
  product({
  "slug": "kedi-tirmalama-tahtasi",
  "name": "Kedi Tırmalama Tahtası",
  "category": "evcil-hayvan",
  "keywords": [
    "kedi tırmalama tahtası",
    "kedi tırmalama direği",
    "kedi ürünleri"
  ],
  "description": "Kedinizin tercih ettiği yüzey yönünü, kesintisiz tırmalama alanını ve değiştirilebilir parçaları ürünler arasında kıyaslayın.",
  "intro": [
    "Kediniz daha çok halının kenarını mı yoksa koltuğun dik yüzeyini mi seçiyor? Birkaç günlük gözlemle yatay tabla ve dik direk arasında ilk elemeyi yapabilirsiniz.",
    "Tırmalama yüzeyini ayrı ölçün. Toplam yüksekliğe dahil edilen taban, platform ve dekoratif bölüm kullanılabilir uzunluğu azaltabilir."
  ],
  "criteria": [
    [
      "c0",
      "Yüzey yönü",
      "Evde en çok tercih edilen noktaları karşılaştırın.",
      "Yatay veya dik yüzeye karar verdim."
    ],
    [
      "c1",
      "Kesintisiz alan",
      "İple kaplı bölümün başladığı ve bittiği yerleri belirleyin.",
      "Kullanılabilir yüzeyi ölçtüm."
    ],
    [
      "c2",
      "Taban",
      "Ürünün taban ölçüsünü evdeki yerleşime göre işaretleyin.",
      "Taban için yeterli alan ayırdım."
    ],
    [
      "c3",
      "Yenileme",
      "Karton veya ipli yüzeyin ayrı satılıp satılmadığını sorun.",
      "Yedek yüzeyin fiyatını buldum."
    ]
  ],
  "flags": [
    [
      "Dekoratif yükseklik",
      "Toplam yüksekliğin tamamı tırmalama için kullanılamayabilir."
    ],
    [
      "Özel ölçü yedek",
      "Uyumlu parçayı ürün koduyla bulmayı deneyin."
    ]
  ],
  "questions": [
    [
      "Tablanın iki yüzü de kullanılabiliyor mu?",
      "Yüzey eskidiğinde yenileme seçeneklerini karşılaştırırsınız."
    ]
  ],
  "scenarios": [],
  "related": [
    "kopek-yatagi",
    "koltuk"
  ]
}),
  product({
  "slug": "serit-metre",
  "name": "Şerit Metre",
  "category": "ev-yasam",
  "keywords": [
    "şerit metre",
    "metre",
    "ölçü aleti"
  ],
  "description": "Şerit metrenin uzunluğunu, rakam görünürlüğünü ve gövde ölçüsünü evde yapacağınız ölçümlere göre seçin.",
  "intro": [
    "Bir dolap nişiyle odanın uzun duvarını ölçmek farklı beklentiler yaratır. En uzun mesafeyi not edin ve kaç ölçümü tek başınıza yapacağınızı belirleyin.",
    "Mağazada kısa bir mesafeyi hem sağdan hem soldan okumayı deneyin. Kasanın kendi uzunluğunun üzerinde yazması iç ölçülerde hesabı kolaylaştırabilir."
  ],
  "criteria": [
    [
      "c0",
      "Uzunluk",
      "En uzun ölçüm için bandın kaç metre olması gerektiğine bakın.",
      "Gerekecek en uzun mesafeyi belirledim."
    ],
    [
      "c1",
      "Okunabilirlik",
      "Santimetre ve milimetre işaretlerini normal bakış açınızdan okuyun.",
      "Bölüntüleri rahat okuyorum."
    ],
    [
      "c2",
      "Gövde",
      "Kasanın üzerinde kendi uzunluğunun yazılı olup olmadığına bakın.",
      "Kasanın ölçüsünü biliyorum."
    ],
    [
      "c3",
      "Taşıma",
      "Gövdenin elinize ve alet çantanıza uygunluğunu kontrol edin.",
      "Gövdeyi rahat kavrayabiliyorum."
    ]
  ],
  "flags": [
    [
      "Karışık birimler",
      "İnç ve santimetre ölçeklerinin yerleşimini inceleyin."
    ],
    [
      "Eksik ürün ölçüsü",
      "Paket boyutu kasanın gerçek uzunluğunu göstermeyebilir."
    ]
  ],
  "questions": [
    [
      "Bandın iki yüzünde de ölçek var mı?",
      "Farklı yönlerden okuma kolaylığını karşılaştırırsınız."
    ]
  ],
  "scenarios": [],
  "related": [
    "calisma-masasi",
    "gardirop"
  ]
}),
  product({
    slug: 'akilli-telefon', name: 'Akıllı Telefon', category: 'teknoloji',
    keywords: ['telefon', 'cep telefonu', 'yeni telefon', 'akıllı telefon', 'android', 'iphone', 'sıfır telefon'],
    description: 'Telefonun kaç yıl güncelleme alacağını, ne kadar depolamaya ihtiyacınız olduğunu ve kamerayı mağazada nasıl deneyeceğinizi öğrenin.',
    intro: [
      'Eski telefonda önce iki ekranı açın. Depolama ekranında fotoğraflara, uygulamalara ve indirilen dosyalara ayrılan alanı not edin. Pil ekranında ise en çok kullandığınız üç uygulamaya bakın. Yeni telefondan beklentinizi bu iki listeyle tanımlamak karşılaştırmayı kolaylaştırır.',
      'Örneğin bugün 90 GB kullanıyorsanız ve her ay 2 GB video saklıyorsanız iki yıl sonra yalnızca bu dosyalarla 138 GB’a ulaşırsınız. Bu durumda 128 GB seçeneği için neyi düzenli olarak arşivleyeceğinizi baştan planlayın.'
    ],
    criteria: [
      ['support','Kalan güncelleme süresi','Üreticinin tam model kodu için yayımladığı güvenlik desteği bitiş tarihini bulun. İndirimdeki eski bir amiral gemisi ile yeni çıkan orta sınıf cihazı kullanmayı düşündüğünüz yıllar üzerinden karşılaştırın.','Modelin güncelleme takvimini kullanım planımla karşılaştırdım.'],
      ['space','Kullanılabilir depolama','Sistem ve hazır uygulamalar kutuda yazan alanın bir bölümünü kullanır. İlk kurulumdan sonra kalan alanı sorun. Çevrimdışı haritaları ve mesajlaşma uygulamalarındaki videoları da hesaba katın.','Dosyalarım ve gelecek iki yıl için yer ayırdım.'],
      ['screen','Elde tutuş ve ekran','Bir elle mesaj yazın, üst köşeye erişin ve ekranı aydınlık bir pencere önünde okuyun. Kılıfla birlikte genişlik ve ağırlık artacağı için mümkünse aynı boyda kılıflı bir örnek deneyin.','Ekranı gün ışığında okudum ve tek elle yazdım.'],
      ['camera','Hareketli sahneler','Mağazada hareket eden bir nesneyi iç mekânda birkaç kez çekin. Fotoğrafları büyütüp bulanıklık oranına bakın. Video çekerken yürüyün, yakın ve uzak nesneler arasında odak geçişini izleyin.','Kamerayı kendi çekim koşullarıma yakın bir ortamda denedim.'],
      ['power','Pil ve şarj maliyeti','Aynı test koşullarında yapılmış pil ölçümlerini karşılaştırın. Elinizdeki adaptörün desteklediği şarj standardını ve kutuya hangi kablonun dahil olduğunu kontrol edin.','Gereken adaptörü ve pil değişim ücretini bütçeye ekledim.'],
      ['sim','Hat ve aksesuar uyumu','İki hat kullanıyorsanız aynı anda etkin olabilen fiziksel SIM ve eSIM kombinasyonunu sorun. Akıllı saatinizin yeni işletim sistemiyle eşleşebildiğini üreticinin uyumluluk listesinden doğrulayın.','Hatlarım ve saatim bu modelle çalışıyor.']
    ],
    flags: [['Model kodu belirsiz ilan','Aynı adı taşıyan farklı bölge sürümlerinin SIM seçenekleri farklı olabilir. Kutudaki kodu teklif ile eşleştirin.'],['Yalnızca megapiksel karşılaştırması','Yüksek çözünürlük hareketli çocuğun net çıkacağını göstermez. Aynı sahnenin art arda çekilmiş örneklerini isteyin.'],['Başlangıcı belirtilmeyen destek sözü','İlanda yazan toplam destek süresinin ne kadarı kaldığını üretici sayfasından kontrol edin.']],
    questions: [['Bu sürümün tam ürün kodu nedir?','Bağlantı özelliklerini doğru sürüm üzerinden doğrularsınız.'],['Pil ve ekran değişimi için güncel servis bedeli nedir?','Uzun süre kullanacağınız cihazın bakım giderini görürsünüz.'],['Kutuda hangi şarj aksesuarları var?','İki teklifin toplam maliyetini aynı koşullarda hesaplarsınız.']],
    scenarios: [['Telefonu uzun süre kullanacağım','Destek bitiş tarihini ve pil yenileme maliyetini önce kontrol edin.',['support','power','space']],['Sık video çekiyorum','Kısa bir yürüyüş videosu kaydedin ve bir dakikalık dosyanın boyutuna bakın.',['camera','space','screen']]],
    related: ['ikinci-el-iphone','ikinci-el-android-telefon','powerbank','akilli-saat']
  }),
  product({
    slug: 'tablet', name: 'Tablet', category: 'teknoloji',
    keywords: ['tablet','ipad','kalemli tablet','android tablet','öğrenci tableti','çizim tableti'],
    description: 'Ders notu, çizim ve ofis işleri için ekran oranını, kalem uyumunu, uygulamaları ve klavyeli toplam maliyeti karşılaştırın.',
    intro: [
      'Yanınıza sık kullandığınız bir PDF, birkaç sütunlu bir tablo ve bir ders videosu alın. Tabletinize taşımak istediğiniz bir işi baştan sona deneyin. Örneğin PDF üzerine not yazın, dosyayı dışa aktarın ve başka bir ekranda notların okunabildiğini kontrol edin.',
      'Dizüstü bilgisayar yerine tablet düşünüyorsanız iki ayrı fiyat çıkarın. İlkine yalnızca tableti, ikincisine kalemi, klavyeyi, kılıfı, bağlantı adaptörünü ve ilk yılın uygulama ücretlerini ekleyin. Çantanıza girecek toplam ağırlığı da ikinci fiyatın yanına yazın.'
    ],
    criteria: [
      ['apps','Uygulamanın tablet sürümü','Aynı isimli masaüstü ve mobil uygulamaların özellikleri değişebilir. Örneğin çalıştığınız tablodaki formülleri düzenleyin, dosyayı dışa aktarın ve biçimin korunup korunmadığına bakın.','Gerekli dosyayı açıp düzenleyerek geri kaydettim.'],
      ['pen','Kalemin tam modelle uyumu','Üreticinin uyumluluk tablosunda iki ürünün neslini eşleştirin. Avucunuzu ekrana koyarak küçük harflerle yazın. Çizim için ince ve kalın çizgi arasında basınçla geçiş yapmayı deneyin.','Kalemin kodunu, şarjını ve yedek ucunu kontrol ettim.'],
      ['display','İkiye bölünmüş ekranda okunabilirlik','Ders videosu ile not sayfasını yan yana açın. Yakınlaştırmadan okuyabildiğiniz satır sayısını kontrol edin. Aynı köşegen ölçüsüne sahip iki ekranda belgeye ayrılan genişlik farklı olabilir.','İki uygulamayı istediğim düzende kullanabildim.'],
      ['keys','Klavye ve stant','Türkçe karakterlerle kısa bir paragraf yazın. Stant arkasında gereken boşluğu ölçün. Dar bir amfi masasında arka ayağın masa dışına taşması yazmayı zorlaştırabilir.','Klavye düzenini ve standın derinliğini denedim.'],
      ['ports','Harici ekran ve depolama','Sunum yapacaksanız görüntü çıkışını teknik belgede arayın. Kendi adaptörünüzle bağlanıp ikinci ekranın görüntüyü yansıtıp yansıtmadığını veya bağımsız çalışıp çalışmadığını deneyin.','Sunum yapacağım ekrana bağlantıyı doğruladım.'],
      ['travel','Yolda kullanım','Bir haftalık derslerin veya dizilerin indirme boyutunu ölçün. İnternetsiz açmayı deneyin. Hücresel sürüm için ek cihaz bedeli ile aylık hat giderini birlikte değerlendirin.','Çevrimdışı kullanım için yeterli alanım var.']
    ],
    flags: [['Sadece “kalem destekli” ibaresi','Basit dokunmatik uç ile basınca duyarlı aktif kalem aynı işi görmez. Uyumlu ürün kodunu isteyin.'],['Görseldeki klavye pakette yok','Ürün fotoğrafındaki aksesuarları kutu içeriğiyle tek tek eşleştirin.'],['Bağlantı şekline bakıp görüntü çıkışı varsaymak','USB-C bağlantısı olan her tablette aynı ekran özellikleri bulunmaz.']],
    questions: [['Hangi kalem nesli bu modelle eşleşiyor?','Yanlış kalem masrafını önler.'],['Klavyenin Türkçe fiziksel tuşlu seçeneği var mı?','Yoğun yazı yazarken tuşların yerini bilmek önemlidir.'],['Ekrana bağlanırken cihazı şarj edebilir miyim?','Uzun sunumlarda gereken adaptörü belirler.']],
    scenarios: [['Ders notu tutacağım','İki sayfa el yazısı yazıp PDF olarak paylaşın.',['pen','display','apps']],['Bilgisayarımı yanımda taşımak istemiyorum','Kendi tablonuzu düzenleyin ve bir sunumu harici ekranda çalıştırın.',['keys','ports','apps']]],
    related: ['laptop','e-kitap-okuyucu','usb-c-hub','akilli-telefon']
  }),
  product({
    slug: 'elektrikli-supurge', name: 'Elektrikli Süpürge', category: 'ev-yasam',
    keywords: ['süpürge','kablolu süpürge','toz torbalı süpürge','torbasız süpürge','elektrikli süpürge'],
    description: 'Kablolu süpürgede halıya uygun başlık, çalışma yarıçapı, torba ve filtre giderini evinizin düzenine göre değerlendirin.',
    intro: [
      'Bir odadan diğerine geçerken en sık nerede priz değiştirdiğinizi düşünün. Ardından en kalın halınızı ve en alçak mobilyanızı belirleyin. Bu üç bilgi, katalogdaki güç değerinden daha kullanışlı bir deneme planı verir.',
      'Kablolu gövdeli bir model uzun temizliklerde şarj molası gerektirmez. Buna karşılık gövdeyi merdivenlerde taşımak ve hortumu dolaba yerleştirmek gerekir. Süpürgeyi her gün kısa süreyle çıkarıyorsanız dikey modellerle kurulum süresini de karşılaştırın.'
    ],
    criteria: [
      ['head','Halı ve parke başlıkları','Mağazada kendi halınıza yakın bir yüzeyde başlığı ileri geri itin. Kalın halıya yapışıyorsa gücü azaltmayı deneyin. Parke başlığının tekerlerini ve mobilya kenarındaki dönüşünü kontrol edin.','Başlığı hem halıda hem sert zeminde hareket ettirebildim.'],
      ['reach','Prizden en uzak köşeye erişim','Prizden koltuğun arkasına kadar izleyeceğiniz yolu mobilyaların çevresinden ölçün. Örneğin 8 metrelik bir rota için katalogdaki 8 metrenin kablo uzunluğu mu, hortum dahil erişim mi olduğunu sorun.','En uzun temizlik rotamı çalışma yarıçapıyla karşılaştırdım.'],
      ['supply','Bir yıllık sarf gideri','Torba paketinin fiyatını içindeki adede bölün. Yılda sekiz torba kullanacağınızı varsayarsanız dört torbalık iki paket gerekir. Buna kılavuzdaki değişim sıklığına göre filtre giderini ekleyin.','Uyumlu torba ve filtreyi koduyla bulup fiyatlandırdım.'],
      ['empty','Hazneyi boşaltma','Torbasız modelin kapağını çöp kutusu üzerinde açar gibi deneyin. Saç ve tüylerin birikebileceği parçaların nasıl çıktığını görün. Torbalı üründe dolu torbanın ağzının kapanıp kapanmadığını kontrol edin.','Tozu boşaltırken hangi parçalara dokunacağımı gördüm.'],
      ['height','Mobilya altına erişim','Kanepenin altındaki açıklığı ölçün. Başlığın ön ucu sığsa bile hortuma bağlandığı dirsek daha yüksek olabilir. Boruyu yatay konuma indirip başlığın zeminden kalkmadığını kontrol edin.','Başlık ve bağlantı dirseği kanepe altına sığıyor.'],
      ['storage','Taşıma ve park konumu','Gövdeyi sapından kaldırın, dar bir dönüşte tekerlekleri deneyin. Dolap ölçüsünü boru park yuvasındayken ve hortumu takılıyken alın.','Süpürgeyi dolaba her seferinde sökmeden koyabiliyorum.']
    ],
    flags: [['Watt değerini emiş sonucu sanmak','Elektrik tüketimi başlığın halıdan ne kadar tüy topladığını tek başına göstermez.'],['Yedek filtresi bulunmayan model','Benzer görünen filtrelerin contaları farklı olabilir. Tam parça koduyla arayın.'],['Turbo başlığı tüm paketlerde varsaymak','Aynı gövde farklı başlık setleriyle satılabilir. Kutu listesini kontrol edin.']],
    questions: [['Fırça rulosu temizlik için çıkıyor mu?','Uzun saç ve tüylerin temizliğini kolaylaştırır.'],['Hangi filtreler yıkanabiliyor?','Her parça için üreticinin bakım yöntemini öğrenirsiniz.'],['Hortum tek başına satılıyor mu?','Hortum hasarında tüm seti yenilemenin maliyetini önceden görürsünüz.']],
    scenarios: [['Evde kedi veya köpek var','Koltuk ve halı için gelen başlıkları ayrı ayrı kontrol edin.',['head','empty','supply']],['Dar odalar ve çok mobilya var','Hortumun dönüşünü, gövdeyi ve dolap alanını birlikte deneyin.',['height','reach','storage']]],
    related: ['dikey-supurge','robot-supurge','hali','koltuk']
  }),
  product({
    slug: 'mikrodalga-firin', name: 'Mikrodalga Fırın', category: 'ev-yasam',
    keywords: ['mikrodalga','mikrodalga fırın','mikrodalga fırını','solo mikrodalga','ızgaralı mikrodalga'],
    description: 'Tabağınızın sığıp sığmayacağını, kapak açıldığında gereken alanı ve günlük kullanımınıza uygun programları kontrol edin.',
    intro: [
      'Alışverişe en sık kullandığınız yemek tabağının çapını ve saklama kabınızın dış ölçülerini not ederek başlayın. İç hacmi aynı iki fırında kapı açıklığı, tabla çapı ve tavan yüksekliği değişebilir. Özellikle kulplu kaplarda birkaç santimetre belirleyici olur.',
      'Örneğin 24 × 18 cm dikdörtgen bir kabın köşegeni 30 cm’dir. Ortalanarak döndüğünde köşeleri yaklaşık bu çapta bir alan tarar. Kabın ağzından içeri girmesi tek başına yeterli olmayabilir. İç duvarları, raf çıkıntılarını ve üreticinin kap sınırlarını da kontrol edin.'
    ],
    criteria: [
      ['fit','Tezgâh ve kurulum ölçüsü','Cihazın dış derinliğine kulpun dahil olup olmadığını sorun. Kılavuzdaki üst, yan ve arka boşlukları ayrı ayrı ölçün. Dolap içine kurulum düşünüyorsanız önce üreticinin bu yerleşime izin verdiğini doğrulayın.','Yerleşim planımı modelin kurulum çizimiyle karşılaştırdım.'],
      ['dish','Tablanın dönüş alanı','En büyük kabın karton şablonunu hazırlayın. Mağazada cihaz kapalıyken şablonu tablanın ortasına yerleştirip farklı açılarda sığıp sığmadığını kontrol edin. Düz tabanlı modellerde kullanılabilir taban ölçüsünü sorun.','Günlük kabımın kulpları dahil dönüş alanını ölçtüm.'],
      ['door','Kapak yönü ve erişim','Yan duvarı, üst dolabı ve önünüzde kalacak alanı hesaba katın. Kapağı tam açıp büyük bir tabağı iki elle düz biçimde çıkarabileceğiniz kadar yer bırakın.','Kapak tam açılıyor ve tabağı düz çıkarabiliyorum.'],
      ['output','Çıkış gücü ve ayar aralıkları','Etiketteki toplam elektrik giriş gücü ile mikrodalga çıkış gücünü ayırın. Sık kullandığınız tarifteki watt değerinin panelde hangi kademeye karşılık geldiğini kılavuzdan bulun.','Mikrodalga çıkış gücünü ve kademelerini buldum.'],
      ['mode','Solo, ızgara veya kombi','Dünden kalan yemeği ısıtmak için sade bir modelle başlayın. Üst yüzeyi kızartmak da istiyorsanız ızgaralı seçeneğin kullanılabilir iç yüksekliğini ve rafın pakete dahil olup olmadığını inceleyin.','Ek ücret vereceğim programı hangi yemekte kullanacağımı biliyorum.'],
      ['controls','Günlük komutlar ve bakım','Panelde 30 saniye eklemek, süreyi iptal etmek ve düşük güç seçmek için gereken adımları sayın. Cam tablanın mutfak lavabosuna sığmasını ve yenisinin bulunabilmesini kontrol edin.','Sık kullanacağım ayarlara rahatça ulaşabiliyorum.']
    ],
    flags: [['Yalnızca litreye göre seçim','Geniş bir tabak için iç genişlik ve kapı açıklığı ayrıca ölçülmeli.'],['Tezgâh üstü modeli kapalı nişe göre almak','Kurulum çizimiyle uyuşmayan bir yerleşim planını satın almadan önce değiştirin.'],['Izgara gücünü mikrodalga gücüyle karıştırmak','Ayrı fonksiyonların watt değerlerini aynı satırda karşılaştırmayın.']],
    questions: [['Kurulum şemasını görebilir miyim?','Gövde çevresinde ayrılması gereken alanı doğrularsınız.'],['Kapı 90 derece açıkken kullanılabilir açıklık ne kadar?','Duvar yanındaki bir tezgahta tabağın geçip geçmediğini anlarsınız.'],['Cam tablanın ve alt halkanın yedek kodları nedir?','Kırılma durumunda doğru parçayı bulmayı kolaylaştırır.']],
    scenarios: [['Ofiste öğle yemeği ısıtacağım','Saklama kabı ölçüsüne ve kolay süre ayarına öncelik verin.',['dish','controls','output']],['Küçük bir mutfağım var','Kapağın hareket alanını ve modelin izin verdiği yerleşimi işaretleyin.',['fit','door','mode']]],
    related: ['ankastre-firin','airfryer','buzdolabi','bulasik-makinesi']
  })
];
