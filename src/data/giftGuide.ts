/**
 * Yılbaşı hediye rehberi verisi.
 * İlgili rehber varsa guideSlug ile bağlanır. Hediyeyi alırken kontrol
 * edilecek tek kritik nokta `checkTip` alanındadır ve rehberin kendi
 * kriterleri/kırmızı bayraklarıyla çelişmemelidir. Marka/model ve fiyat yazılmaz.
 * amazonQuery yalnız amazonSearches.ts kapsamındaki ürün rehberlerinde verilir.
 */
export type GiftIdea = {
  name: string;
  why: string;
  checkTip: string;
  topic?: string;
  guideSlug?: string;
  amazonQuery?: string;
};

export type GiftGroup = {
  id: string;
  title: string;
  intro: string;
  ideas: GiftIdea[];
};

export const GIFT_GUIDE_UPDATED = '2026-12-13';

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
    "id": "creator",
    "title": "İçerik üreticisine",
    "intro": "En sık ne çekiyor? Telefonuyla gezen biri için hafiflik, masasında yayın yapan biri için boş alan daha değerli olabilir.",
    "ideas": [
      {
        "topic": "Telefonla çekim",
        "name": "Kablosuz yaka mikrofonu",
        "why": "Sokak röportajında kameradan uzaklaşırken konuşmayı yakalar.",
        "checkTip": "İki kişilik çekimde iki verici gerektiğini unutma. Alıcı telefonun girişine ve kılıfına uymalı.",
        "guideSlug": "kablosuz-mikrofon-alirken",
        "amazonQuery": "kablosuz yaka mikrofonu"
      },
      {
        "topic": "Telefonla çekim",
        "name": "Telefon tripodu",
        "why": "Tek başına kısa video çeken biri kadrajını her seferinde aynı yere kurabilir.",
        "checkTip": "Kelepçenin telefonu kılıfıyla kavradığını ve dikey konumda kilitlendiğini kontrol et.",
        "guideSlug": "tripod-alirken",
        "amazonQuery": "telefon tripodu"
      },
      {
        "topic": "Telefonla çekim",
        "name": "Telefon gimbalı",
        "why": "Yürüyerek mekân tanıtan birinin dönüşlerini yumuşatır.",
        "checkTip": "Telefonun kılıf ve lensle toplam ağırlığını motorun taşıma sınırıyla karşılaştır."
      },
      {
        "topic": "Telefonla çekim",
        "name": "Üstten çekim kolu",
        "why": "Yemek tarifi ve çizim videolarında iki el de kadrajda kalır.",
        "checkTip": "Masa kenarının kalınlığını ölç. Kol tam uzadığında telefonun masanın ortasına erişmesi gerekir."
      },
      {
        "topic": "Telefonla çekim",
        "name": "Cep tipi LED ışık",
        "why": "Kafede ürün detayı çekerken etiketteki gölgeyi açar.",
        "checkTip": "Üzerinde ışığı yumuşatan bir kapak var mı? Pil süresini kullanacağı parlaklıkta karşılaştır."
      },
      {
        "topic": "Telefonla çekim",
        "name": "Bluetooth deklanşör",
        "why": "Kombin videosunda her denemede telefona dönme ihtiyacını azaltır.",
        "checkTip": "Telefonun kendi kamera uygulamasında düğmenin video kaydını da başlatabildiğini doğrula."
      },
      {
        "topic": "Kamera ve objektif",
        "name": "Aynasız kamera",
        "why": "Uzun röportajlar çeken ve farklı lensler denemek isteyen biri için.",
        "checkTip": "Elindeki lenslerin bağlantısını sor. Yalnızca gövde satılıyorsa ilk lensi de bütçeye kat.",
        "guideSlug": "kamera-alirken",
        "amazonQuery": "aynasız fotoğraf makinesi"
      },
      {
        "topic": "Kamera ve objektif",
        "name": "Sabit odaklı lens",
        "why": "Masa başı anlatımlarında arka planla kişi arasına görsel mesafe katar.",
        "checkTip": "Mevcut zum lensiyle düşündüğün odak uzaklığını odasında denemesini iste. Duvar yüzünden geri gidemeyebilir.",
        "guideSlug": "kamera-lensi-alirken",
        "amazonQuery": "sabit odaklı lens"
      },
      {
        "topic": "Kamera ve objektif",
        "name": "Video tripodu",
        "why": "Söyleşide iki konuk arasında yavaş ve kontrollü kamera hareketi sağlar.",
        "checkTip": "Video başlığını kamera ve en ağır lens takılıyken dene. Hareketin başında sıçrama olmamalı.",
        "guideSlug": "tripod-alirken",
        "amazonQuery": "kamera tripodu"
      },
      {
        "topic": "Kamera ve objektif",
        "name": "Aksiyon kamerası",
        "why": "Bisiklet turlarını ve hareketli gezi günlüklerini kaydetmek isteyenlere.",
        "checkTip": "Kutudaki bağlantı parçalarını kullanacağı aparatla karşılaştır. Ek adaptör gerekebilir.",
        "guideSlug": "kamera-alirken",
        "amazonQuery": "aksiyon kamerası"
      },
      {
        "topic": "Kamera ve objektif",
        "name": "Değişken ND filtre",
        "why": "Güneşli havada video çekerken objektife giren ışığı ayarlamayı kolaylaştırır.",
        "checkTip": "Lensin önündeki Ø işaretinin yanındaki çapı öğren. Odak uzaklığıyla karıştırma."
      },
      {
        "topic": "Kamera ve objektif",
        "name": "Kamera sırt çantası",
        "why": "Çekim yerine toplu taşımayla giden birinin gövde ve lenslerini düzenler.",
        "checkTip": "İç bölmenin derinliğini en uzun lens takılıyken ölçülen kamera boyuyla karşılaştır."
      },
      {
        "topic": "Işık ve dekor",
        "name": "Ayarlanabilir LED panel",
        "why": "Gün içinde ışığı değişen bir odada yüzün aydınlığını dengeler.",
        "checkTip": "Kısık ayarda ve kullanılan kare hızında çekilmiş bir örnekte titreme olup olmadığına bak.",
        "guideSlug": "video-isigi-alirken",
        "amazonQuery": "led panel video ışığı"
      },
      {
        "topic": "Işık ve dekor",
        "name": "Halka ışık",
        "why": "Makyaj ve bakım çekimlerinde yüzü önden aydınlatır.",
        "checkTip": "Gözlükle çekim yapıyorsa camda halka yansıması oluşabilir. Yüksekliği ve açısı ayarlanabilmeli.",
        "guideSlug": "video-isigi-alirken",
        "amazonQuery": "halka ışık"
      },
      {
        "topic": "Işık ve dekor",
        "name": "Softbox",
        "why": "Portre çekiminde yüzün bir tarafında kalan sert gölgeyi yumuşatır.",
        "checkTip": "Bağlantı halkası mevcut ışığa uymalı. Açık halde odada kaplayacağı derinliği ölç."
      },
      {
        "topic": "Işık ve dekor",
        "name": "Katlanır reflektör",
        "why": "Pencere ışığıyla ürün çeken biri gölgeli tarafa ışık yönlendirebilir.",
        "checkTip": "Tek başına çalışıyorsa tutucu ya da masa kıskacı gerekip gerekmediğini sor."
      },
      {
        "topic": "Işık ve dekor",
        "name": "Masaüstü ürün çekim çadırı",
        "why": "Takı ve küçük el işi ürünlerini aynı fonda seri çekmeye yarar.",
        "checkTip": "En büyük ürünü ölç ve iki yanında kadraj payı bırak. Üstten çekim için ayrı açıklık ara."
      },
      {
        "topic": "Işık ve dekor",
        "name": "Açılır kapanır fon",
        "why": "Ortak kullanılan odada videoların arka planını birkaç dakikada değiştirir.",
        "checkTip": "Oturduğu konumdan kameranın gördüğü genişliği ölç. Fon kenarları görüntüye girmemeli."
      },
      {
        "topic": "Podcast ve canlı yayın",
        "name": "USB mikrofon",
        "why": "Bilgisayarında tek kişilik podcast kaydına başlayanlara.",
        "checkTip": "Kayıt sırasında kendi sesini duymak istiyorsa üzerinde doğrudan dinleme çıkışı ara.",
        "guideSlug": "mikrofon-alirken",
        "amazonQuery": "usb mikrofon"
      },
      {
        "topic": "Podcast ve canlı yayın",
        "name": "Podcast mikseri",
        "why": "Konuklu yayında her konuşmacının sesini ayrı ayarlamayı kolaylaştırır.",
        "checkTip": "İki mikrofon girişi olması ayrı kanallara kayıt garantisi vermez. Yazılıma kaç kanal aktardığını kontrol et.",
        "guideSlug": "podcast-mikseri-alirken",
        "amazonQuery": "podcast mikseri"
      },
      {
        "topic": "Podcast ve canlı yayın",
        "name": "Masa tipi mikrofon kolu",
        "why": "Kayıt bittiğinde mikrofonu kenara itip çalışma alanını geri kazandırır.",
        "checkTip": "Mikrofon ve askının toplam ağırlığı kolun hem alt hem üst taşıma sınırına uymalı."
      },
      {
        "topic": "Podcast ve canlı yayın",
        "name": "Teleprompter",
        "why": "Eğitim videosu çeken biri metni takip ederken objektife bakabilir.",
        "checkTip": "Metni gösterecek ekran yuvaya sığmalı. Geniş açıda çerçevenin görünmediğini kontrol et.",
        "guideSlug": "teleprompter-alirken",
        "amazonQuery": "teleprompter"
      },
      {
        "topic": "Podcast ve canlı yayın",
        "name": "Görüntü yakalama kartı",
        "why": "Kameradan ya da konsoldan gelen görüntüyü yayına taşır.",
        "checkTip": "Kayıt çözünürlüğünü kontrol et. Monitöre aktardığı çözünürlük daha yüksek olabilir."
      },
      {
        "topic": "Podcast ve canlı yayın",
        "name": "Programlanabilir yayın tuş takımı",
        "why": "Canlı derste mikrofonu kapatmayı ve sunuma geçmeyi tek tuşa indirir.",
        "checkTip": "Kullandığı yayın yazılımı ve işletim sistemi için hazır eklenti veya kısayol desteğini ara."
      },
      {
        "topic": "Kurgu ve arşiv",
        "name": "Taşınabilir SSD",
        "why": "Çekimi bitiren ekip üyesi proje dosyalarını kurgu masasına taşıyabilir.",
        "checkTip": "Bilgisayarın bağlantı hızını ve kutudan çıkan kabloyu kontrol et. Büyük dosyalarda sürekli yazma hızına bak.",
        "guideSlug": "harici-ssd-alirken",
        "amazonQuery": "harici ssd"
      },
      {
        "topic": "Kurgu ve arşiv",
        "name": "Kurgu monitörü",
        "why": "Uzun videolarda zaman çizelgesi ve önizlemeyi yan yana açacak alan sağlar.",
        "checkTip": "Masadaki izleme mesafesini ölç. Bilgisayarın istenen çözünürlüğü desteklediğini doğrula.",
        "guideSlug": "monitor-alirken",
        "amazonQuery": "bilgisayar monitörü"
      },
      {
        "topic": "Kurgu ve arşiv",
        "name": "Kalemli tablet",
        "why": "Kapak görsellerini elle çizen veya görüntü üstüne not alanlara.",
        "checkTip": "Basınç hassasiyetinin kullandığı çizim uygulamasında çalıştığını ve kalemin kutuya dahil olduğunu doğrula.",
        "guideSlug": "tablet-alirken",
        "amazonQuery": "kalemli tablet"
      },
      {
        "topic": "Kurgu ve arşiv",
        "name": "Çoklu kart okuyucu",
        "why": "Farklı kameralardan gelen çekimleri tek bilgisayarda toplar.",
        "checkTip": "Kullandığı kartın tam adını öğren. SD ve CFexpress için farklı yuvalar gerekir."
      },
      {
        "topic": "Kurgu ve arşiv",
        "name": "Video hafıza kartı",
        "why": "Etkinlik çekimlerinde dolan kartı değiştirmek için yedek sağlar.",
        "checkTip": "Kameranın seçili kayıt modu için istediği kart türü ve minimum yazma sınıfını kılavuzdan bul."
      },
      {
        "topic": "Kurgu ve arşiv",
        "name": "Kurgu kontrol kadranı",
        "why": "Röportajların kesim noktalarını kare kare arayan editörlere.",
        "checkTip": "Kadranın kullandığı kurgu programında kare ilerletmeye atanabildiğini doğrula."
      }
    ]
  },
  {
    "id": "musician",
    "title": "Müzisyene",
    "intro": "Hangi enstrümanı çalıyor, nerede prova yapıyor? Emin değilsen kullandığı ekipmanın fotoğrafı doğru ölçüyü ve bağlantıyı bulmana yardımcı olur.",
    "ideas": [
      {
        "topic": "Gitar ve bas",
        "name": "Klipli akort cihazı",
        "why": "Kalabalık provada kendi enstrümanını hızla akort etmek isteyenlere.",
        "checkTip": "Bas gitar çalıyorsa cihazın en kalın telin notasını algıladığını doğrula. Beş telli bas için özellikle sor."
      },
      {
        "topic": "Gitar ve bas",
        "name": "Gitar kaposu",
        "why": "Şarkıyı vokalistin sesine uydururken bildiği akorları korumasını sağlar.",
        "checkTip": "Klasik gitarın geniş ve düz sapıyla elektro gitarın kavisli sapı için aynı kapo uygun olmayabilir."
      },
      {
        "topic": "Gitar ve bas",
        "name": "Pena deneme seti",
        "why": "Farklı pena kalınlıklarının ritim ve solo çalımına etkisini denemek isteyenlere.",
        "checkTip": "Sevdiği penanın üzerindeki milimetre değerini öğren. O kalınlığın iki yanından örnekler seç."
      },
      {
        "topic": "Gitar ve bas",
        "name": "Gitar veya bas teli takımı",
        "why": "Düzenli çalan biri için çantada hazır duran kullanışlı bir yedek.",
        "checkTip": "Mevcut paketin fotoğrafını iste. Enstrüman türü, tel sayısı, kalınlık ve bas gitarda tel uzunluğu eşleşmeli."
      },
      {
        "topic": "Gitar ve bas",
        "name": "Looper pedalı",
        "why": "Tek başına çalışan gitarist ritim partisini kaydedip üstüne solo çalabilir.",
        "checkTip": "Ayakta kullanırken kaydı durdurmanın kaç basış istediğini kontrol et. Özellikle sahnede fark eder."
      },
      {
        "topic": "Gitar ve bas",
        "name": "Dolgulu enstrüman askısı",
        "why": "Uzun provalarda ağır gitar ya da basla ayakta çalanlara.",
        "checkTip": "Mevcut askının takılı uzunluğunu ölç ve bağlantı uçlarının enstrümana uyduğunu kontrol et."
      },
      {
        "topic": "Piyano ve prodüksiyon",
        "name": "MIDI klavye",
        "why": "Bilgisayarda beste yapan biri akorları fare yerine tuşlarla girebilir.",
        "checkTip": "Tek başına ses vermesini bekliyorsa dahili ses kaynağı olup olmadığını sor. Birçok kontrolcü yazılımla çalışır.",
        "guideSlug": "midi-klavye-alirken",
        "amazonQuery": "midi klavye"
      },
      {
        "topic": "Piyano ve prodüksiyon",
        "name": "MIDI pad kontrolcü",
        "why": "Ritim yazarken parmakla davul çalmayı ve ses örneklerini tetiklemeyi kolaylaştırır.",
        "checkTip": "Vuruş şiddetini algılayan pedleri seç. Kullandığı programda nota atamaları değiştirilebilmeli.",
        "guideSlug": "midi-klavye-alirken",
        "amazonQuery": "midi pad kontrolcü"
      },
      {
        "topic": "Piyano ve prodüksiyon",
        "name": "Sustain pedalı",
        "why": "Dijital piyanoda elini tuştan kaldırdıktan sonra notaları uzatmaya yarar.",
        "checkTip": "Piyanonun modeline göre pedal girişini ve polaritesini kontrol et. Yarım pedal desteği ayrıca doğrulanmalı."
      },
      {
        "topic": "Piyano ve prodüksiyon",
        "name": "Ayarlanabilir piyano taburesi",
        "why": "Aynı piyanoyu paylaşan müzisyenler oturma yüksekliğini değiştirebilir.",
        "checkTip": "Şu an rahat ettiği oturma yüksekliğini ölç. Taburenin ayar aralığı bu ölçüyü kapsamalı."
      },
      {
        "topic": "Piyano ve prodüksiyon",
        "name": "Klavye sehpası",
        "why": "Evde çalışıp hafta sonu sahneye çıkan klavyecinin kurulumunu kolaylaştırır.",
        "checkTip": "Oturarak çaldığı yükseklikte diz ve pedal için boşluk kaldığını, desteğin klavyeye uyduğunu kontrol et."
      },
      {
        "topic": "Piyano ve prodüksiyon",
        "name": "Nota çevirme pedalı",
        "why": "Tabletten nota okurken ellerini klavyeden kaldırmadan sayfa değiştirir.",
        "checkTip": "Nota uygulamasının hangi tuş komutuyla sayfa çevirdiğini öğren. Pedal o komutu gönderebilmeli."
      },
      {
        "topic": "Davul ve ritim",
        "name": "Çalışma pedi",
        "why": "Evde baget kontrolü ve vuruş eşitliği çalışmak isteyen davulculara.",
        "checkTip": "Masada kullanacaksa kaymayan taban, standa takacaksa uyumlu vida ara. Alt kata titreşim iletilebilir."
      },
      {
        "topic": "Davul ve ritim",
        "name": "Baget çantası",
        "why": "Sahnede yedek baget, fırça ve tokmakları elinin altında tutar.",
        "checkTip": "En uzun bageti ölç. Davula asacaksa askıların açıldığı mesafeyi kontrol et."
      },
      {
        "topic": "Davul ve ritim",
        "name": "Yedek baget çifti",
        "why": "Provalarda sık baget değiştiren bir davulcuya küçük bir hediye.",
        "checkTip": "Kullandığı bagetin kodunu ve uç malzemesini öğren. Aynı kod farklı serilerde farklı hissedilebilir."
      },
      {
        "topic": "Davul ve ritim",
        "name": "Dijital metronom",
        "why": "Ölçü içinde hızlandığı yerleri bulmak isteyen müzisyenlere.",
        "checkTip": "Aksak ritimler çalışıyorsa vurguların istediği şekilde gruplanabildiğini kontrol et."
      },
      {
        "topic": "Davul ve ritim",
        "name": "Cajon taşıma kılıfı",
        "why": "Akustik konserlere kendi cajonunu götüren perküsyonculara.",
        "checkTip": "Dış cep dahil ürün ölçüsü yerine iç bölmenin en, boy ve derinliğini enstrümanla karşılaştır."
      },
      {
        "topic": "Davul ve ritim",
        "name": "Davul susturucu seti",
        "why": "Akustik sette daha düşük sesle geçiş çalışmayı sağlar.",
        "checkTip": "Setindeki her davulun çapını inç olarak öğren. Ziller için parçaların ayrıca dahil olup olmadığına bak."
      },
      {
        "topic": "Vokal ve sahne",
        "name": "Sahne mikrofonu",
        "why": "Her konserde kendi mikrofonuyla söylemek isteyen vokalistlere.",
        "checkTip": "Prova odasındaki mikserin girişini ve kabloyu öğren. Mümkünse mikrofonu kendi sesiyle denemesini sağla.",
        "guideSlug": "mikrofon-alirken",
        "amazonQuery": "mikrofon"
      },
      {
        "topic": "Vokal ve sahne",
        "name": "Bom kollu mikrofon sehpası",
        "why": "Gitar veya piyano çalarken şarkı söyleyen kişinin önünü boş bırakır.",
        "checkTip": "Oturduğu noktadan mikrofonun ulaşması gereken mesafeyi ölç. Kol açıkken taban dengeli kalmalı."
      },
      {
        "topic": "Vokal ve sahne",
        "name": "Pop filtre",
        "why": "Evde vokal kaydında p ve b gibi seslerde oluşan hava darbelerini azaltır.",
        "checkTip": "Kelepçe sehpanın borusuna uymalı ve esnek kol mikrofonun önüne kadar uzanmalı."
      },
      {
        "topic": "Vokal ve sahne",
        "name": "XLR mikrofon kablosu",
        "why": "Prova çantasında eksik ya da arızalı kablonun yerini alır.",
        "checkTip": "İki cihazın soketlerini fotoğraftan kontrol et. Uzunluğu sahnede kablonun kenardan geçeceği yola göre seç."
      },
      {
        "topic": "Vokal ve sahne",
        "name": "Katlanır nota sehpası",
        "why": "Koroda veya orkestrada kendi notalarıyla prova yapanlara.",
        "checkTip": "Kalın bir nota klasörü kullanıyorsa alt rafın derinliğini ve açık sayfa genişliğini ölç."
      },
      {
        "topic": "Vokal ve sahne",
        "name": "Nota lambası",
        "why": "Loş sahnede notaları ve şarkı sözlerini okumayı kolaylaştırır.",
        "checkTip": "İki açık sayfayı birden aydınlatıp aydınlatmadığına ve klipsin sehpaya uyduğuna bak."
      },
      {
        "topic": "Ev stüdyosu ve miks",
        "name": "Harici ses kartı",
        "why": "Vokali ve gitarı aynı anda ayrı kanallara kaydetmek isteyenlere.",
        "checkTip": "Bir mikrofon ve bir enstrüman girişinin aynı anda kullanılabildiğini doğrula. Tek bir birleşik soket yetmez.",
        "guideSlug": "ses-karti-alirken",
        "amazonQuery": "harici ses kartı"
      },
      {
        "topic": "Ev stüdyosu ve miks",
        "name": "Kapalı stüdyo kulaklığı",
        "why": "Vokal kaydında altyapının mikrofona sızmasını azaltmaya yardımcı olur.",
        "checkTip": "Ses kartının çıkışına uyan kablolu bağlantıyı ve uzun kayıtta kulak yastıklarının rahatlığını kontrol et.",
        "guideSlug": "kulaklik-alirken",
        "amazonQuery": "kulaklık"
      },
      {
        "topic": "Ev stüdyosu ve miks",
        "name": "Stüdyo monitörü",
        "why": "Miks yaparken vokal ve enstrüman dengesini hoparlörden dinlemek isteyenlere.",
        "checkTip": "İlanın tek hoparlör mü çift mi olduğunu kontrol et. İki hoparlör için masada eşit mesafe bırakılabilmeli.",
        "guideSlug": "studyo-monitoru-alirken",
        "amazonQuery": "stüdyo monitörü hoparlör"
      },
      {
        "topic": "Ev stüdyosu ve miks",
        "name": "Monitör izolasyon pedi",
        "why": "Hoparlörlerini doğrudan masaya koyan biri için açı ayarı ve titreşim kontrolü sağlar.",
        "checkTip": "Pedin taban ölçüsünü ve taşıyabileceği ağırlığı tek hoparlörün ölçüleriyle karşılaştır.",
        "guideSlug": "studyo-monitoru-alirken",
        "amazonQuery": "stüdyo monitör izolasyon pedi"
      },
      {
        "topic": "Ev stüdyosu ve miks",
        "name": "Kulaklık dağıtım amfisi",
        "why": "Aynı anda kayıt yapan birkaç müzisyenin dinleme seviyelerini ayrı ayarlamasını sağlar.",
        "checkTip": "Herkes farklı bir miks istiyorsa bağımsız girişleri kontrol et. Ayrı ses düğmeleri tek başına yetmez."
      },
      {
        "topic": "Ev stüdyosu ve miks",
        "name": "Taşınabilir ses kayıt cihazı",
        "why": "Grubun provada doğaçlama bulduğu melodileri bilgisayar açmadan kaydeder.",
        "checkTip": "Yüksek sesli provada giriş seviyesini elle ayarlayabilmek önemli. Kulaklıkla kayıt kontrolü yapılabildiğine bak."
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

export const giftId=(name:string)=>'fikir-'+name.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-');
