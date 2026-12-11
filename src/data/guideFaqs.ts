/**
 * Rehber "Sık sorulanlar" içerikleri.
 * Kaynak: Search Console'da rehberlerin gösterim aldığı soru biçimli aramalar
 * (9 Eyl – 7 Ara 2026). Cevaplar kısa, doğrudan ve rehberin kriterleriyle
 * tutarlı olmalı; kesin olmayan değerler aralık ya da koşul olarak yazılır.
 * Sayfada <details> listesi ve FAQPage JSON-LD olarak çıkar.
 */
export type GuideFaq = { q: string; a: string };

export const GUIDE_FAQS: Record<string, GuideFaq[]> = {
  'buzdolabi-alirken': [
    {
      q: 'Buzdolabında kaç desibel sessiz sayılır?',
      a: 'Yaklaşık 35 dB ve altı sessiz kabul edilir; açık mutfaklı evlerde bu aralık hedeflenmelidir. 36–39 dB çoğu kapalı mutfakta sorun olmaz, 40 dB ve üzeri ise sessiz bir salonda fark edilir. Enerji etiketindeki ses sınıfı (A–D) ve dB değerini birlikte kontrol et.'
    },
    {
      q: 'No-Frost mu, statik soğutma mı?',
      a: 'No-Frost karlanma yapmaz ve soğuğu dolaba eşit dağıtır; buz çözme derdi olmaz. Statik modeller daha ucuz ve genellikle daha sessizdir ama periyodik buz çözme gerektirir ve raflar arasında sıcaklık farkı oluşabilir.'
    },
    {
      q: 'Kaç litre buzdolabı yeter?',
      a: 'Kabaca 1–2 kişi için 250–350 litre, 3–4 kişi için 400–500 litre, 5 kişi ve üzeri için 500 litre üstü yeterlidir. Toplu alışveriş yapıyorsan ya da dondurucuyu sık kullanıyorsan bir üst aralığa çık.'
    }
  ],
  'bulasik-makinesi-alirken': [
    {
      q: 'Kaç kurset bulaşık makinesi almalıyım?',
      a: '1–2 kişilik hanede 45 cm (9–10 kurset) genellikle yeterlidir. 3–5 kişilik ailelerde ve tencere-tavayı da makinede yıkayacaksan 60 cm, 12–14 kurset modeller daha rahat eder. Ayrıntılı hesap için bulaşık makinesi kapasite hesaplayıcısını kullanabilirsin.'
    },
    {
      q: 'Yarım yük programı gerçekten işe yarar mı?',
      a: 'Makineyi günde bir kez dolduramıyorsan işe yarar; daha az su ve enerjiyle kısmi yük yıkar. Ama tam dolu makineyi bir kez çalıştırmak, iki kez yarım yük çalıştırmaktan neredeyse her zaman daha verimlidir.'
    },
    {
      q: '45 cm mi, 60 cm mi bulaşık makinesi?',
      a: 'Mutfakta yer sorunu yoksa 60 cm daha esnektir: büyük tabak ve tencereler rahat sığar. 45 cm, dar mutfaklar ve küçük haneler için mantıklıdır; aynı kapasiteyi daha sık çalıştırarak karşılarsın.'
    }
  ],
  'espresso-makinesi-alirken': [
    {
      q: 'Espresso makinesi kaç bar olmalı?',
      a: 'Espresso ekstraksiyonu için yaklaşık 9 bar basınç standarttır. Kutularda yazan 15–20 bar pompanın tepe değeridir ve daha iyi kahve anlamına gelmez; öğütme kalitesi, sıcaklık kararlılığı ve süt köpürtme daha belirleyicidir.'
    },
    {
      q: 'Kapsüllü makine mi, tam otomatik mi?',
      a: 'Kapsüllü sistemler pratik ve ucuzdur ama fincan başı maliyet yüksektir ve kahve seçimi kapsüle bağlıdır. Tam otomatik (öğütücülü) makineler çekirdek kahveyle daha taze sonuç verir; başta pahalı, uzun vadede fincan başı daha ekonomiktir.'
    }
  ],
  'televizyon-alirken': [
    {
      q: '2,5 metreden kaç inç televizyon izlenir?',
      a: 'Genel kullanım için ekranın görüş alanının yaklaşık 30 derecesini kaplaması önerilir; bu, 2,5 metreden yaklaşık 60 inç demektir. Pratikte 55–65 inç aralığı uygun olur. Sinematik bir deneyim istiyorsan daha büyük boy seçebilirsin; TV ekran boyutu hesaplayıcısı mesafene göre aralığı verir.'
    },
    {
      q: 'OLED mi, Mini-LED mi?',
      a: 'Akşamları karanlık odada film izliyorsan OLED kontrastta öne çıkar. Gün ışığı alan aydınlık bir salonda ve sabit logolu kanalları uzun süre izliyorsan Mini-LED daha parlak görüntü verir ve yanma riski taşımaz.'
    },
    {
      q: 'Televizyon kaç Hz olmalı?',
      a: 'Film, dizi ve haber için 60 Hz yeterlidir. Konsol oyunu ve hızlı spor yayınları için panelin doğal (native) 100/120 Hz olması gerekir; kutudaki "Motion Rate" gibi ifadeler çoğu zaman yazılımla artırılmış değerdir.'
    }
  ],
  'oto-koltugu-alirken': [
    {
      q: 'ADAC testi puanı nasıl okunur?',
      a: 'ADAC puanlamasında düşük puan iyidir: yaklaşık 1,5 ve altı "çok iyi", 2,5\'e kadar "iyi" kabul edilir. Genel notun yanında çarpışma güvenliği alt puanına ve koltuğun aracına uyumuna ayrıca bak.'
    },
    {
      q: 'Bebek arkaya dönük ne zamana kadar taşınmalı?',
      a: 'i-Size (ECE R129) standardı en az 15 aylığa kadar arkaya dönük taşımayı zorunlu tutar. Güvenlik açısından, koltuğun boy ve kilo sınırı izin verdiği sürece arkaya dönük kullanmaya devam etmek önerilir.'
    },
    {
      q: 'İkinci el oto koltuğu alınır mı?',
      a: 'Önerilmez. Kaza geçirmiş bir koltuğun gövdesinde gözle görülmeyen çatlaklar olabilir ve geçmişini doğrulamak mümkün değildir. Ancak geçmişini bildiğin bir yakınından, kaza görmediği kesin ve kullanım süresi dolmamış bir koltuk istisna olabilir.'
    }
  ],
  'klima-alirken': [
    {
      q: 'Kaç BTU klima almalıyım?',
      a: 'Kapasite oda alanının yanında tavan yüksekliği, cephe, güneş alma, kat ve kişi sayısına bağlıdır; tek bir m² çarpanı yanıltıcı olabilir. Klima BTU hesaplama aracı bu koşulları birlikte değerlendirip önerilen kapasiteyi verir.'
    },
    {
      q: 'Inverter klima neden daha az elektrik harcar?',
      a: 'Inverter klima hedef sıcaklığa ulaşınca kompresörü kapatmaz, devrini düşürerek çalışmayı sürdürür. On-off modeller ise sürekli durup yüksek akımla yeniden çalışır. Klimanın uzun saatler açık kaldığı odalarda fark belirgin olarak artar.'
    }
  ],
  'yazici-alirken': [
    {
      q: 'Düşük fiyatlı yazıcılar yoğun kullanımda yetersiz kalır mı?',
      a: 'Çoğu zaman evet. Ucuz modellerin önerilen aylık baskı hacmi düşüktür ve kartuş başına sayfa maliyeti yüksektir. Ayda yüzlerce sayfa basacaksan teknik özelliklerde "önerilen aylık sayfa hacmi"ne ve sayfa başı maliyete bak; tanklı veya lazer modeller daha ekonomik olur.'
    },
    {
      q: 'Tanklı mı, lazer mi?',
      a: 'Renkli ve fotoğraf baskısı yapacaksan tanklı mürekkep püskürtmeli modeller düşük sayfa maliyeti sunar. Çoğunlukla siyah-beyaz belge basıyorsan ve yazıcı uzun süre beklese bile kurumasın istiyorsan lazer daha uygundur.'
    }
  ],
  'hava-temizleyici-alirken': [
    {
      q: 'Hava temizleyicinin CADR değeri kaç olmalı?',
      a: 'Pratik bir hesap: oda hacmi (alan × tavan yüksekliği) × 5. Örneğin 20 m² ve 2,6 m tavanlı bir oda için yaklaşık 260 m³/sa CADR, havayı saatte 5 kez temizler. Alerji ve astım için bu değer ve üzeri hedeflenir; sessiz modda CADR\'nin düştüğünü unutma.'
    },
    {
      q: 'Hava temizleyici ozon üretir mi?',
      a: 'Yalnızca HEPA ve karbon filtre kullanan cihazlar ozon üretmez. İyonizer veya plazma özellikli bazı modeller az miktarda ozon üretebilir; bu özelliği kapatılabilen ya da ozon testi belgelenmiş modelleri tercih et.'
    }
  ],
  'park-yatak-alirken': [
    {
      q: 'Park yatak nedir?',
      a: 'Park yatak, katlanıp taşınabilen, yanları fileli bir bebek yatağıdır. Seyahatte, büyükanne-büyükbaba evinde ya da gündüz uykusu ve oyun alanı olarak kullanılır.'
    },
    {
      q: 'Park yatağa ek yatak konur mu?',
      a: 'Konmamalıdır. Ürünle gelen ince matrasın üzerine konan ek yatak veya yorgan, kenarlarda boşluk ve boğulma riski oluşturur. Yalnızca üreticinin o model için önerdiği yedek matrası kullan.'
    }
  ],
  'motosiklet-topcase-alirken': [
    {
      q: 'Topcase nedir?',
      a: 'Topcase, motosikletin arka taşıyıcısına (top rack) monte edilen sert çanta kutusudur. Kask, yağmurluk ve günlük eşyayı kilitli ve kuru şekilde taşımaya yarar.'
    },
    {
      q: 'Kaç litre topcase almalıyım?',
      a: 'Tek bir full-face kask için genelde 30–35 litre yeterlidir; iki kask veya uzun yol eşyası için 45 litre ve üzeri gerekir. Seçmeden önce taşıyıcının ve motosikletin izin verdiği azami yükü (kg) kontrol et.'
    }
  ],
  'kurutma-makinesi-alirken': [
    {
      q: 'Isı pompalı kurutma makinesi daha mı az elektrik harcar?',
      a: 'Evet. Isı pompalı modeller havayı yeniden ısıtıp kullandığı için kondenserli ve havalandırmalı modellere göre belirgin şekilde daha az enerji tüketir. Karşılaştırırken enerji etiketindeki yıllık kWh değerine bak; satın alma fiyatı daha yüksek olsa da sık kullanımda fark kendini öder.'
    }
  ],
  'monitor-alirken': [
    {
      q: 'Kaç inç monitöre hangi çözünürlük?',
      a: 'Genel kural: 24 inçte 1080p, 27 inçte 1440p, 32 inçte 4K. 27 inç 1080p monitörlerde masa mesafesinden pikseller fark edilir; metin ve kod çalışmasında daha yüksek çözünürlük göz yorgunluğunu azaltır.'
    }
  ]
};

export function getGuideFaqs(slug: string): GuideFaq[] {
  return GUIDE_FAQS[slug] ?? [];
}
