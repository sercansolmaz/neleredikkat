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
