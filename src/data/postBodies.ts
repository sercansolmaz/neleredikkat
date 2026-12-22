// Keep full articles out of the client-side search index.
export const bodies: Record<string, {
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
  task: string;
  table: {head:string[]; rows:string[][]};
}> = {
  "acik-mutfak-buzdolabi-kac-db": {
    "intro": "Açık mutfakta 35 ve 39 dB yazan iki dolap arasında kaldığında önce oturduğun yeri düşün. Etiketteki değer cihazın ses gücüdür. Koltuğunda duyacağın ses odanın biçimine, yüzeylere ve mesafeye göre değişir. Herkesin sessiz kabul edeceği tek bir eşik yok.",
    "sections": [
      {
        "title": "Etiketi doğru karşılaştır",
        "paragraphs": [
          "Benzer hacimdeki iki dolap aynı yöntemle ölçülmüşse daha düşük dB değeri sessizlik için iyi bir başlangıçtır. Dört desibellik farkı yüzde hesabına çevirme. Sesin tonu ve kaç kez devreye girdiği etikette görünmez."
        ]
      },
      {
        "title": "Akşamı prova et",
        "paragraphs": [
          "Televizyon kapalıyken dolapla oturduğun yer arasındaki yolu incele. Ortak duvar, yankı yapan boş köşe ve dolaba bitişik panel varsa kurulum boşluklarını ölçü çiziminden doğrula. Kullanıcı yorumlarında aynı model koduyla tekrarlanan ses tariflerini ara."
        ]
      }
    ],
    "task": "İki adayın etiketini ve kapı açıkken ölçü çizimini aynı sayfaya koy. İkisini de karşılayan modeli işaretle.",
    "table": {
      "head": [
        "Salonla ortak alan",
        "Kapısı kapanan mutfak"
      ],
      "rows": [
        [
          "Öncelik",
          "Düşük ses gücü",
          "Raf ve kapı düzeni"
        ],
        [
          "Deneme",
          "Sessiz akşam",
          "Yemek hazırlama saati"
        ]
      ]
    }
  },
  "kurutma-makinesi-mi-askida-kurutma-mi": {
    "intro": "Açık havada, ek cihaz kullanmadan çamaşır asmak kurutma için elektrik tüketmez. Isı pompalı bir kurutucunun avantajını başka bir elektrikli kurutucuyla kıyaslayabilirsin. Asma seçeneğiyle karşılaştırırken yer, süre ve hava koşullarını ayrı değerlendir.",
    "sections": [
      {
        "title": "Etiketi tek yüke indir",
        "paragraphs": [
          "Örnek bir etikette 100 çevrim için 110 kWh görüyorsan standart çevrim başına 1,1 kWh hesapla. Ayda 12 benzer yük 13,2 kWh eder. Birim fiyatı kendi faturandan al. Gerçek tüketim seçilen program ve kalan neme göre değişir."
        ]
      },
      {
        "title": "Hangi yükler gerçekten makineye giriyor?",
        "paragraphs": [
          "Bir hafta boyunca askıya gidenlerle makineye girenleri ayır. Etiketinde tamburlu kurutmaya izin verilmeyen giysileri hesaptan çıkar. Kapalı alanda sırf çamaşır için nem alıcı çalıştırıyorsan yalnızca bu ek tüketimi kaydet."
        ]
      }
    ],
    "task": "Günlük havlular ve hassas giysiler için ayrı birer kurutma planı yap. Fiyat farkının kaç yıl içinde karşılanacağını hesapla.",
    "table": {
      "head": [
        "Askı",
        "Kurutucu"
      ],
      "rows": [
        [
          "Enerji hesabı",
          "Ek cihaz varsa ölç",
          "Çevrim × kWh"
        ],
        [
          "Alan",
          "Açık kaldığı saat",
          "Cihazın kalıcı yeri"
        ]
      ]
    }
  },
  "kurutucuda-havlu-ve-gomlek": {
    "intro": "Havlu hâlâ nemliyken gömlek çoktan kırışıyorsa önce yükün içeriğine bak. Kalın dikişler ve ince kumaşlar aynı sürede kurumayabilir. Yeni makine seçerken haftada kaç farklı program kullanacağını bu ayrım belirler.",
    "sections": [
      {
        "title": "Sepeti kumaşa göre ayır",
        "paragraphs": [
          "Bakım etiketlerini kontrol et. Makinede kurutmaya uygun parçaları izin verilen sıcaklık ve hedef kuruluk açısından grupla. Ütüleyeceğin gömlek ile dolaba kaldıracağın havlunun hedefi farklı olabilir."
        ]
      },
      {
        "title": "Program tablosunu aç",
        "paragraphs": [
          "Satıcıdan tam model koduyla kılavuzu iste. Gömlek ve pamuklu programlarının izin verdiği yükleri yan yana yaz. Kapakta büyük harfle yazan kilogram değeri bütün satırlarda geçerli olmayabilir."
        ]
      }
    ],
    "task": "Kendi sepetini iki gruba ayırıp her grup için kılavuzdaki uygun programı ve en yüksek kuru yükü kaydet.",
    "table": {
      "head": [
        "Havlu",
        "Gömlek"
      ],
      "rows": [
        [
          "Kontrol noktası",
          "Katlı kenarlar",
          "Yaka ve manşet"
        ],
        [
          "Hedef",
          "Dolapta saklama",
          "Ütüleme planı"
        ]
      ]
    }
  },
  "kurutmali-makine-mi-ayri-cihaz-mi": {
    "intro": "Birleşik makinede ilk bakacağın bilgi kesintisiz yıkayıp kurutabildiğin kuru yük miktarı. Ayrı cihazlarda ise ikinci sepeti ne kadar erken yıkamaya başlayabildiğin önem kazanır.",
    "sections": [
      {
        "title": "Tek tuşla bitecek yükü bul",
        "paragraphs": [
          "Örnek cihaz 10 kg yıkıyor ve 6 kg kurutuyor. Sekiz kilo yıkadığında iki kiloyu askıya ayırabiliyorsan planın işler. Evden çıkmadan bütün yükü başlatmak istiyorsan kesintisiz programın kendi sınırına bak."
        ]
      },
      {
        "title": "Hafta sonunu çiz",
        "paragraphs": [
          "Çamaşır ve kurutma programlarının sürelerini iki renk kalemle bir zaman çizgisine yerleştir. Ayrı makinelerde ilk yük kururken ikinci yük yıkanabilir. Ancak aktarma anında evde değilsen bu avantaj küçülür."
        ]
      }
    ],
    "task": "En yoğun gününü çiz ve hangi saatte hangi yükün dolaba gireceğini işaretle.",
    "table": {
      "head": [
        "Tek cihaz",
        "Ayrı cihazlar"
      ],
      "rows": [
        [
          "Alan",
          "Tek taban",
          "Yan yana veya uyumlu kule"
        ],
        [
          "İkinci yük",
          "İlk programı bekler",
          "Aktarma sonrası başlayabilir"
        ]
      ]
    }
  },
  "kurutucu-su-haznesi-mi-gider-mi": {
    "intro": "Yoğuşan suyu elle boşaltmak bazı evlerde birkaç adımlık iş, bazılarında ise her çevrimde dar bir koridordan geçmek demek. Kararı verirken kurutucunun yerini ve haznenin çıkış yönünü birlikte düşün.",
    "sections": [
      {
        "title": "Çekmeceyi çıkaracak yer var mı?",
        "paragraphs": [
          "Ölçü çizimindeki hazneyi kartonla taklit et. Kapağı açıkken çekmece tamamen çıkıyor mu? Üst üste kurulumda hazneye rahatça ulaşıp iki elle taşıyabilecek misin? Satıcıdan haznenin yerini gösteren gerçek bir fotoğraf iste."
        ]
      },
      {
        "title": "Gider teklifini ayrıştır",
        "paragraphs": [
          "Doğrudan tahliyeyi destekleyen modellerde hortumun kutuya dahil olup olmadığını kontrol et. Giderin uzaklığını ve yüksekliğini kurulumu yapacak servise bildir. Kullanılacak bağlantı için modele ait kılavuzu esas al."
        ]
      }
    ],
    "task": "Makinenin düşünülen yerini ve gideri aynı fotoğrafa al. Montaj dahil iki seçenek için yazılı teklif iste.",
    "table": {
      "head": [
        "Hazne",
        "Doğrudan tahliye"
      ],
      "rows": [
        [
          "Günlük iş",
          "Suyu boşaltma",
          "Bağlantı takibi"
        ],
        [
          "İlk kontrol",
          "Erişim yüksekliği",
          "Servis uygunluğu"
        ]
      ]
    }
  },
  "buzdolabi-net-hacim-raf-duzeni": {
    "intro": "Kişi başına tek bir litre değeri mutfağını tarif etmeyebilir. Haftada bir toplu alışveriş yapıyorsan en dolu gününü, her gün yemek hazırlıyorsan en büyük tencereni ölçerek başla.",
    "sections": [
      {
        "title": "Bölmeleri ayrı say",
        "paragraphs": [
          "Etiketteki soğutucu ve dondurucu hacimlerini iki sütuna yaz. Kullanmadığın fazladan dondurucu hacmi dolu bir sebze çekmecesini rahatlatmaz. Kapak rafının derinliğini sık aldığın şişenin tabanıyla karşılaştır."
        ]
      },
      {
        "title": "Kullanılabilir rafı dene",
        "paragraphs": [
          "Tencerenin çapını kulplarıyla, yüksekliğini kapağıyla ölç. Aynı boyutta bir kâğıt kalıp yap. Mağazada kalıp rafa otururken yanına bir saklama kabı koyacak yer kalıyor mu? Tek bir uzun şişe için bütün rafı sökmen gerekiyorsa bunu not al."
        ]
      }
    ],
    "task": "Alışverişten hemen sonra rafların fotoğrafını çek ve en sık üst üste koyduğun kapları belirle.",
    "table": {
      "head": [
        "Haftalık alışveriş",
        "Günlük yemek"
      ],
      "rows": [
        [
          "Ölçü",
          "Çekmece içi",
          "Raf aralığı"
        ],
        [
          "Tipik engel",
          "Dar çekmece ağzı",
          "Tencere kulpu"
        ]
      ]
    }
  },
  "derin-dondurucu-cekmeceli-mi-sandik-mi": {
    "intro": "Dondurucuda her akşam bir porsiyon yemek arıyorsan küçük paketlere erişim öne çıkar. Sezonda bir kez büyük kutular hazırlıyorsan en uzun paketin hangi bölmeye sığacağına bak.",
    "sections": [
      {
        "title": "Paketi kapıdan geçir",
        "paragraphs": [
          "Kullandığın en büyük kabı ölç. Çekmecenin tabanı geniş olsa bile çekmece yarım açıldığında kabın içeri girmesi zorlaşabilir. Sandıkta ise sepetin altındaki boşluğu ve kapağın üzerine denk gelen rafı hesaba kat."
        ]
      },
      {
        "title": "Sakladığını bulma deneyi",
        "paragraphs": [
          "Beş boş kutuya yemek adları yaz. Üst üste dizip en alttakini çıkar. Her seferinde dört kutuyu taşıyorsan sepet veya dikey dosyalama için ne kadar hacim ayıracağını düşün."
        ]
      }
    ],
    "task": "Boş kaplarla bir raf düzeni kur. Paketlerin isimlerini kapıyı açtığın yönden okuyup okuyamadığını dene.",
    "table": {
      "head": [
        "Çekmeceli",
        "Sandık tipi"
      ],
      "rows": [
        [
          "Erişim",
          "Önden",
          "Üstten"
        ],
        [
          "Kontrol",
          "Kapı açısı",
          "Kapak üstü boşluk"
        ]
      ]
    }
  },
  "buzdolabi-yillik-elektrik-farki": {
    "intro": "Etiketteki yıllık kWh değerini elektrik faturandaki uygun birim fiyatla çarparak yaklaşık yıllık gideri bulabilirsin. Farklı büyüklükteki iki cihazın enerji sınıfı aynı olsa da yıllık tüketimleri değişebilir.",
    "sections": [
      {
        "title": "Aynı kullanım alanını karşılaştır",
        "paragraphs": [
          "İki modelin soğutucu ve dondurucu hacmini yan yana yaz. Birinde ihtiyacın olan ayrı dondurucu bölmesi yoksa onu listenin dışına çıkar. Yıllık tüketim satırını başka bir cihazdaki yüz çevrim değeriyle karıştırma."
        ]
      },
      {
        "title": "Farkı liraya çevir",
        "paragraphs": [
          "Örnek etiketler yılda 210 ve 270 kWh gösteriyor. Aradaki 60 kWh farkı varsayımsal 4 TL ile çarparsan yılda 240 TL bulursun. Bu bir tarife tahmini değildir. Kendi tüketim kademene uyan fiyatı kullan."
        ]
      }
    ],
    "task": "Her iki ürün için satın alma fiyatına beş yıllık örnek enerji giderini ekle. Fiyat aynı kalsaydı hangisini seçerdin?",
    "table": {
      "head": [
        "Model A",
        "Model B"
      ],
      "rows": [
        [
          "Örnek yıllık tüketim",
          "210 kWh",
          "270 kWh"
        ],
        [
          "Aylık ortalama",
          "17,5 kWh",
          "22,5 kWh"
        ]
      ]
    }
  },
  "bulasik-makinesi-eco-programi": {
    "intro": "Program süresi tek başına enerji tüketimini göstermez. Makine suyu ısıtırken, püskürtürken ve beklerken aynı gücü çekmez. Uzun bir program, kirin yumuşaması için daha fazla süre kullanabilir.",
    "sections": [
      {
        "title": "Kılavuzdaki satırları eşleştir",
        "paragraphs": [
          "Eco ve hızlı programın önerilen kir düzeyini, parça sayısını ve kurutma adımını kontrol et. Hafif kirli bardaklarla dolu bir sepeti tencereli bir akşam yemeğiyle aynı koşul saymak yanıltır."
        ]
      },
      {
        "title": "Etiketteki birimleri ayır",
        "paragraphs": [
          "Etikette enerji 100 çevrim için 75 kWh, su çevrim başına 9 litre yazıyorsa 20 Eco çevriminde örnek sonuç 15 kWh ve 180 litredir. Hızlı programın tüketimi için kendi program tablosuna başvur."
        ]
      }
    ],
    "task": "İki programı aynı tür yükle denediğinde boşaltma saatini ve tekrar yıkanması gereken parçaları kaydet.",
    "table": {
      "head": [
        "Eco",
        "Hızlı"
      ],
      "rows": [
        [
          "İlk bakış",
          "Etiket çevrimi",
          "Program tablosu"
        ],
        [
          "Zaman planı",
          "Geceye sarkma",
          "Kurutma bitişi"
        ]
      ]
    }
  },
  "bulasik-makinesi-cekmeceli-mi-sepetli-mi": {
    "intro": "Üçüncü çekmece alt sepette yer açabilir ama uzun bardakların bulunduğu sıranın yüksekliğini de etkileyebilir. Sofranı toplarken en çok yer kaplayan parçadan başlayarak seçim yap.",
    "sections": [
      {
        "title": "Üst raf ayarını değiştir",
        "paragraphs": [
          "Mağazada izin alıp üst sepeti iki farklı yüksekliğe getir. Uzun bardak yukarıda dururken aşağıdaki büyük tabaklara ve püskürtme koluna ne kadar yer kaldığını incele. Çekmecenin bir kanadı kayıyorsa açık halini de dene."
        ]
      },
      {
        "title": "Boşaltma yolunu düşün",
        "paragraphs": [
          "Çıkarılabilir sepeti doğrudan mutfak çekmecesine taşıyabilirsin. Üst çekmecede kaşıkları baştan gruplarsan boşaltırken birkaçını birlikte alabilirsin. Hangisinin sana zaman kazandıracağını mutfak düzenin belirler."
        ]
      }
    ],
    "task": "En uzun bardağın ve en geniş tencerenin ölçüsünü yaz. İkisini aynı yerleşimde denemeden kapasite kararını kesinleştirme.",
    "table": {
      "head": [
        "Üst çekmece",
        "Çıkarılır sepet"
      ],
      "rows": [
        [
          "Kazanç",
          "Alt rafta alan",
          "Tek seferde taşıma"
        ],
        [
          "Ölçü",
          "Bardak yüksekliği",
          "Tencere tabanı"
        ]
      ]
    }
  },
  "camasir-makinesi-derinlik-olcusu": {
    "intro": "İlandaki gövde derinliği, makinenin banyoda kaplayacağı toplam mesafeden farklı olabilir. Kapak çıkıntısı, duvarın önündeki tesisat ve kullanım sırasında açılacak çekmeceyi ölçü planına ekle.",
    "sections": [
      {
        "title": "En dar noktayı işaretle",
        "paragraphs": [
          "Nişi zeminde, ortada ve tezgâhın altında ölç. Süpürgelik ya da öne çıkan vana hangi seviyede yer kaplıyor? Duvarın en öndeki sabit noktasından dolap kapağına kadar kalan mesafeyi kaydet."
        ]
      },
      {
        "title": "Çizimdeki okları oku",
        "paragraphs": [
          "Ürün çiziminde okun gövdede mi yoksa cam kapağın ucunda mı bittiğine bak. Arkada gereken boşluğu servisten teyit et. Aynı çıkıntıyı iki kez eklememek için ölçü başlangıçlarını kâğıda çiz."
        ]
      }
    ],
    "task": "Zemine kâğıt bantla makine sınırını çiz. Deterjan çekmecesi ve banyo kapısının hareketini de dene.",
    "table": {
      "head": [
        "Kapalı konum",
        "Kullanım konumu"
      ],
      "rows": [
        [
          "Ölçü",
          "En ön çıkıntı",
          "Kapı açılma yayı"
        ],
        [
          "Engel",
          "Vana",
          "Karşı dolap"
        ]
      ]
    }
  },
  "camasir-makinesi-devir-secimi": {
    "intro": "Sıkma devri, tamburun bir dakikada yaptığı dönüşü gösterir. Evde hissedeceğin farkı anlamak için kullandığın programdaki devir sınırına, sıkma sesine ve çamaşırda kalan neme birlikte bak.",
    "sections": [
      {
        "title": "Gerçek programını kontrol et",
        "paragraphs": [
          "Kılavuzda en sık kullandığın iki programı bul. Hassas program her iki modelde de aynı düşük devirle sınırlıysa aradaki farkı ancak uygun diğer yüklerde kullanabileceksin. Bakım talimatını aşma."
        ]
      },
      {
        "title": "Kalan nemi ölç",
        "paragraphs": [
          "Aynı havluları kuruyken ve sıkma sonrasında tart. Kuru ağırlık iki kilo, sıkma sonrası üç kiloysa kumaşta yaklaşık bir kilo su kalmıştır. İki denemede aynı yük ve aynı tartıyı kullan."
        ]
      }
    ],
    "task": "İki aday için aynı programda seçilebilir en yüksek devri, sıkma sınıfını ve ses değerini tek satırda karşılaştır.",
    "table": {
      "head": [
        "Askıda kurutma",
        "Makinede kurutma"
      ],
      "rows": [
        [
          "İzlenecek ölçü",
          "Kuruma süresi",
          "Kurutucu süresi"
        ],
        [
          "Ek kontrol",
          "Kırışıklık",
          "Program sınırı"
        ]
      ]
    }
  },
  "ankastre-firin-tepsi-olcusu": {
    "intro": "Fırının dış genişliği standart görünse bile içerideki raylar, fan çıkıntısı ve kapak camı büyük kabına ayrılan alanı değiştirir. Litre değerinin yanına en geniş tepsinin gerçek ölçülerini ekle.",
    "sections": [
      {
        "title": "Kenarları dahil et",
        "paragraphs": [
          "Tarifte yazan 32 cm çoğu zaman pişirme alanını tarif eder. Taşan kenarları ve kulplarıyla dıştan dışa en uzun mesafeyi al. Yuvarlak kapta çap kadar iki kulp arasını da ölç."
        ]
      },
      {
        "title": "Raf düzenini dene",
        "paragraphs": [
          "Tepsinin doğrudan raylara mı geçtiğini yoksa tel ızgara üzerine mi oturduğunu satıcıya sor. Izgara üzerinde kullanacaksan düz destek yüzeyinin ölçüsünü ve üreticinin istediği çevre boşluklarını kontrol et."
        ]
      }
    ],
    "task": "Soğuk teşhir fırınında kâğıt kalıpla deneme yap. Eski tepsiler uymuyorsa yenileme giderini fiyata ekle.",
    "table": {
      "head": [
        "Geniş tepsi",
        "Derin kap"
      ],
      "rows": [
        [
          "Dar nokta",
          "Yan raylar",
          "Üst raf"
        ],
        [
          "İkinci ölçü",
          "Ön kenar",
          "Kapak yüksekliği"
        ]
      ]
    }
  },
  "mikrodalga-tabak-capini-secme": {
    "intro": "Dönen cam tablanın çapı ile içine koyabileceğin en büyük kabın dış ölçüsü aynı şey olmayabilir. Dikdörtgen bir saklama kabı kapaktan geçse bile dönüş sırasında arka köşeye takılabilir.",
    "sections": [
      {
        "title": "Köşegeni hesapla",
        "paragraphs": [
          "Örneğin dıştan 24 × 18 cm olan bir kabın köşegeni 30 cm’dir. Tam ortadan döndüğünde köşeler yaklaşık 30 cm çapında bir daire çizer. Kulp varsa en geniş izi yeniden ölç."
        ]
      },
      {
        "title": "Tabansız alanı ayır",
        "paragraphs": [
          "Düz tabanlı modellerde dönüş yayı gerekmeyebilir. Yine de yüksekliği, kapı açıklığını ve üreticinin yerleşim koşullarını incele. Sadece mikrodalga kullanımına uygun işaretli kapları kullan."
        ]
      }
    ],
    "task": "Kabın izini kâğıda çizip merkezden döndür. Bu denemeyi tezgâhta yap ve çıkan çapı cihazın iç çizimiyle karşılaştır.",
    "table": {
      "head": [
        "Yuvarlak tabak",
        "Dikdörtgen kap"
      ],
      "rows": [
        [
          "Ölçüm",
          "Dış çap",
          "En uzun köşegen"
        ],
        [
          "İkinci kontrol",
          "Yüksek kenar",
          "Yan kulplar"
        ]
      ]
    }
  },
  "bulasik-makinesi-su-tuketimi": {
    "intro": "Az litre yazan cihazın eve getirdiği toplam farkı görmek için önce kaç kez çalışacağını tahmin et. Küçük makineyi her gün iki kez çalıştırmak büyük modeldeki tek çevrimden daha fazla su tüketebilir.",
    "sections": [
      {
        "title": "Çevrimleri say",
        "paragraphs": [
          "Bir hafta boyunca seçtiğin programı ve kaç sepet yıkadığını yaz. Eco için etiketteki litre değerini kullan. Yoğun yıkama için kılavuzdaki satıra geç. Program bir aralık veriyorsa düşük ve yüksek toplamı ayrı hesapla."
        ]
      },
      {
        "title": "Birimleri eşitle",
        "paragraphs": [
          "Çevrim başına 9 litre kullanan bir makine ayda 24 kez çalışırsa 216 litre, yani 0,216 metreküp su kullanır. Faturaya etkisini tahmin etmek için metreküp birim fiyatına bak. Sabit bedelleri bu farkın dışında tut."
        ]
      }
    ],
    "task": "Bir ayın toplam tüketimini litre ve metreküp olarak yaz. Enerji giderini ayrı hesaplayıp iki sonucu birlikte değerlendir.",
    "table": {
      "head": [
        "Küçük örnek",
        "Büyük örnek"
      ],
      "rows": [
        [
          "Çevrim",
          "7 litre",
          "10 litre"
        ],
        [
          "Aylık çalışma",
          "40 kez",
          "24 kez"
        ]
      ]
    }
  },
  "ankastre-mi-solo-bulasik-makinesi-mi": {
    "intro": "Aynı genişlikte iki bulaşık makinesi mutfakta farklı iş çıkarabilir. Tam ankastre model mobilya kapağıyla bütünleşir. Solo model kendi ön yüzüyle gelir. İlk kararın dolap projesini değiştirip değiştiremeyeceğin olsun.",
    "sections": [
      {
        "title": "Kapağı kim hazırlıyor?",
        "paragraphs": [
          "Tam ankastre için panelin ölçü ve ağırlık aralığını üreticinin montaj çiziminden al. Mobilyacının teklifinde panel, kulp ve delik işçiliğinin bulunup bulunmadığını sor. Süpürgeliğe çarpan bir panel tam açılmayabilir."
        ]
      },
      {
        "title": "Taşınma ihtimalini hesaba kat",
        "paragraphs": [
          "Solo modelde üst tablanın çıkarılabildiğini varsayma. Mevcut tezgâh altı yüksekliğini cihazın izin verilen kurulum ölçüsüyle eşleştir. Kiradaysan sökümden sonra dolabın nasıl geri döneceğini planla."
        ]
      }
    ],
    "task": "Cihaz, mobilya, teslim ve kurulum için dört ayrı tutar iste. Karar vermeden önce kapı açılma çizimini mutfak planına yerleştir.",
    "table": {
      "head": [
        "Tam ankastre",
        "Solo"
      ],
      "rows": [
        [
          "Ön yüz",
          "Mobilya paneli",
          "Hazır kapak"
        ],
        [
          "Teklif kalemi",
          "Panel işçiliği",
          "Boşluğa uyum"
        ]
      ]
    }
  },
  "laptop-mu-tablet-mi": {
    "intro": "Sabah PDF üzerine not alıyor, öğlen arkadaşlarınla sunum hazırlıyor, akşam ödevi okulun sistemine yüklüyorsun. Hangi cihazı taşıyacağını belirleyen iş çoğu zaman günün sonundaki o beş dakika. Dosyayı istenen biçimde teslim edemiyorsan hafif bir çantanın keyfi kısa sürer.",
    "sections": [
      {
        "title": "En zor dosyanı yanında götür",
        "paragraphs": [
          "Kişisel bilgi içermeyen bir ödev kopyası hazırla. İçinde tablo, dipnot ve görsel olsun. Düşündüğün cihazda bir satırı değiştir, sayfa sonlarını kontrol et ve PDF olarak dışa aktar. Ardından iki belgeyi yan yana aç. Gerekli uygulamanın okul hesabınla bu cihazda hangi özellikleri sunduğunu da kontrol et.",
          "Kalemle not tutmak önceliğinse küçük bir denklem yazıp sil. Elin ekrana değdiğinde çizginin bozulup bozulmadığına bak. Klavyeyle çalışıyorsan denemeyi masadan sonra dizinin üzerinde de tekrarla."
        ]
      },
      {
        "title": "Çantanın tamamını fiyatlandır",
        "paragraphs": [
          "Örnek bir sepette tablet 16.000 TL, klavye 3.000 TL, kalem 2.000 TL ve bağlantı adaptörü 750 TL olsun. Toplam 21.750 TL eder. İhtiyacın olan girişleri taşıyan 21.000 TL’lik bir laptopla arada 750 TL kalır. Kalem kullanmayacaksan aynı hesap tabletin lehine döner.",
          "Evde zaten bir bilgisayarın varsa okulda yapman gereken işleri ayrı değerlendir. Tek cihazla çalışacaksan teslim aşamasında başka bir bilgisayara ihtiyaç duyup duymadığın belirleyici olsun."
        ]
      }
    ],
    "task": "Deneme sırasında yardım aldığın her adımı yaz. Haftada kaç kez aynı yardıma ihtiyaç duyacağını düşün.",
    "table": {
      "head": [
        "Laptop",
        "Tablet"
      ],
      "rows": [
        [
          "Örnek cihaz",
          "21.000 TL",
          "16.000 TL"
        ],
        [
          "Ek donanım",
          "Gerekmediği varsayılıyor",
          "5.750 TL"
        ],
        [
          "Toplam",
          "21.000 TL",
          "21.750 TL"
        ]
      ]
    }
  },
  "robot-supurge-mi-dikey-supurge-mi": {
    "intro": "Akşam mutfakta beş dakikada toplanan kırıntılar mı seni yoruyor, hafta sonu bütün odaları dolaşmak mı? İki işin toplamı aynı süreyi alsa bile çözümü farklı olabilir. Bir hafta boyunca süpürgeyi her eline aldığında nerede, neden ve kaç dakika kullandığını kaydet.",
    "sections": [
      {
        "title": "Robotun tek başına ulaşabildiği yerleri boya",
        "paragraphs": [
          "Basit bir ev planı çiz. Kapalı kalan odaları, alçak mobilyaları, merdivenleri ve yerde duran kabloları işaretle. Geçişlerdeki en yüksek eşiği ve kanepenin altındaki en alçak noktayı ölç. Aday modelin ölçüleriyle karşılaştırırken istasyona dönüş yolunu da hesaba kat.",
          "Örneğin haftalık 90 dakikanın 50 dakikası açık zeminde, 25 dakikası koltuklarda, 15 dakikası merdivenlerde geçiyorsa robotun devralabileceği bölüm en iyi ihtimalle 50 dakikadır. Zemini hazırlama ve fırça temizliği de bu kazançtan düşer."
        ]
      },
      {
        "title": "Kısa temizliklerin başlangıç maliyeti",
        "paragraphs": [
          "Dikey süpürge için mağazada koltuk başlığını takıp çıkar. Cihazı dolaptan alıp kullanıma hazır hâle getirmeyi, sonra hazneyi boşaltmayı dene. Gün içinde dört kısa temizlik yapıyorsan her seferinde yaşanan küçük bir zorluk, toplam deneyimin büyük parçasıdır.",
          "Açık zemin ağırlıklı bir evde zamanlanmış temizlik cazip olabilir. En büyük dert koltuk tüyüyse mevcut süpürgeye uyumlu bir başlığı da üçüncü seçenek olarak fiyatlandır."
        ]
      }
    ],
    "task": "Bir haftalık kayıtta en çok süre alan iki işi daire içine al. İki adayın bu işleri nasıl bitirdiğini ayrı ayrı tarif et.",
    "table": {
      "head": [
        "Robot",
        "Dikey"
      ],
      "rows": [
        [
          "Açık alan",
          "Zamanlanmış tur",
          "Elle yönlendirme"
        ],
        [
          "Koltuk",
          "Ek çözüm gerekir",
          "Başlık uyumu"
        ],
        [
          "Hazırlık",
          "Zemin toplama",
          "Şarj ve hazne"
        ]
      ]
    }
  },
  "indirimli-urun-gercekten-ucuz-mu": {
    "intro": "Bir sitede telefonun yanında kulaklık hediye, diğerinde doğrudan indirim var. Hediye için yazılan 1.500 TL’yi ilk fiyatın içinden çıkarınca paket daha iyi görünüyor. Peki o kulaklığı bugün kendi paranla alır mıydın?",
    "sections": [
      {
        "title": "Önce ürünleri eşitle",
        "paragraphs": [
          "İki sekmede de tam model kodunu, depolama alanını, ürünün durumunu ve kutu içeriğini aç. Aynı ismin altında farklı seçenekler bulunabilir. Seçtiğin rengin fiyatı değiştirip değiştirmediğine bak. Kuponu uyguladıktan sonra ödeme adımında görünen tutarı kaydet.",
          "Karşılaştırmayı aynı teslimat adresiyle yap. Yalnız kampanyadan yararlanmak için başlatacağın ücretli üyeliği ve kupon alt sınırını tamamlamak için eklediğin ürünü de hesaba kat."
        ]
      },
      {
        "title": "Hediyenin sana göre değeri",
        "paragraphs": [
          "Birinci sepet kulaklıkla birlikte 19.400 TL, ikinci sepet kargoyla 18.650 TL olsun. Paket için fazladan 750 TL ödüyorsun. Zaten elinde sevdiğin bir kulaklık varsa ikinci sepet daha az para gerektirir. Hediye modelini ayrıca 900 TL’ye almayı planladıysan paket 150 TL kazandırır.",
          "Aynı hesabı “ikinci ürüne indirim” teklifinde de yapabilirsin. İkinci ürünü çıkarıp toplamın ne kadar düştüğünü gör. Fark, o ürün için bugün vereceğin gerçek tutardır."
        ]
      }
    ],
    "task": "Kampanya görselini kapat. İki sepetin içeriğini ve son tutarını bir arkadaşına tek cümlede anlatabiliyorsan karşılaştırmaya hazırsın.",
    "table": {
      "head": [
        "Paket",
        "Tek ürün"
      ],
      "rows": [
        [
          "Örnek fiyat",
          "19.400 TL",
          "18.650 TL"
        ],
        [
          "Aksesuar",
          "Dahil",
          "900 TL varsayımı"
        ],
        [
          "Aksesuar gerekirse",
          "19.400 TL",
          "19.550 TL"
        ]
      ]
    }
  },
  "ikinci-el-laptop-ilani": {
    "intro": "“Temiz kullanıldı” yazan iki ilandan biri tek bir kapak fotoğrafı, diğeri loş ışıkta çekilmiş on fotoğraf içeriyor. Hangisinin durumunu daha iyi biliyorsun? Fotoğraf sayısından çok, göstermediği alanlara bakarak başlayabilirsin.",
    "sections": [
      {
        "title": "Dört görüntüde ne aramalı?",
        "paragraphs": [
          "Açık renkli düz bir ekran görüntüsü iste. Kameranın yansımasıyla ekran üzerindeki izi ayırt edemiyorsan ikinci bir açı rica et. Klavyeye tepeden bakılan karede tuş dizilimini ve aşınmış harfleri incele. Özellikle Türkçe karakterleri sık yazıyorsan dizilimi sonradan fark etmek can sıkabilir.",
          "Sağ ve sol kenarların yakın çekiminde her gün kullanacağın bağlantıların yerini kontrol et. Son karede ekran yarı açıkken menteşeler ve alt kapağın birleştiği köşeler görünsün. Bir açıklık fark edersen daha önce onarım yapılıp yapılmadığını sor."
        ]
      },
      {
        "title": "Satıcıya gönderebileceğin mesaj",
        "paragraphs": [
          "“Merhaba, cihazı harici ekranla kullanacağım. İki yanının ve klavyenin gün ışığında fotoğrafını paylaşabilir misiniz? Açık renkli bir sayfayı ve menteşeleri de görmek isterim. Kişisel bilgiler ve seri numarası kapalı kalabilir.”",
          "Fotoğraf üzerinden pil süresini veya portların işlevini anlayamazsın. Görüşmeye kendi adaptörünü ve örnek bir dosyayı götür. İlandaki iddiaları denemek için zaman ayırıp ayıramayacağını önceden netleştir."
        ]
      }
    ],
    "task": "İlanda cevapsız kalan iki soruyu not et. İlk sıraya, cevabı olumsuzsa alışverişten vazgeçeceğin soruyu koy.",
    "table": {
      "head": [
        "İlanda",
        "Görüşmede"
      ],
      "rows": [
        [
          "Ekran",
          "Açık arka plan",
          "İki farklı açı"
        ],
        [
          "Klavye",
          "Tuş dizilimi",
          "Yazı denemesi"
        ],
        [
          "Bağlantı",
          "Kenar fotoğrafı",
          "Kendi kablonla deneme"
        ]
      ]
    }
  },
  "kabin-valizi-mi-sirt-cantasi-mi": {
    "intro": "Üç gecelik bir seyahate iki kişi aynı miktarda eşya götürebilir. Biri havalimanından otele taksiyle giderken diğeri iki aktarma yapıp taş sokaklarda yürüyecekse aynı çanta ikisine de rahat gelmeyebilir. Karar için kapıdan kapıya rotanı yaz.",
    "sections": [
      {
        "title": "Tekerleğin yerden kesildiği anlar",
        "paragraphs": [
          "Merdivenleri, dar geçişleri ve çantayı üst rafa kaldıracağın noktaları say. Uzun ve düz koridorlarda valizi sürüklemek rahat olabilir. Çok sayıda merdivende ise bir elini sürekli valize ayırırsın. Sırt çantasıyla kalabalık bir araçta otururken onu nereye koyacağını düşün.",
          "Bir de yolda kaç kez içini açacağını tahmin et. Kulaklık, bilet ve şarj aletine erişmek için ana bölmeyi açman gerekiyorsa küçük bir dış cep, birkaç litre ek hacimden daha değerli olabilir."
        ]
      },
      {
        "title": "Boş ölçüye aldanma",
        "paragraphs": [
          "Yanına alacağın ayakkabı, kıyafet ve elektronik eşyaları mevcut bir çantaya doldur. En geniş noktayı ölç. Yumuşak bir çantanın dolduğunda öne doğru kabardığını, valizde tekerlek ve sapın yer kapladığını görebilirsin.",
          "Uçacaksan biletindeki bagaj türünü ve taşıyıcının ölçü tarifini aç. Koltuk altı çantasıyla üst dolap için verilen hakkı ayrı kontrol et. Dönüşte ekleyeceğin eşyaları da provaya kat."
        ]
      }
    ],
    "task": "Çantayı doldurduktan sonra kapıdan çıkıp anahtarını bulmayı ve oturmadan montunu çıkarmayı dene. Hangi hareket zor geldi?",
    "table": {
      "head": [
        "Valiz",
        "Sırt çantası"
      ],
      "rows": [
        [
          "Düz koridor",
          "Tekerlekler",
          "Sırtta taşıma"
        ],
        [
          "Merdiven",
          "Elle kaldırma",
          "Askı ayarı"
        ],
        [
          "Ölçüm",
          "Sap ve tekerlek",
          "Dolu cepler"
        ]
      ]
    }
  },
  "telefon-hafizasi-ne-kadar-olmali": {
    "intro": "Yeni telefonda daha fazla depolamaya geçmek için istenen farkı görüyorsun. Kararın ilk ipucu eski telefonunun depolama ekranında. Toplam kullanılan alanı kaydet ve içeriğini fotoğraf, uygulama, indirilen dosya ve sistem olarak ayır.",
    "sections": [
      {
        "title": "Bir aylık arşivin ne kadar yer tutuyor?",
        "paragraphs": [
          "Bugün silmeye razı olduğun eski indirmeleri belirle. Düzenli dinlediğin çevrimdışı müzikleri ve mesajlaşma uygulamalarındaki medyayı da düşün. Alan ihtiyacını hesaplarken her hafta temizlik yapacağını varsaymak yerine bugün gerçekten uyguladığın alışkanlığı kullan.",
          "Yeni dosyaların boyutunu görmek için geçen ay çektiğin fotoğraf ve videolardan bir albüm oluştur. Tatil ayını seçtiysen sonucu sıradan bir ayla karşılaştır. Buluta kopyaladığın ama cihazda da tuttuğun dosyalar yer kaplamaya devam edebilir."
        ]
      },
      {
        "title": "Üç yıllık basit hesap",
        "paragraphs": [
          "Bugünkü kullanımı 72 GB, ayda cihazda kalan yeni veriyi 1,5 GB kabul edelim. Otuz altı ayda 54 GB eklenir ve tahmin 126 GB’a gelir. Uygulamalar büyürse veya yeni cihazın sistemi daha fazla alan isterse 128 GB seçeneğinde hareket alanın daralır.",
          "Her ay yalnızca 0,5 GB ekliyorsan aynı hesap 90 GB verir. Bu durumda daha büyük kapasite için ödeyeceğin farkı, düzenli arşiv tutmak için harcayacağın zamanla birlikte değerlendir."
        ]
      }
    ],
    "task": "Bir ay arayla iki depolama ekranı kaydet. Aradaki farkın tek seferlik bir oyun kurulumundan mı, sürekli büyüyen arşivden mi geldiğini incele.",
    "table": {
      "head": [
        "Yoğun kullanım",
        "Hafif kullanım"
      ],
      "rows": [
        [
          "Başlangıç",
          "72 GB",
          "72 GB"
        ],
        [
          "Ayda eklenen",
          "1,5 GB",
          "0,5 GB"
        ],
        [
          "36 ay sonra",
          "126 GB",
          "90 GB"
        ]
      ]
    }
  },
  "camasir-kurutma-makinesi-kapasitesi": {
    "intro": "Dokuz kiloluk bir çamaşır makinesi alıyorsan kurutucunun da dokuz kilo olması gerektiğini düşünebilirsin. Kararı en dolu sepetindeki çamaşırların hangilerinin gerçekten kurutucuya girdiği belirler. Önce son üç yıkamayı hatırla.",
    "sections": [
      {
        "title": "Sepeti programlara göre ayır",
        "paragraphs": [
          "Havlu, günlük kıyafet ve nevresim yüklerini ayrı yaz. Bakım etiketine göre asacağın parçaları çıkar. Kalanların kuru ağırlığını ölçmek için çamaşırları yıkamadan önce tart. Sepetin kendi ağırlığını düşmeyi unutma.",
          "Örnek bir günde yedi kilogramlık yükün iki kilogramını askıda kurutuyorsan makineye beş kilogramlık bölüm kalır. Havlu gününde ise yedi kilogramın tamamını kurutmak isteyebilirsin. Karar verirken bu iki günün ayda kaç kez tekrarlandığını düşün."
        ]
      },
      {
        "title": "Program tablosunda iki satır bul",
        "paragraphs": [
          "İki makinenin de kullanım kılavuzunda en sık seçeceğin programı aç. O programın izin verdiği yükü ve belirtilen süreyi yan yana yaz. Ön paneldeki kapasitenin bütün programlarda geçerli olduğunu varsayma.",
          "Arka arkaya iki yük yıkıyorsan ilk kurutma devam ederken ikinci yükün nerede bekleyeceğini planla. Kurutma süresi veya yükü ikiye bölme zorunluluğu, pazar gününü beklediğinden daha çok etkileyebilir."
        ]
      }
    ],
    "task": "Satıcıdan modelin program tablosunu göstermesini iste. Özellikle en yoğun çamaşır gününün kaç kurutma turu gerektireceğini hesapla.",
    "table": {
      "head": [
        "Günlük kıyafet",
        "Havlu"
      ],
      "rows": [
        [
          "Örnek yük",
          "7 kg",
          "7 kg"
        ],
        [
          "Askıda kuruyan",
          "2 kg",
          "0 kg"
        ],
        [
          "Kurutucuya giden",
          "5 kg",
          "7 kg"
        ]
      ]
    }
  },
  "urun-yorumlari-nasil-okunur": {
    "intro": "Yüzlerce olumlu yorumun arasında “iki saat sonra rahatsız ediyor” yazan bir kulaklık kullanıcısı gördün. Çevrim içi toplantıların gün boyu sürüyorsa bu tek cümle araştırmaya değer. İlk adım, seni üründen vazgeçirecek soruyu henüz yorumlara girmeden yazmak.",
    "sections": [
      {
        "title": "İlk üç eleme",
        "paragraphs": [
          "Önce varyanta bak. Aynı satış sayfasında kablolu ve kablosuz seçenekler bir arada gösteriliyorsa pil yorumunun hangi modele ait olduğunu doğrula. Ardından ambalaj, teslimat ve satıcı iletişimi hakkındaki notları ayrı tut. Son olarak kullanım süresini ara. Kutuyu yeni açan biriyle altı aydır kullanan biri farklı konularda bilgi verebilir.",
          "Bu aşamada bir not kâğıdına iki sütun aç. Solda gözlenen olayı, sağda hangi koşulda yaşandığını belirt. “Çok kötü” ifadesi tek başına bu sütunları doldurmaya yetmez."
        ]
      },
      {
        "title": "Tekrar ve karşı örnek ara",
        "paragraphs": [
          "Dördüncü adım aynı sorunu farklı tarihlerde ve farklı ifadelerle anlatan kişileri bulmak. Beşinci adım ise tam tersini söyleyen bir kişinin koşullarını okumak. Örneğin gözlük kullananlarla kullanmayanlar kulaklığın baskısını farklı tarif edebilir.",
          "Yorumlardan kesin bir arıza oranı çıkaramazsın. Tekrarlanan ayrıntıları mağazada deneyebileceğin bir soruya çevir. Bir robot süpürge için bu soru, evindeki eşik yüksekliğini geçip geçemeyeceği olabilir."
        ]
      }
    ],
    "task": "En yararlı üç yorumu tek cümlede özetle. Cümlende koşul, gözlem ve denenecek özellik birlikte yer alsın.",
    "table": {
      "head": [
        "İlk izlenim",
        "Uzun kullanım"
      ],
      "rows": [
        [
          "Teslimat",
          "Paket durumu",
          "Yedek erişimi"
        ],
        [
          "Konfor",
          "İlk dakika",
          "Uzun oturum"
        ],
        [
          "Kontrol",
          "Doğru varyant",
          "Benzer koşullar"
        ]
      ]
    }
  },
  "ikinci-el-telefon-pil-masrafi": {
    "intro": "Aynı kapasitede iki telefon buldun. Birinin satıcısı pilin gün içinde tekrar şarj istediğini söylüyor. Diğeri yakın zamanda değişim yapıldığını belirtiyor. İkinci ilan için ne kadar fazla ödemeye razı olacağını görmek için önce ikisinin de aynı koşullarda çalıştığını varsaymadan bir tablo kur.",
    "sections": [
      {
        "title": "Servisten hangi bilgiyi istemeli?",
        "paragraphs": [
          "Tam model koduyla bir servis teklifi al. İşçilik, kullanılan parça ve teslim süresi hakkında bilgi iste. Satıcının değişim yapıldı dediği cihaz için işlem tarihini ve parça bilgisini gösteren, kişisel alanları kapatılmış belgeyi sor. Belge yoksa bunu belirsizlik olarak kaydet.",
          "Telefonu görüşmede kısa süre denemek gün boyu nasıl çalışacağını tam olarak göstermez. Kendi kullanımını düşün. Günün çoğunu şarj imkânı olan bir masada geçiriyorsan, dışarıda çalışan birine göre pil süresine daha az önem verebilirsin."
        ]
      },
      {
        "title": "İki farklı sonuç hesapla",
        "paragraphs": [
          "İlk telefonun 12.500 TL, diğerinin 14.000 TL olduğunu varsayalım. İlkine hemen 1.800 TL’lik işlem gerekirse toplam 14.300 TL’ye çıkar. İşlem gerekmiyorsa ilk seçenek 1.500 TL daha ucuz kalır. İkinci telefonun da masrafsız olduğunu ayrıca doğrulamalısın.",
          "Servis süresince kullanacağın yedek cihaz yoksa teslim süresini fiyatın yanına yaz. Aradaki birkaç yüz liranın senin için kaç günlük bekleyişe değeceğini belirle."
        ]
      }
    ],
    "task": "Farkı kapatan masrafı bulmak için yüksek fiyattan düşük fiyatı çıkar. Alacağın servis teklifini bu eşikle karşılaştır.",
    "table": {
      "head": [
        "İlk ilan",
        "İkinci ilan"
      ],
      "rows": [
        [
          "Bedel",
          "12.500 TL",
          "14.000 TL"
        ],
        [
          "Varsayılan ek gider",
          "1.800 TL",
          "0 TL"
        ],
        [
          "Toplam",
          "14.300 TL",
          "14.000 TL"
        ]
      ]
    }
  },
  "calisma-masasi-derinligi": {
    "intro": "İlanda geniş görünen bir masa, monitörün ayağıyla açık bir defteri aynı anda taşıyamayabilir. Özellikle görüntülü görüşme sırasında not alıyorsan, çalıştığın yüzeyin derinliği en az genişliği kadar önem taşır.",
    "sections": [
      {
        "title": "Mutfak masasında bir sınır çiz",
        "paragraphs": [
          "Düşündüğün ölçüyü mevcut masanda kolayca sökülen bir bantla işaretle. Ekran ayağının kapladığı alanı kartondan kes. Klavyeyi, fareyi ve en sık kullandığın defteri yerleştir. Kablo uçlarının arkada kaplayacağı alanı da bir şeritle göster.",
          "Örneğin 60 cm derinlikte bir yüzeyde arka pay 6 cm, ayak 22 cm ve klavye 15 cm yer tutuyorsa bu parçaları arka arkaya dizdiğinde 17 cm kalır. Ayak şekline göre klavye kısmen altına girebilir. Bu yüzden ölçüleri doğrudan topladıktan sonra düzeni bir de fiziksel olarak dene."
        ]
      },
      {
        "title": "Sandalyeyi geriye çekince",
        "paragraphs": [
          "Defteri kapatmadan klavyeye geç, sonra fareyle geniş bir hareket yap. Kahve fincanına uzanırken dirseğinin neye çarptığını fark et. Çekmece varsa dizlerin için kalan boşluğu ayrıca ölç.",
          "Masanın odadaki yerini de yerde bantla göster. Koltuğu geriye çektiğinde dolap kapağının açılabildiğinden ve odadan rahatça çıkabildiğinden emin ol."
        ]
      }
    ],
    "task": "Aynı provayı iki aday derinlikte yap. Fazladan on santimetreyi masada mı yoksa odanın geçişinde mi kullanmak istediğine karar ver.",
    "table": {
      "head": [
        "60 cm masa",
        "70 cm masa"
      ],
      "rows": [
        [
          "Arka pay",
          "6 cm",
          "6 cm"
        ],
        [
          "Ayak ve klavye",
          "37 cm",
          "37 cm"
        ],
        [
          "Kalan",
          "17 cm",
          "27 cm"
        ]
      ]
    }
  },
  "televizyon-mu-projeksiyon-mu": {
    "intro": "Haftada bir film gecesi hayaliyle büyük bir görüntü istiyorsun. Oysa ekranı en çok sabah kahvaltısında ve pazar öğleden sonra açıyor olabilirsin. Bir hafta izleme saatlerini kaydet. Ardından salonu üç farklı anda incele.",
    "sections": [
      {
        "title": "Öğleden sonra pencerenin karşısında",
        "paragraphs": [
          "Görüntünün geleceği duvara günün en aydınlık saatinde bak. Güneşin vurduğu bölgeyi ve koltuktan görünen yansımaları not et. Perdeyi kapatmayı dene. Bu sırada odadaki başka birinin okumaya veya çalışmaya devam edip edemeyeceğini düşün.",
          "Akşam için düşündüğün görüntü alanının dört köşesini kâğıtla işaretle. Altyazının geleceği alt kenar, masadaki eşyanın arkasında kalıyor mu? Projeksiyon düşünüyorsan modelin mesafe tablosunda bu genişlik için gereken konumu bul. O noktada raf, priz ve kablo güzergâhı var mı?"
        ]
      },
      {
        "title": "Yirmi dakikalık bir mola",
        "paragraphs": [
          "Kısa bir bölüm izlemek istediğinde kaç işlem yapacağını say. Perdeyi indirmek, ses sistemini açmak ve cihazı yerleştirmek her seferinde gerekiyorsa bu düzeni sürdürmek zor gelebilir. Sabit bir kurulum bu hesabı değiştirebilir.",
          "İki teklif hazırlarken televizyona ayak veya askı, projeksiyona gerekirse perde, ses ve kurulum bedeli ekle. Kullanacağın yayın uygulamasını iki düzende de nasıl açacağını doğrula."
        ]
      }
    ],
    "task": "En sık izlediğin saatte aynı koltuğa otur. Seçimini, odanın o anda gerçekten nasıl kullanıldığına göre yap.",
    "table": {
      "head": [
        "Televizyon",
        "Projeksiyon"
      ],
      "rows": [
        [
          "Yerleşim",
          "Ayak veya askı",
          "Mesafe ve yüzey"
        ],
        [
          "Gündüz",
          "Yansıma",
          "Perde ihtiyacı"
        ],
        [
          "Akşam",
          "İzleme açısı",
          "Ses ve konum"
        ]
      ]
    }
  },
  "buzdolabi-kapidan-gecer-mi": {
    "intro": "Mutfaktaki boşluk buzdolabından dört santimetre geniş olabilir. Yine de asansör kapısı veya antredeki dik dönüş teslimatı durdurabilir. Siparişten önce telefonunda iki ayrı not aç. Birinde taşıma ölçüleri, diğerinde cihazın çalışacağı alan olsun.",
    "sections": [
      {
        "title": "Girişten mutfağa kadar yürü",
        "paragraphs": [
          "Apartman kapısı açıkken kullanılabilen en dar açıklığı ölç. Kapı kolu, süpürgelik ve korkuluk gibi çıkıntıları kaydet. Asansörde kapı genişliğiyle birlikte kabin derinliğini ve yüksekliğini yaz. Merdiven kullanılacaksa sahanlığın iki yönünü de ölç.",
          "Satıcıdan ambalajlı ölçüleri iste. Örneğin çıplak gövdesi 70 cm, kutusu 76 cm olan bir model için 74 cm açıklık sorun yaratır. Ambalajın nerede açılabileceğini ve dar dönüşte hangi koşulların gerektiğini teslimat ekibine sor. Tek başına genişlik ölçüsü bir köşenin dönülebileceğini göstermez."
        ]
      },
      {
        "title": "Kapak açıldığında kalan alan",
        "paragraphs": [
          "Mutfakta genişliği zemine yakın noktada ve tezgâh hizasında ayrı ölç. Üreticinin kurulum şemasında belirttiği boşlukları ekle. Priz veya arkadaki çıkıntı yüzünden cihazın beklediğinden fazla öne gelip gelmediğini hesapla.",
          "Buzdolabı duvarın yanındaysa sebze çekmecesini tamamen çıkarabilmek için kapağın ne kadar açılması gerektiğini öğren. Kartonla kapağın hareketini canlandırmak tezgâh köşesini fark etmeyi kolaylaştırır."
        ]
      }
    ],
    "task": "Teslimat ekibine en dar üç noktayı ölçü ve fotoğrafla birlikte ilet. Taşıma koşullarını siparişten önce netleştir.",
    "table": {
      "head": [
        "Taşıma",
        "Kurulum"
      ],
      "rows": [
        [
          "Ölçü",
          "Ambalajlı",
          "Gövde ve boşluk"
        ],
        [
          "Engel",
          "Sahanlık",
          "Kapak yayı"
        ],
        [
          "Kontrol",
          "Dar dönüş",
          "Çekmece çıkışı"
        ]
      ]
    }
  },
  "yazici-sayfa-maliyeti": {
    "intro": "Evde ayda birkaç belge basarken okullar açılınca haftada onlarca sayfaya çıkabilirsin. Bu nedenle yazıcı seçimine son birkaç ayın baskı sayısıyla başla. Siyah metin ve renkli görselleri ayrı say. İki aday için aynı tür baskının verimini kullan.",
    "sections": [
      {
        "title": "Kutudan çıkan sarfı unutma",
        "paragraphs": [
          "Satıcıdan başlangıç kartuşunun tahmini verimini, yedek kartuşun tam kodunu ve fiyatını iste. Sayfa başına sarf maliyeti için yedek fiyatını belirtilen verime böl. Bu sayı karşılaştırma içindir. Yoğun görsel basıyorsan fiilî verimin farklı çıkabileceğini hesaba kat.",
          "Örnek olarak yılda 1.200 siyah metin sayfası basalım. A yazıcısı 3.000 TL, başlangıç kapasitesi 200 sayfa olsun. Her biri 500 sayfa için belirtilen 750 TL’lik iki yedek gerekir. Yıllık toplam 4.500 TL eder."
        ]
      },
      {
        "title": "Kalan mürekkebin değeri",
        "paragraphs": [
          "B yazıcısı 4.000 TL ve başlangıç sarfı 1.200 sayfaya yetiyorsa ilk yıl bu örnekte 500 TL daha az harcarsın. Yalnızca 200 sayfa basarsan A modeli başlangıç sarfıyla işi bitirir ve 1.000 TL daha ucuz kalır.",
          "İkinci yılı da hesaplamak istiyorsan ilk yıldan kalan sarf miktarını devret. Değişmesi gereken başka parçaları ve varsa zorunlu abonelikleri ayrıca ekle. İki cihaz için de aynı kâğıdı kullanacaksan bu kalem farkı değiştirmez."
        ]
      }
    ],
    "task": "Yıllık baskı tahminini yarıya indirip hesabı tekrarla. Tercihin değişiyorsa önce bir ay gerçek baskı sayını takip et.",
    "table": {
      "head": [
        "A yazıcısı",
        "B yazıcısı"
      ],
      "rows": [
        [
          "İlk bedel",
          "3.000 TL",
          "4.000 TL"
        ],
        [
          "Ek sarf",
          "1.500 TL",
          "0 TL"
        ],
        [
          "1.200 sayfa",
          "4.500 TL",
          "4.000 TL"
        ]
      ]
    }
  },
  "ikinci-el-kamera-mi-lens-mi": {
    "intro": "Yeni bir gövde ilanı gördüğünde en sevdiğin fotoğrafları açmak cazip gelebilir. Bu kez kullanamadığın on kareyi seç. Kadraja sığmayan bir masa, uzakta kalan bir oyuncu ve kaçırdığın bir bakış farklı ihtiyaçlara işaret eder.",
    "sections": [
      {
        "title": "Her kareye bir gerekçe yaz",
        "paragraphs": [
          "Fotoğraf bilgilerinden kullandığın odak uzaklığını, çekim ayarlarını ve mevcut objektifini not et. Sonra fotoğrafı neden elediğini tek cümleyle anlat. “Salonda daha geri gidemedim” ile “makineyi açana kadar an geçti” farklı denemeler gerektirir.",
          "On karenin altısında objektifin en geniş konumunda bile alan darsa aynı mekânda daha geniş bir objektifi ödünç alıp dene. Sorun menüler arasında kaybolmaksa önce sık kullandığın ayarları erişilebilir bir tuşa atamayı araştır."
        ]
      },
      {
        "title": "İlanı kendi ekipmanınla dene",
        "paragraphs": [
          "Gövde alacaksan kullandığın lensi, lens alacaksan kendi gövdeni götür. Bağlantı türü, otomatik netleme ve ihtiyaç duyduğun işlevlerin birlikte çalıştığını kontrol et. Aynı konuyu iki seçenekle çekip dosyaları kendi ekranında incele.",
          "Fiyat karşılaştırmasında gerekiyorsa adaptör, yedek pil ve mevcut ekipmandan vazgeçme maliyetini de yaz. Satmayı umduğun parçanın ilan fiyatını kesin gelir sayma."
        ]
      }
    ],
    "task": "Yeni parçayla yeniden çekmek istediğin tek bir kare belirle. Denemede o kareyi elde edebiliyorsan yükseltmenin sana sağladığı faydayı tarif edebilirsin.",
    "table": {
      "head": [
        "Gövde",
        "Lens"
      ],
      "rows": [
        [
          "Sorun",
          "Kontrol hızı",
          "Kadraja sığma"
        ],
        [
          "Deneme",
          "Mevcut lensle",
          "Mevcut gövdeyle"
        ],
        [
          "Masraf",
          "Pil ve aksesuar",
          "Adaptör"
        ]
      ]
    }
  },
  "bebek-arabasi-bagaja-sigar-mi": {
    "intro": "Bagajın litre cinsinden hacmi geniş görünüyor ama katlanmış bebek arabasının en uzun kenarı açıklıktan geçmeyebilir. Günlük hayatta bir de yanına bakım çantası, poşet ve bazen valiz koyman gerekecek. En sık yaptığın yolculuğu örnek al.",
    "sections": [
      {
        "title": "Üç farklı açıklığı ölç",
        "paragraphs": [
          "Bagaj ağzının en dar genişliğini, tabandan üst kenara kadar yüksekliğini ve arka koltuklar normal konumdayken kullanılabilen derinliği yaz. Tekerlek yuvaları alanı daraltıyorsa iki yuva arasını ayrıca ölç. Bagaj kapağının eğimini hesaba kat.",
          "Mağazada ürünün katlanmış ölçülerini hangi parçalar takılıyken verdiklerini sor. Teklifteki oturma ünitesi, tekerlekler ve adaptörler aynı konumda mı? Ölçünün yalnızca iskelete ait olduğunu sonradan öğrenmek planı değiştirebilir."
        ]
      },
      {
        "title": "Kaldır, yerleştir, tekrar çıkar",
        "paragraphs": [
          "Mağazadan izin alarak boş ürünü katla ve bagajına yerleştir. Hangi tarafından kavradığını, tekerleklerin diğer eşyalara temasını ve çıkarmak için önce neleri kaldırman gerektiğini gözle. Bu işlemi günlük kullanımda paylaşacağın kişi de kendi başına denesin.",
          "Aracı götüremiyorsan katlı ölçülerde bir karton kutuyla kaba bir prova yap. Kutu tekerleklerin şeklini ve ağırlığı yansıtmayacağı için son kararı mümkünse gerçek ürünle ver."
        ]
      }
    ],
    "task": "Bakım çantasına ulaşmak için bebek arabasını dışarı çıkarman gerekiyor mu? Gerekiyorsa yerleşimi değiştirip provayı tekrarla.",
    "table": {
      "head": [
        "Katlı ürün",
        "Bagaj"
      ],
      "rows": [
        [
          "Genişlik",
          "Dış tekerlekler",
          "Dar açıklık"
        ],
        [
          "Derinlik",
          "Katlı gövde",
          "Koltuk arkası"
        ],
        [
          "Yükseklik",
          "Üst çıkıntı",
          "Kapak eğimi"
        ]
      ]
    }
  },
  "mesh-mi-router-mi": {
    "intro": "Çalışma odasında görüntülü görüşme donuyor, salonda video sorunsuz oynuyor. Daha yüksek hızlı bir pakete geçmeden önce odalar arasındaki farkı ölçmek iyi bir başlangıç. Aynı cihazı ve aynı test hizmetini kullanarak küçük bir ev haritası hazırla.",
    "sections": [
      {
        "title": "Üç nokta ve iki saat",
        "paragraphs": [
          "İlk ölçümü yönlendiricinin yakınında, ikincisini sorun yaşadığın odada, üçüncüsünü aradaki koridorda yap. Test sırasında büyük indirmeleri durdur. İndirme, yükleme ve gecikme değerlerini kaydet. Aynı sırayı akşam yoğun kullanım saatinde tekrarla.",
          "Yakında iyi, uzak odada düşük sonuç görüyorsan önce cihazın konumunu değiştirmeyi dene. Kablo imkânı varsa aynı bilgisayarı kablolu bağlantıyla da karşılaştır. Her noktada benzer bir düşüş varsa internet sağlayıcınla görüşmek veya evdeki eşzamanlı kullanımı incelemek için elinde veri olur."
        ]
      },
      {
        "title": "Yeni cihaz nerede duracak?",
        "paragraphs": [
          "Tek bir yönlendiriciyi daha merkezi bir konuma alabiliyorsan aynı üç noktayı yeniden ölç. İhtiyacın karşılanıyorsa alışverişi erteleyebilirsin. Birden fazla oda hâlâ sorunluysa mesh birimlerini yerleştirebileceğin prizleri ve aralarındaki bağlantı seçeneklerini belirle.",
          "Kablosuz bağlanacak ikinci birim için koridordaki ölçüm özellikle işe yarar. Cihazın ana birimle nasıl haberleşeceğini ve mevcut modemle hangi kurulum seçeneklerini desteklediğini modelin belgelerinde kontrol et."
        ]
      }
    ],
    "task": "En kötü sonucu aldığın odada gerçek bir görüntülü görüşme yap. Başarı ölçütün yalnızca hız testindeki sayı olmasın.",
    "table": {
      "head": [
        "Tek yönlendirici",
        "Mesh"
      ],
      "rows": [
        [
          "Konum",
          "Merkezi nokta",
          "Ara noktalar"
        ],
        [
          "Ölçüm",
          "Uzak oda",
          "Koridor"
        ],
        [
          "Kurulum",
          "Kablo mesafesi",
          "Birimlerin bağlantısı"
        ]
      ]
    }
  },
  "airfryer-mi-firin-mi": {
    "intro": "Bir kişilik öğle yemeğini hazırlarken küçük bir hazne işini kolaylaştırabilir. Aynı akşam dört kişiye yemek yaparken ilk porsiyonla son porsiyon arasındaki bekleme süresi daha önemli hâle gelir. Geçen hafta en sık yaptığın yemeği seç.",
    "sections": [
      {
        "title": "Litreyi tezgâhta canlandır",
        "paragraphs": [
          "Aday cihazın iç taban ölçülerini öğren. Kâğıda aynı boyutta bir dikdörtgen veya daire çiz. Genellikle hazırladığın porsiyonları temsil eden küçük kâğıt parçalarını içine yerleştir. Tarifte tek sıra gereken bir yemek için kaç parçanın yan yana sığdığını say.",
          "Örneğin altı parçanın dördü bir turda sığıyorsa iki tur gerekir. Her turun 18 dakika sürdüğünü varsayarsan yalnız pişirme süresi 36 dakikadır. Aynı yemeği tek tepside hazırlayabileceğin fırının ön ısıtma ve pişirme süresini bununla karşılaştır."
        ]
      },
      {
        "title": "Yemekten sonraki on dakika",
        "paragraphs": [
          "Sepet, ızgara ve tepsinin hangilerini nerede yıkayacağını düşün. Kullanım kılavuzunda temizleme talimatlarına bak. Lavaboya sığmayan geniş bir tepsi veya her kullanımda kaldırıp indirdiğin bir cihaz beklediğinden çok uğraştırabilir.",
          "Tezgâhta kapladığı alanı işaretlerken çekmeceyi açacağın yeri ve üreticinin istediği çevre boşluklarını da ekle. Mevcut fırının işini görüyorsa ikinci bir cihazın hangi öğünde düzenli zaman kazandıracağını belirle."
        ]
      }
    ],
    "task": "İki kişilik ve kalabalık bir sofra için ayrı tur sayısı yaz. Ay boyunca en çok tekrarlanan menüyü esas al.",
    "table": {
      "head": [
        "Airfryer",
        "Fırın"
      ],
      "rows": [
        [
          "Örnek porsiyon",
          "Turda dört parça",
          "Tepside altı parça"
        ],
        [
          "Altı parça",
          "İki tur",
          "Tek tur"
        ],
        [
          "Temizlik",
          "Sepet ve ızgara",
          "Tepsi"
        ]
      ]
    }
  },
  "model-kodu-nasil-karsilastirilir": {
    "intro": "İki mağazanın ilanında aynı seri adı ve neredeyse aynı fotoğraf var. Birinin sonundaki iki harf farklı. Bu farkın ne anlama geldiğini tahmin etmek yerine ihtiyaç duyduğun özellikleri ilgili ürün koduyla eşleştirerek başlayabilirsin.",
    "sections": [
      {
        "title": "Dört satırlık not",
        "paragraphs": [
          "İlk satıra seçili varyantın tam kodunu kopyala. İkinci satıra üreticinin o koda ait ürün sayfasını ekle. Üçüncüye vazgeçemediğin özelliği, dördüncüye kutudan çıkmasını beklediğin parçayı yaz. İkinci mağaza için aynı dört satırı doldur.",
          "Örneğin harici ekran kullanacak bir laptop alıyorsan yalnızca bağlantı noktasının fotoğrafına bakmak yetmeyebilir. Tam modelin teknik tablosunda görüntü çıkışının nasıl tanımlandığını bul. Bir monitörde de yüksek yenileme hızının hangi girişte desteklendiğini kontrol et."
        ]
      },
      {
        "title": "Bilgiler uyuşmuyorsa",
        "paragraphs": [
          "Üreticinin sayfasında “isteğe bağlı” veya “modele göre” gibi ifadeler görürsen aileye ait genel bir tabloya bakıyor olabilirsin. Satıcıya “Sepetimdeki tam ürün kodu nedir ve bu seçenekte hangi kablo kutudan çıkıyor?” diye sor. Yanıtı teklifin yanına kaydet.",
          "Renk veya kapasite değiştirince kodu tekrar kontrol et. Sepette görünen kısa başlık yetmiyorsa sipariş özetinde tam modeli aramayı unutma."
        ]
      }
    ],
    "task": "Açık kalan her hücre için “Bu özellik olmasa yine alır mıyım?” diye sor. Cevabın hayırsa belirsizliği gidermeden iki fiyatı eşdeğer sayma.",
    "table": {
      "head": [
        "İlan",
        "Üretici"
      ],
      "rows": [
        [
          "Model",
          "Seçili varyant",
          "Tam kod"
        ],
        [
          "Özellik",
          "Satıcının beyanı",
          "Teknik tablo"
        ],
        [
          "Aksesuar",
          "Ürün fotoğrafı",
          "Kutu listesi"
        ]
      ]
    }
  },
  "ikinci-el-konsol-paketi": {
    "intro": "“On oyun ve iki kumanda dahil” yazan ilan, tek kumandalı bir konsoldan 2.000 TL pahalı. Paketi değerli kılan şeyleri bulmak için önce ilk akşam hangi oyunu kiminle oynayacağını yaz. Sadece tek oyunculu oyun oynuyorsan ikinci kumandanın senin için değeri değişebilir.",
    "sections": [
      {
        "title": "Paketi parça parça aç",
        "paragraphs": [
          "Konsolun tam sürümünü, depolama alanını ve disk okuyucusu olup olmadığını iki ilanda da doğrula. Oyunların fiziksel kopyalarını ayrı listele. Satıcının hesabında görünen oyunları kendi hesabında kullanabileceğini varsayma. Kendi erişimini doğrulayamadığın içerikleri hesaba katma.",
          "Kumandaları ayrı ayrı deneyerek tuş tepkisini ve menüde seçimlerin kendiliğinden kayıp kaymadığını gözle. Birlikte oynuyorsan iki kumandanın aynı anda çalıştığını da gör. Eksik kablo ve aksesuarları tamamlamak için fiyat al."
        ]
      },
      {
        "title": "Paket farkının sınırı",
        "paragraphs": [
          "Örnek olarak ihtiyacın olan ikinci kumandaya 1.200 TL, oynamak istediğin iki fiziksel oyuna toplam 600 TL ayırdığını düşün. Bu durumda paket sana 1.800 TL’lik ayrı alışverişten tasarruf ettirir. Paket farkı 2.000 TL ise kalan 200 TL’yi ne için verdiğini sor.",
          "Tek kumandalı ilanda gerekli bir kablo eksikse o tutarı da ucuz seçeneğe ekle. Yalnızca ihtiyacın olan parçaları topladığında iki ilanın sıralaması değişebilir."
        ]
      }
    ],
    "task": "Her iki ilanın ilk akşam oynamaya hazır toplamını hesapla. Oynamayacağın oyunları sıfır değerle kaydet.",
    "table": {
      "head": [
        "Paket",
        "Tek konsol"
      ],
      "rows": [
        [
          "Ek bedel",
          "2.000 TL",
          "0 TL"
        ],
        [
          "Eklenecek",
          "0 TL",
          "1.800 TL"
        ],
        [
          "Göreli sonuç",
          "200 TL fazla",
          "200 TL düşük"
        ]
      ]
    }
  },
  "kulaklik-gozlukle-nasil-denenir": {
    "intro": "Kulaklığı mağazada gözlüksüz deneyip evde bilgisayar başına geçtiğinde gözlük sapının sıkıştığını fark edebilirsin. Denemeye her gün kullandığın çerçeveyle git. Toplantılarda farklı bir gözlük takıyorsan yanına onu da al.",
    "sections": [
      {
        "title": "Aynı hareketleri iki modelde tekrarla",
        "paragraphs": [
          "Baş bandını kendi ölçüne ayarla ve kulak yastığının çerçevenin neresine denk geldiğine bak. Ekrana doğru eğil, sağa sola dön ve deftere bir şey yaz. Gözlüğünü çıkarmak için kulaklığı tamamen kaldırman gerekip gerekmediğini gözle.",
          "İki adayı aynı süreyle dene. İlk dakikadaki izleniminle birkaç dakika sonraki hissi ayrı not et. Kısa bir mağaza denemesi uzun bir çalışma gününün tamamını yansıtmayacağı için özellikle baskı hissettiğin noktaları yaz."
        ]
      },
      {
        "title": "Bir toplantıyı taklit et",
        "paragraphs": [
          "Kendi cihazına bağlamaya izin veriliyorsa kısa bir ses kaydı al. Bir cümleyi normal oturuşta, birini klavyeye bakarken tekrarla. Kayıt sırasında hangi mikrofonun seçili olduğunu kontrol et. Sesin değişip değişmediğini dinle.",
          "Görüşme sırasında sık kullandığın sessize alma düğmesini gözünü ekrandan ayırmadan bulabiliyor musun? Kulaklığı masaya bırakıp yeniden taktığında ayarı baştan yapmak gerekiyor mu? Günlük konforu bu ayrıntılar da belirler."
        ]
      }
    ],
    "task": "Karşılaştırma notunda çerçeve baskısı, kayma ve mikrofon erişimi için ayrı satır aç. Her birine rahat, kararsız veya zor yaz.",
    "table": {
      "head": [
        "Kulaklık",
        "Mikrofon"
      ],
      "rows": [
        [
          "Konum",
          "Gözlük sapı",
          "Ağız hizası"
        ],
        [
          "Hareket",
          "Başı çevirme",
          "Klavyeye bakma"
        ],
        [
          "Kontrol",
          "Bandı ayarlama",
          "Sessize alma"
        ]
      ]
    }
  },
  "e-kitap-okuyucu-kac-kitapta-kendini-amorti-eder": {
    "intro": "Sık okuduğun kitapların dijital baskısı yoksa ucuz görünen bir okuyucu pahalıya gelebilir. Son bitirdiğin on kitabı alışveriş listesi olarak kullan.",
    "sections": [
      {
        "title": "Kütüphaneni yeniden fiyatlandır",
        "paragraphs": [
          "Aynı dil ve çevirideki dijital baskıları ara. On kitaptan yalnızca altısı bulunuyorsa tasarrufu bu altı kitap üzerinden hesapla. Ödünç aldığın kitapları satın almış gibi saymak sonucu gereksiz yere iyimser gösterir."
        ]
      },
      {
        "title": "Her ay cebinde ne kalacak?",
        "paragraphs": [
          "Örnek olarak cihaz ve kılıf 4.800 TL, kitap başına fark 80 TL olsun. Başlangıç giderini karşılamak için 60 dijital kitap gerekir. Ayda iki uygun kitap buluyorsan 30 ay, dört tane buluyorsan 15 ay sürer. Aboneliğin varsa aylık tasarruftan ücretini düş."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kütüphaneden sık ödünç alıyorsan cihazı taşıma kolaylığı için değerlendir.",
          "Düzenli satın aldığın seriler dijitaldeyse sonraki ciltleri hesaba kat."
        ]
      }
    ],
    "task": "Geçen ay aldığın kitapların dijital karşılıklarını bul ve bir ayda gerçekten kalacak tutarı yaz.",
    "table": {
      "head": [
        "Dijital baskı az",
        "Dijital baskı bol"
      ],
      "rows": [
        [
          "Katalog",
          "On kitaptan üçü var",
          "On kitaptan dokuzu var"
        ],
        [
          "Asıl gider",
          "İki biçimde kitap alma",
          "Cihaz ve kılıf"
        ],
        [
          "Önce dene",
          "Eksik serileri ara",
          "Örnek sayfayı indir"
        ]
      ]
    }
  },
  "tek-genis-monitor-mu-yan-yana-iki-ekran-mi": {
    "intro": "Yan yana iki dosyayı sürekli açık tutmakla tek bir uzun zaman çizelgesini düzenlemek farklı ekran düzenleri gerektirir. Masanda önce iş akışını canlandır.",
    "sections": [
      {
        "title": "Pencerelerin sınırını belirle",
        "paragraphs": [
          "Son çalıştığın belgeleri aç. İkisini de okunur büyüklüğe getir ve aralarına dikey bir kâğıt şerit yerleştir. Çerçeveye denk gelen yerde araç çubuğu, cetvel ya da düzenli sürüklediğin bir nesne varsa bunu kaydet."
        ]
      },
      {
        "title": "Ekran paylaşımını prova et",
        "paragraphs": [
          "Bir arkadaşınla kısa toplantı açıp bir pencereyi paylaş. Karşı tarafta küçük bir dizüstü ekranı kullanan biri yazıları okuyabiliyor mu? Tüm ekranı paylaşmayı tercih ediyorsan ayrı bir ekranda kalan özel notların görünüp görünmediğini de dene."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kod ve önizleme sürekli ayrı duruyorsa iki ekranın farklı açılarını dene.",
          "Kurgu yaparken uzun bir görüntü boyunca hareket ediyorsan ortada çerçeve olmaması yararlı olabilir."
        ]
      }
    ],
    "task": "Bir çalışma saatinde pencere boyutunu kaç kez değiştirdiğini say ve en sık kullandığın yerleşimi çiz.",
    "table": {
      "head": [
        "İki ekran",
        "Geniş ekran"
      ],
      "rows": [
        [
          "Pencere düzeni",
          "Her belgede ayrı ekran",
          "Bölünmüş masaüstü"
        ],
        [
          "Sunum",
          "İkinci ekranda notlar",
          "Tek pencere paylaşımı"
        ],
        [
          "Masa",
          "İki ayak veya kol",
          "Geniş taban"
        ]
      ]
    }
  },
  "tek-kablolu-calisma-masasi-icin-hangi-baglantilar-gerekli": {
    "intro": "Ekran, şarj ve depolama için üç kabloyu tek bağlantıda toplamak istiyorsun. İlk işin bilgisayardaki bağlantının tam olarak hangi işlevleri desteklediğini bulmak.",
    "sections": [
      {
        "title": "Bir bağlantı haritası çiz",
        "paragraphs": [
          "Solda bilgisayarın tam modelini, sağda monitör, disk ve şarj cihazını göster. Her çizgiye gereken işlevi yaz. Bilgisayarın teknik tablosuyla çoklayıcının aynı anda kullanım tablosunu karşılaştır. Soketlerin şekli bu soruları tek başına cevaplamaz."
        ]
      },
      {
        "title": "Üç işi bir arada dene",
        "paragraphs": [
          "Bir ekranı istediğin ayarda çalıştır, örnek dosyayı harici diske kopyala ve şarj göstergesini kontrol et. Sonra bilgisayarı uykuya alıp geri aç. Her dönüşte bir kabloyu söküp takman gerekiyorsa tek kablonun kazandıracağı zamanı yeniden düşün."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Masa sabitse güç kaynağı ve ek kablolar için yer ayır.",
          "Sürekli taşıyacaksan çantaya girecek adaptörlerle birlikte seti tart."
        ]
      }
    ],
    "task": "Satıcıdan ekran açıkken diskin ve şarjın birlikte çalıştığı tam model kombinasyonunu yazılı olarak iste.",
    "table": {
      "head": [
        "Sabit masa",
        "Gezici masa"
      ],
      "rows": [
        [
          "Güç kaynağı",
          "Masada kalır",
          "Çantaya girer"
        ],
        [
          "Ekran testi",
          "Uyku sonrası bağlantı",
          "Farklı toplantı ekranları"
        ],
        [
          "Kablo",
          "Sabit güzergâh",
          "Kolay takıp çıkarma"
        ]
      ]
    }
  },
  "fotograf-arsivi-icin-ne-buyuklukte-harici-disk-gerekir": {
    "intro": "Kartın kapasitesi bir yılda üreteceğin fotoğraf miktarını göstermez. Disk ihtiyacını hesaplarken çekim bittikten sonra sakladığın dosyaları say.",
    "sections": [
      {
        "title": "Üç farklı çekim klasörü seç",
        "paragraphs": [
          "Bir aile etkinliği, bir gezi ve düzenli yaptığın bir işin klasörünü seç. Orijinal fotoğraflar, düzenleme dosyaları ve müşteriye gönderdiğin kopyalar dahil son boyutlarını kaydet. Aynı dışa aktarımı yanlışlıkla iki kez sayma."
        ]
      },
      {
        "title": "Tahmine mevcut arşivi kat",
        "paragraphs": [
          "Arşivin 310 GB ise ve ayda iki kez 18 GB ekliyorsan bir yılda 432 GB yeni veri üretirsin. Toplam 742 GB olur. Henüz ayıklamadığın çekimler için çalışma alanı gerekiyorsa onu ayrıca ekle. İkinci bir yedek için gereken kapasiteyi de ayrı bütçele."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Arşivin küçük ve düzenliyse taşınabilirlik öne çıkabilir.",
          "Yoğun çekim dönemlerinde yeni içerik eskisini geçiyorsa büyüme payını artır."
        ]
      }
    ],
    "task": "Bir ay boyunca yalnızca son hâline getirilmiş klasörleri ayrı işaretle ve tahminini gerçek boyutlarıyla güncelle.",
    "table": {
      "head": [
        "Arşiv diski",
        "Çalışma diski"
      ],
      "rows": [
        [
          "İçerik",
          "Tamamlanan işler",
          "Kaynak ve geçici dosyalar"
        ],
        [
          "Yoğunluk",
          "Aylık ekleme",
          "Günlük değişim"
        ],
        [
          "Alan hesabı",
          "Geçmiş ve yeni çekimler",
          "En büyük açık proje"
        ]
      ]
    }
  },
  "pdf-okurken-tablet-mi-e-kitap-okuyucu-mu-daha-rahat": {
    "intro": "Roman okurken yazı boyutunu kolayca değiştirebilirsin. İki sütunlu bir makalede dipnotu okumak için sürekli yakınlaştırman gerekebilir. Test dosyanı buna göre seç.",
    "sections": [
      {
        "title": "Sayfayı gerçek hâliyle gör",
        "paragraphs": [
          "Bir grafik, uzun bir dipnot ve sayfa kenarında açıklama içeren üç sayfalık örnek hazırla. Her cihazda aynı grafik üzerindeki küçük yazıyı oku. Yakınlaştırdıktan sonra açıklama ile şekli birlikte görebiliyor musun?"
        ]
      },
      {
        "title": "Dersin son beş dakikası",
        "paragraphs": [
          "İki satırı işaretle, yanına not yaz ve işaretlediğin sayfayı yeniden bul. Notlarını bilgisayara aktarıp aynı yerde açmayı dene. Kullandığın uygulamanın dışa aktarma seçeneklerini satın almadan önce öğren."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Tek sütunlu kitaplarda uzun okuma deneyimine öncelik ver.",
          "Renkli grafik ve kenar notları yoğunsa kendi dosyan üzerinde kalemi dene."
        ]
      }
    ],
    "task": "Bir makalenin ilk üç sayfasında yaptığın yakınlaştırma ve kaydırma hareketlerini iki cihazda say.",
    "table": {
      "head": [
        "Roman",
        "Akademik PDF"
      ],
      "rows": [
        [
          "Sayfa",
          "Yazı boyutu denemesi",
          "İki sütunu aynı anda görme"
        ],
        [
          "İşaret",
          "Kaldığın satıra dönüş",
          "Dipnot ve grafik bağlantısı"
        ],
        [
          "Aktarım",
          "Kitaplık eşitleme",
          "Notlu belgeyi açma"
        ]
      ]
    }
  },
  "akilli-saatte-hangi-bildirimlere-gercekten-ihtiyacin-var": {
    "intro": "Saati satın almadan bileğine ulaşmasını istediğin bildirimlerin listesini çıkar. Telefonunda bir gün boyunca hangi uyarılara hemen döndüğünü kaydet.",
    "sections": [
      {
        "title": "Üç farklı tepkiyi ayır",
        "paragraphs": [
          "Takvim hatırlatıcısını görmek yeterli olabilir. Bir mesaj için kısa yanıt, bir çağrı içinse kulaklığa geçiş isteyebilirsin. Her uygulamanın yanına görmek, yanıtlamak veya görüşmek yaz. Bunları kullandığın telefon ve saat eşleşmesi için doğrula."
        ]
      },
      {
        "title": "Telefon masada kalınca",
        "paragraphs": [
          "Yürüyüş sırasında telefonu evde bırakmayı planlıyorsan ihtiyaç duyduğun işlevleri ayrı listele. Saat modelinin hangi bağlantı ve servislerle bunları sağladığını kontrol et. Ek hizmetin aylık ücreti varsa on iki aylık tutarını fiyat farkına ekle."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Telefon hep yanındaysa bildirim seçimi ve sessize alma daha önemli olabilir.",
          "Telefonsuz kullanacaksan çalışan işlevleri tek tek doğrula."
        ]
      }
    ],
    "task": "Bir gün boyunca telefonu cebinden çıkarmana yol açan beş uyarıyı yaz. Saat bunların kaçını çözebilir?",
    "table": {
      "head": [
        "Telefon yanında",
        "Telefon evde"
      ],
      "rows": [
        [
          "Hatırlatma",
          "Bildirim seçimi",
          "Çevrimdışı takvim"
        ],
        [
          "Arama",
          "Kulaklığa geçiş",
          "Bağımsız bağlantı koşulu"
        ],
        [
          "Maliyet",
          "Cihaz ve kayış",
          "Olası servis ücreti"
        ]
      ]
    }
  },
  "salonda-iki-kisi-oyun-oynarken-hangi-ekran-duzeni-ise-yarar": {
    "intro": "Büyük bir televizyon almak iki kişilik oyun akşamını tek başına kolaylaştırmayabilir. Önce en çok oynadığınız oyunun ekranı nasıl paylaştırdığına bakın.",
    "sections": [
      {
        "title": "Yarım ekranda yazı testi",
        "paragraphs": [
          "Oyunun kendi tanıtımından bölünmüş ekran görüntüsü bul. Mevcut televizyonda tam ekran açıp iki oturma noktasından puanı, haritayı ve kısa yönergeleri okumayı deneyin. Yan yana ve üst üste bölünen görüntüleri ayrı düşünün."
        ]
      },
      {
        "title": "İkinci oyuncuyu baştan ekle",
        "paragraphs": [
          "Oyun sürümünde aynı cihazda birlikte oynanabildiğini doğrula. İkinci kumandayı bağlamak, oyuncu profili seçmek ve kayıtlı oyuna dönmek için gereken adımları say. Misafir geldiğinde hangi ayarları baştan yapacağını gör."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Paylaşılan tek sahne varsa iki koltuktan görüş açısını dene.",
          "Bölünmüş ekranda küçük metinler kayboluyorsa önce oturma mesafesini değiştir."
        ]
      }
    ],
    "task": "Bir oyun akşamı için gereken ikinci kumanda, oyun sürümü ve ekran düzenini tek listede topla.",
    "table": {
      "head": [
        "Ortak sahne",
        "Bölünmüş ekran"
      ],
      "rows": [
        [
          "Görüş",
          "İki koltuktan renkler",
          "Küçük yazılar"
        ],
        [
          "Takip",
          "İki karakterin konumu",
          "Oyuncu başına harita"
        ],
        [
          "Deneme",
          "Kalabalık sahne",
          "Ayrı menülerin okunması"
        ]
      ]
    }
  },
  "gunluk-cantada-buyuk-powerbank-tasimaya-deger-mi": {
    "intro": "Günün sonunda telefonunun ne kadar şarja ihtiyacı kaldığını biliyor musun? Taşıyacağın ağırlığı seçmek için önce şarj açığının hangi saatlerde oluştuğunu bul.",
    "sections": [
      {
        "title": "Bir hafta boyunca üç saat belirle",
        "paragraphs": [
          "Evden çıkarken, öğleden sonra ve eve döndüğünde pil yüzdesini yaz. Harita veya kamera kullandığın günleri işaretle. Haftanın bir günü uzun yol yapıyorsan o günü diğerlerinden ayır. Telefonun şarj göstergesi ile paketin üzerindeki kapasiteyi doğrudan eşitleme."
        ]
      },
      {
        "title": "Çantayı birlikte tart",
        "paragraphs": [
          "İki adayın ağırlıkları 180 ve 340 gram olsun. Büyük modeli haftanın beş günü taşırken her gün 160 gram ek yük alırsın. Buna karşılık kaç gün ikinci bir doluma gerek duyduğunu düşün. Kabloyu da çantaya koyup yürürken rahatça bağlanabildiğini kontrol et."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yalnızca eve dönüşte kısa bir destek gerekiyorsa küçük modeli dene.",
          "Uzun günler düzenliyse cihazınla yapılmış gerçek dolum denemesini sor."
        ]
      }
    ],
    "task": "Priz bulamadığın son üç günü hatırla ve o günlerde en son hangi uygulamayı kullanman gerektiğini yaz.",
    "table": {
      "head": [
        "Ofis günü",
        "Gezi günü"
      ],
      "rows": [
        [
          "Tüketim",
          "Mesaj ve arama",
          "Harita ve fotoğraf"
        ],
        [
          "Fırsat",
          "Masa başında priz",
          "Uzun süre dışarıda"
        ],
        [
          "Yük",
          "Kısa kablo",
          "Dolu çantada erişim"
        ]
      ]
    }
  },
  "daha-hizli-internet-paketi-goruntulu-gorusmeyi-duzeltir-mi": {
    "intro": "Toplantı sırasında sesin karşı tarafa kesik gidiyor ama video izlerken sorun yaşamıyorsun. Paketi yükseltmeden önce aynı saatte evde başka neler yapıldığını araştır.",
    "sections": [
      {
        "title": "Aynı toplantıyı iki kez dene",
        "paragraphs": [
          "Bir denemede arka plandaki dosya yüklemelerini durdur. Diğerinde günlük düzeni koru. Aynı bilgisayar, uygulama ve oda ile kısa bir görüşme yap. Karşı taraftan ses ve görüntüdeki bozulmayı ayrı ayrı not etmesini iste."
        ]
      },
      {
        "title": "Teklifte hangi satır değişiyor?",
        "paragraphs": [
          "Yeni pakette indirme ve yükleme değerlerini yan yana yaz. Yalnız indirme değeri değişiyorsa dosya gönderirken yaşadığın sıkıntının çözülüp çözülmeyeceğini sağlayıcıya sor. Kablolu bağlantıda da tekrarlanan sorunu saat bilgisiyle ilet."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sorun tek odadaysa cihazın konumunu sınamaya öncelik ver.",
          "Birçok cihazda aynı saatte oluyorsa eşzamanlı işleri ölç."
        ]
      }
    ],
    "task": "İki akşamlık kısa bir kayıt tut. Görüşme saatini, dosya yükleme durumunu ve bağlantı biçimini yan yana getir.",
    "table": {
      "head": [
        "Tek odada sorun",
        "Ev genelinde sorun"
      ],
      "rows": [
        [
          "İlk kayıt",
          "Konum ve mesafe",
          "Saat ve bağlı cihazlar"
        ],
        [
          "Kontrol",
          "Yönlendirici yakınında ara",
          "Yüklemeleri durdur"
        ],
        [
          "Sonraki adım",
          "Yerleşimi gözden geçir",
          "Saati sağlayıcıya bildir"
        ]
      ]
    }
  },
  "yeni-bilgisayara-gecerken-eski-dosyalari-nasil-sayarsin": {
    "intro": "Eski bilgisayarda dolu görünen alanın tamamı yeni cihaza taşınmaz. Yeni diski seçmeden önce uygulamaları, kişisel arşivi ve yeniden indirebileceğin dosyaları ayır.",
    "sections": [
      {
        "title": "Klasörlerin gerçek işlevi",
        "paragraphs": [
          "Masaüstü ve İndirilenler klasörlerinde aynı projenin birden fazla sürümü olabilir. Son kullandığın sürümü belirle. Bir proje başka klasörlerdeki görsel veya ses dosyalarına bağlıysa yalnız proje dosyasının boyutunu almak yanıltır."
        ]
      },
      {
        "title": "Küçük bir taşınma provası",
        "paragraphs": [
          "Örnek bir proje klasörünü kopyala ve başka bir cihazda aç. Eksik yazı tiplerini, bağlı dosyaları ve uygulama sürümlerini kaydet. Örneğin 12 GB proje yanında 38 GB kaynak gerektiriyorsa taşınacak gerçek yük 50 GB olur. Eski kopyayı doğrulama bitene kadar koru."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Arşivi ara sıra açıyorsan harici depolama seçeneğini fiyatlandır.",
          "Seyahatte çevrimdışı düzenliyorsan gerekli kaynakları dahili alana ekle."
        ]
      }
    ],
    "task": "En sık açtığın üç projenin bağlı dosyalarıyla birlikte toplamını bul.",
    "table": {
      "head": [
        "Dahili alan",
        "Harici alan"
      ],
      "rows": [
        [
          "Öncelik",
          "Aktif projeler",
          "Tamamlanan işler"
        ],
        [
          "Örnek",
          "Her gün kullanılan kaynaklar",
          "Eski teslim kopyaları"
        ],
        [
          "Deneme",
          "Bağlantısız çalış",
          "Arşivden projeyi aç"
        ]
      ]
    }
  },
  "yuvarlak-mi-dikdortgen-masa-mi-sandalyelerle-olc": {
    "intro": "Masa tablasının odaya sığması ilk adım. Son sandalyeye oturan kişinin mutfağa giderken kaç kişiyi kaldıracağını da prova et.",
    "sections": [
      {
        "title": "Köşeleri bantla işaretle",
        "paragraphs": [
          "Dikdörtgenin köşelerini yere işaretle. Yuvarlak aday için yarıçap uzunluğunda bir ip ve kâğıt parçalarıyla çevreyi çiz. İki düzeni denerken sandalyeleri masaya itili hâlde bırakma. Oturur gibi geriye çek ve servis rotasını yürü."
        ]
      },
      {
        "title": "Ayakların böldüğü alan",
        "paragraphs": [
          "Dış uzunluğu 160 cm olan masanın iki ayağı arasında 128 cm kalabilir. Sandalyelerin her biri 48 cm ise üçünün toplamı 144 cm eder. Üçü yan yana bu açıklığa giremez. Yuvarlak masada da orta ayağın zemindeki genişliğini sor."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kalabalık sofrada servis yolunu açık bırakan düzeni seç.",
          "Duvara yaslanacak bir masada günlük kaç kişilik yer kaldığını say."
        ]
      }
    ],
    "task": "Bir sandalyeye oturup yanındakinden elinde tabakla arkandan geçmesini iste.",
    "table": {
      "head": [
        "Yuvarlak masa",
        "Dikdörtgen masa"
      ],
      "rows": [
        [
          "Kenar",
          "Köşelerde geçiş",
          "Duvara yakın kullanım"
        ],
        [
          "Ayak",
          "Orta taban çevresi",
          "İki ayak arası"
        ],
        [
          "Misafir",
          "Sandalye aralığı",
          "Uçlardaki yer"
        ]
      ]
    }
  },
  "surgulu-gardirop-mu-menteseli-kapak-mi": {
    "intro": "Yatakla gardırop arasında az yer varsa sürgü çekici görünür. İçerideki çekmecenin kapağın arkasına denk gelmesi ise bütün planı değiştirebilir.",
    "sections": [
      {
        "title": "Odanın en dar noktasını bul",
        "paragraphs": [
          "Yatağın taşan bazasını ve dolap kulpunu ölç. İki mobilya arasında 72 cm, kapağın öne uzandığı mesafe 52 cm ise o çizgide yalnız 20 cm kalır. Kapağın yanında durup rafa ulaşmayı dene."
        ]
      },
      {
        "title": "Açık kalan bölümü ölç",
        "paragraphs": [
          "Sürgülü modelde bir kanadı sonuna kadar kaydır. Çekmecenin iki köşesi de açıklığın içinde kalıyor mu? İki kişi aynı anda hazırlanıyorsa birinin kullandığı bölümün diğerine erişimi nasıl etkilediğine bak."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Dar geçişte sürgü için iç çekmece provasını yap.",
          "İki kişi farklı bölümleri birlikte kullanıyorsa bağımsız kapaklara bak."
        ]
      }
    ],
    "task": "En sık giydiğin beş parçanın yerini plan üzerinde göster ve sabah açacağın kapakları sırayla say.",
    "table": {
      "head": [
        "Sürgü",
        "Menteşe"
      ],
      "rows": [
        [
          "Ön alan",
          "Kanat yana gider",
          "Açılma yayı gerekir"
        ],
        [
          "İçerisi",
          "Kısmen açık bölme",
          "Aynı anda açık kanatlar"
        ],
        [
          "Prova",
          "Çekmece köşeleri",
          "Yatakla kapak arası"
        ]
      ]
    }
  },
  "perde-ve-hali-rengini-magaza-isiginda-secmeden-once": {
    "intro": "Mağazada sıcak bej görünen kumaş, akşam salonunda griye yaklaşabilir. Numuneleri aynı odada ve kullanılacakları yönde karşılaştır.",
    "sections": [
      {
        "title": "Aynı kumaşı iki yönde incele",
        "paragraphs": [
          "Perde örneğini pencere önünde dik tut. Halı örneğini zemine koyup iki yönden bak. Koltuk kumaşını yanlarına getir. Telefon kamerası renkleri değiştirebildiğinden fotoğrafı hatırlatıcı olarak kullan."
        ]
      },
      {
        "title": "Gündüz ve geceyi ayır",
        "paragraphs": [
          "Öğlen açık perdeyle, akşam normal lambalarınla ikinci bir değerlendirme yap. İki numune birbirine yakın görünüyorsa büyük yüzeyde hangi rengin baskın olmasını istediğini düşün. Siparişte kumaş kodunu ve varsa üretim partisini yazdır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Odayı gündüz kullanıyorsan pencereden geçen ışığa ağırlık ver.",
          "Akşam kullanıyorsan sık açtığın lambalar altında seç."
        ]
      }
    ],
    "task": "Numuneleri iki gün boyunca aynı yerde bırak. Her seferinde önce hangisinin gözüne çarptığını yaz.",
    "table": {
      "head": [
        "Pencere önü",
        "Zemin"
      ],
      "rows": [
        [
          "Numune",
          "Perde dik konumda",
          "Halı yatay konumda"
        ],
        [
          "Işık",
          "Arkadan gelen gün ışığı",
          "Lambanın geliş yönü"
        ],
        [
          "İkinci bakış",
          "Perde kapalıyken",
          "Kapıdan ve koltuktan"
        ]
      ]
    }
  },
  "bulasik-makinesinde-buyuk-tabak-sorunu-nasil-onlenir": {
    "intro": "Bir akşam yemeğinden sonra dışarıda kalan iki tencere, kâğıt üzerindeki yüksek kapasitenin günlük işine yetmediğini gösterebilir.",
    "sections": [
      {
        "title": "En zor üç parçayı ölç",
        "paragraphs": [
          "Geniş servis tabağının çapını, çorba kâsesinin derinliğini ve tencerenin saplarıyla toplam genişliğini al. Kartondan örnekler oluştur. Mağazada sepetlerin yerleşimini incelerken tabak aralarının kalın kenarlı parçaları da alıp almadığını gör."
        ]
      },
      {
        "title": "Üst sepet yükselince",
        "paragraphs": [
          "Alt sepette tabak için yer açarken üst sepette uzun bardakların kullanacağı yükseklik azalabilir. İki ayarı da dene. Kullanım kılavuzundaki yerleşim örneğinde püskürtme koluna ayrılan boşluğu kontrol et."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Her gün aynı takım kullanılıyorsa onunla yapılan prova daha anlamlıdır.",
          "Büyük tencereler sık yıkanıyorsa katlanan tellerin konumunu dene."
        ]
      }
    ],
    "task": "Dünkü masanın bulaşıklarını listele. Bir turdan sonra dışarıda kalanları iki aday için ayrı yaz.",
    "table": {
      "head": [
        "Alt sepet",
        "Üst sepet"
      ],
      "rows": [
        [
          "Hacim",
          "Tabak ve tencere",
          "Bardak ve kâse"
        ],
        [
          "Engel",
          "Tellerin aralığı",
          "Üstte kalan yükseklik"
        ],
        [
          "Birlikte dene",
          "En büyük tabak",
          "En uzun bardak"
        ]
      ]
    }
  },
  "kahve-kosesi-icin-tezgahta-ne-kadar-alan-ayirmali": {
    "intro": "Kahve makinesi tezgâha tam sığabilir ama üst dolap çekirdek kapağının açılmasını engelleyebilir. Ölçümü bir fincan kahvenin bütün aşamalarına yay.",
    "sections": [
      {
        "title": "Boş hazneden dolu fincana",
        "paragraphs": [
          "Su haznesinin yukarı mı yana mı çıktığını kontrol et. Üstten dolum varsa sürahiyi kaldıracağın açıyı dene. Fincanı yerleştirirken komşu cihazın kapağıyla çakışma olup olmadığına bak."
        ]
      },
      {
        "title": "Temizlik sırasında alan değişir",
        "paragraphs": [
          "Öne çekilen damlama tepsisini ve yan taraftan çıkarılan parçaları kâğıtla canlandır. Örneğin gövde 38 cm derinliğinde, tepsi 20 cm öne geliyorsa çıkarırken toplam 58 cm boyunca hareket eder. Lavaboya giden yolu da açık bırak."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Üst dolap alçaksa önden erişilen hazne işe yarayabilir.",
          "Dar tezgâhta yan taraftan sökülen parçalar için alan ölç."
        ]
      }
    ],
    "task": "Bir fincan hazırlayıp toplarken makineyi kaç kez yerinden oynatacağını gösteren küçük bir çizim yap.",
    "table": {
      "head": [
        "Hazırlık",
        "Toplama"
      ],
      "rows": [
        [
          "Üst boşluk",
          "Su doldurma",
          "Hazneyi yukarı kaldırma"
        ],
        [
          "Ön boşluk",
          "Fincanı yerleştirme",
          "Tepsiyi çekme"
        ],
        [
          "Yan alan",
          "Süt kabı",
          "Sökülen parçalar"
        ]
      ]
    }
  },
  "moduler-koltuk-tasinirken-hangi-parca-sorun-cikarir": {
    "intro": "Üç metrelik bir köşe koltuğun eve girmesini bazen tek bir kolçak belirler. Satıcıdan her modülün taşıma ölçüsünü ayrı iste.",
    "sections": [
      {
        "title": "En uzun ve en kalın parçalar",
        "paragraphs": [
          "Ölçü listesini uzunluğa göre sırala, sonra en derin modülü ayrıca işaretle. Uzun parça koridorda dönebilirken daha kısa bir köşe modülü kapıdan geçemeyebilir. Sökülebilen ayakların hangi ölçüye dahil olduğunu sor."
        ]
      },
      {
        "title": "Dönüşü küçük ölçekte çiz",
        "paragraphs": [
          "Antreyi ve kapıyı onda bir ölçekte kâğıda aktar. 210 × 95 cm modül için 21 × 9,5 cm bir karton kes. Kartonu çevirirken duvara çarptığı yerleri belirle. Tavan yüksekliği ve eğim için son değerlendirmeyi taşıma ekibinden iste."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Düz girişte kapının net açıklığına odaklan.",
          "Dar dönüşte köşe modülünün ambalajlı derinliğini ayrıca kontrol et."
        ]
      }
    ],
    "task": "Taşıma ekibine en zor dönüşün fotoğrafını ve iki yan duvarın ölçüsünü ilet.",
    "table": {
      "head": [
        "Uzun modül",
        "Köşe modülü"
      ],
      "rows": [
        [
          "Dar nokta",
          "Koridor dönüşü",
          "Kapı açıklığı"
        ],
        [
          "Ek ölçü",
          "Çapraz uzunluk",
          "Yan çıkıntılar"
        ],
        [
          "Ambalaj",
          "Uç koruyucular",
          "Köşe dolguları"
        ]
      ]
    }
  },
  "avizeyi-odanin-mi-masanin-mi-ortasina-yerlestirmeli": {
    "intro": "Masa duvara yakınsa tavanın ortasındaki aydınlatma yemek sırasında arkanda kalabilir. Satın almadan önce masanın günlük ve misafir düzenini çiz.",
    "sections": [
      {
        "title": "İki merkezi işaretle",
        "paragraphs": [
          "Tavan çıkışının zemindeki karşılığını ve masanın orta noktasını planda göster. Masa açıldığında orta nokta yer değiştiriyorsa kaç santimetre kaydığını hesapla. Kablo ve montaj seçeneklerini yetkili uygulayıcıyla görüş."
        ]
      },
      {
        "title": "Otururken gördüğün şekil",
        "paragraphs": [
          "Avizenin en geniş ölçüsünde bir kâğıt şablon hazırla. Birinden şablonu düşündüğün konumda tutmasını iste. Karşı koltuktan televizyonu, mutfaktan masayı ve yemek sırasında karşı sandalyeyi görebiliyor musun?"
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sabit masada merkez çizgisini günlük yerleşime göre değerlendir.",
          "Sık taşınan masada odanın diğer kullanım alanlarını da plana kat."
        ]
      }
    ],
    "task": "Normal ve açılmış masanın merkezlerini aynı fotoğraf üzerinde işaretle.",
    "table": {
      "head": [
        "Günlük düzen",
        "Misafir düzeni"
      ],
      "rows": [
        [
          "Merkez",
          "Kapalı masa",
          "Uzatılmış tabla"
        ],
        [
          "Bakış",
          "Karşı sandalye",
          "Masanın iki ucu"
        ],
        [
          "Hareket",
          "Sandalyeden kalkma",
          "Servis geçişi"
        ]
      ]
    }
  },
  "ankastre-mutfakta-ayni-seri-urunler-neden-sigmayabilir": {
    "intro": "Katalog fotoğrafındaki takımı beğendin. Fakat dolap planındaki her boşluk için ilgili modelin kendi kurulum çizimini istemen gerekir.",
    "sections": [
      {
        "title": "Mobilyacıya iki çizim ver",
        "paragraphs": [
          "Her cihaz için dış gövde ölçüsünü ve üreticinin istediği niş ölçüsünü ayrı sütunlara yaz. Dolap çiziminde ölçülerin bitmiş iç yüzeyler arasında alındığını doğrula. Kapak kalınlığı ve arkadaki tesisat alanını konuş."
        ]
      },
      {
        "title": "İki kapak aynı anda açıkken",
        "paragraphs": [
          "Köşede birleşen dolaplarda bir cihazın kulpu diğerinin kapağına çarpabilir. Plan üzerinde hareket yaylarını çiz. Fırının önünden geçerken buzdolabı çekmecesini açmak için nerede durulacağını göster."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Hazır mutfakta mevcut niş ile uyumlu modeli öncele.",
          "Yeni mutfakta sipariş kodlarını dolap üretiminden önce sabitle."
        ]
      }
    ],
    "task": "Mobilya ve cihaz tekliflerinde geçen model kodlarını harf harf karşılaştır.",
    "table": {
      "head": [
        "Buzdolabı",
        "Fırın"
      ],
      "rows": [
        [
          "Yerleşim",
          "Havalandırma boşluğu",
          "Kurulum nişi"
        ],
        [
          "Hareket",
          "Yana açılan kapak",
          "Öne açılan kapak"
        ],
        [
          "Erişim",
          "Alt çekmece",
          "Tepsi çıkarma"
        ]
      ]
    }
  },
  "yedek-filtre-fiyati-uc-yilda-ne-kadar-fark-yaratir": {
    "intro": "Etiket fiyatı yakın iki cihazın filtre giderleri zamanla ayrışabilir. Model kodunu ve kutudan çıkan yedekleri öğrenmeden yıllık maliyeti tahmin etmek zor.",
    "sections": [
      {
        "title": "Paket adedini tek parçaya indir",
        "paragraphs": [
          "İkili paket 900 TL ise bir parça 450 TL eder. Ancak tek filtreye ihtiyacın olduğunda ödemen gereken tutar 900 TL olabilir. Tekli satış olup olmadığını ve paketteki parçaların birlikte mi kullanıldığını doğrula."
        ]
      },
      {
        "title": "Takvim üzerinde işaretle",
        "paragraphs": [
          "Örnek olarak ilk filtre takılı gelsin ve her dokuz ayda değişim varsayalım. İlk 36 ayı tamamlamak için 9, 18 ve 27. aylarda üç yedek gerekir. İkili paket alırsan iki paket öder, bir filtreyi sonraki döneme bırakırsın. Kendi cihazında üreticinin değişim ölçütünü kullan."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Filtre tekli satılıyorsa ihtiyaç günündeki ödemeyi hesapla.",
          "Set zorunluysa dönem sonunda kalan parçayı ayrıca göster."
        ]
      }
    ],
    "task": "İki model için üç yıllık takvim çiz ve başlangıçta elinde bulunan filtreleri işaretle.",
    "table": {
      "head": [
        "Tekli satış",
        "İkili paket"
      ],
      "rows": [
        [
          "Örnek ihtiyaç",
          "Üç filtre",
          "Üç filtre"
        ],
        [
          "Ödeme birimi",
          "Üç parça",
          "İki paket"
        ],
        [
          "Kalan",
          "Sıfır",
          "Bir filtre"
        ]
      ]
    }
  },
  "balkonda-katlanir-masa-mi-sabit-masa-mi": {
    "intro": "Pazar kahvaltısı için yeterli görünen bir balkon, sandalye çekildiğinde kapının açılmasına izin vermeyebilir. Balkona günün diğer saatlerinde ne için çıktığını da düşün.",
    "sections": [
      {
        "title": "Kapıdan son sandalyeye",
        "paragraphs": [
          "Kapının açıldığı yayı kâğıtla işaretle. Masanın ayaklarını ve iki sandalyeyi yerleştir. Elinde bir tepsi varken boş sandalyeye ulaşmayı dene. Saksı sulama ve çamaşır asma günlerindeki geçişi de kontrol et."
        ]
      },
      {
        "title": "Katlanınca nereye gidiyor?",
        "paragraphs": [
          "Katlı genişliğiyle birlikte kalınlığı ve çıkıntılı menteşeleri ölç. Her kullanımdan sonra sandalyeleri başka odaya taşıman gerekiyorsa düzene ayıracağın zamanı hesapla. Minderlerin yağışlı günlerde nerede duracağını belirle."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Günde birkaç kez kullanıyorsan hazır duran küçük masayı dene.",
          "Balkonu birçok iş için kullanıyorsan katlama adımlarını say."
        ]
      }
    ],
    "task": "Bir hafta boyunca masayı kurman ve kaldırman gerekecek saatleri not et.",
    "table": {
      "head": [
        "Sabit masa",
        "Katlanır masa"
      ],
      "rows": [
        [
          "Sabah",
          "Kullanıma hazır",
          "Açma alanı gerekir"
        ],
        [
          "Gün içinde",
          "Geçiş genişliği sabit",
          "Katlanarak alan açılır"
        ],
        [
          "Depolama",
          "Minderler",
          "Masa ve sandalyeler"
        ]
      ]
    }
  },
  "erken-ucus-icin-havaalani-oteli-mantikli-mi": {
    "intro": "Uçak bileti ucuz göründüğünde gece ulaşımı ve bir gecelik konaklama masrafını ayrı hesapla. Kararını ilk toplu taşıma saatine göre sınayabilirsin.",
    "sections": [
      {
        "title": "Kapıdan çıkış saatini bul",
        "paragraphs": [
          "Havayolunun önerdiği terminalde bulunma saatinden geriye git. Transferin hareket noktasına yürüyüşü ve beklemeyi de düş. Otelin ücretsiz servisinin ilk seferini ve hangi terminalde durduğunu yazılı olarak sor."
        ]
      },
      {
        "title": "Bir gecenin toplamı",
        "paragraphs": [
          "Örnek olarak şehirdeki oda 1.600 TL ve özel transfer 900 TL olsun. Terminal yakınında servisi dahil oda 2.300 TL ise toplamda 200 TL daha ucuzdur. Servis yetişmiyorsa bu hesabı yeni ulaşım bedeliyle tekrarla."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Şehirde son akşamı değerlendireceksen dönüş saatini hesaba kat.",
          "Erken servis doğrulandıysa otelin terminale gerçek ulaşım süresine bak."
        ]
      }
    ],
    "task": "İki seçenek için odadan çıkış ve terminale varış saatlerini yaz.",
    "table": {
      "head": [
        "Şehir oteli",
        "Terminal oteli"
      ],
      "rows": [
        [
          "Örnek oda",
          "1.600 TL",
          "2.300 TL"
        ],
        [
          "Transfer",
          "900 TL",
          "Servis dahil"
        ],
        [
          "Toplam",
          "2.500 TL",
          "2.300 TL"
        ]
      ]
    }
  },
  "kalabalik-tatilde-villa-mi-ayri-odalar-mi": {
    "intro": "Sekiz kişilik bir evin yatak sayısı grubun oda ihtiyacını karşılamayabilir. Çiftler, tek kalanlar ve erken ayrılanlarla gerçek bir konaklama planı kur.",
    "sections": [
      {
        "title": "Oda çizelgesi hazırla",
        "paragraphs": [
          "Her geceyi ayrı sütuna yaz. Hangi yatakların ortak alanda açıldığını ve banyoların hangi odalardan erişildiğini belirt. Geç gelen biri salondan geçerken orada uyuyan birini rahatsız edecek mi?"
        ]
      },
      {
        "title": "Kişi başı hesabı düzelt",
        "paragraphs": [
          "Altı kişi üç gece, iki kişi bir gece kalırsa toplam 20 kişi-gece eder. Temizlik dahil 30.000 TL tutan evde eşit kişi-gece payı 1.500 TL olur. Otel teklifine aynı geceler için gereken oda sayısıyla bak."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Herkes aynı süre kalıyorsa ortak alanın değerini tartış.",
          "Giriş ve çıkışlar farklıysa ayrı oda fiyatlarını gece bazında topla."
        ]
      }
    ],
    "task": "Her yatak için bir isim yaz. İsimsiz kalan geceyi ve yatağı olmayan kişiyi işaretle.",
    "table": {
      "head": [
        "Villa",
        "Otel"
      ],
      "rows": [
        [
          "Fiyat birimi",
          "Evin tamamı",
          "Oda ve gece"
        ],
        [
          "Eksik gece",
          "Grup içinde paylaşım",
          "Oda sayısı değişebilir"
        ],
        [
          "Ortak alan",
          "Evin salonu",
          "Tesisteki buluşma alanı"
        ]
      ]
    }
  },
  "tur-programinda-gercekten-kac-saat-serbestsin": {
    "intro": "Dört günlük bir turun ilk akşam varıp son sabah döndüğünü düşün. Gitmek istediğin müze için yeterli zaman olup olmadığını gün sayısı söylemez.",
    "sections": [
      {
        "title": "Her günü saatlere böl",
        "paragraphs": [
          "Varış, bagaj, otele geçiş, buluşma ve dönüş saatlerini işaretle. İki gezi arasında kalan bir saatten bir sonraki buluşma noktasına yürüyüşü çıkar. Programda saat yoksa organizatörden örnek akış iste."
        ]
      },
      {
        "title": "Parçalanan zamanı fark et",
        "paragraphs": [
          "Üç ayrı 45 dakikalık boşluk 135 dakika eder. Ancak iki saat kesintisiz zaman isteyen bir ziyaret için yeterli olmaz. Öncelik verdiğin yerin açık gününü ve son giriş saatini kendi takvimiyle karşılaştır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Rehberli gezi önceliğinse anlatımın nerelerde dahil olduğunu sor.",
          "Tek başına gezmek istiyorsan en uzun kesintisiz aralığı bul."
        ]
      }
    ],
    "task": "Mutlaka görmek istediğin bir yere gidiş, ziyaret ve dönüşü program üzerinde işaretle.",
    "table": {
      "head": [
        "Dağınık molalar",
        "Uzun mola"
      ],
      "rows": [
        [
          "Toplam",
          "135 dakika",
          "120 dakika"
        ],
        [
          "En uzun parça",
          "45 dakika",
          "120 dakika"
        ],
        [
          "İki saatlik ziyaret",
          "Sığmaz",
          "Ulaşım hariç sığar"
        ]
      ]
    }
  },
  "yurt-disi-interneti-icin-kac-gb-gerekir": {
    "intro": "Harita, fotoğraf yedekleme ve görüntülü konuşma aynı gün içinde farklı miktarlarda veri kullanır. İhtiyacını kendi telefonundaki bir günlük kayıttan çıkar.",
    "sections": [
      {
        "title": "Geziye benzeyen bir günü seç",
        "paragraphs": [
          "Ev dışında gezdiğin günün başında ve sonunda uygulama bazında mobil veri sayaçlarını kaydet. Otel internetine bırakabileceğin yüklemeleri ayrı yaz. Bilgisayarla bağlantı paylaşacaksan paketin buna izin verdiğini doğrula."
        ]
      },
      {
        "title": "Yoğun günleri ayrı çarp",
        "paragraphs": [
          "Dört sakin günde günlük 350 MB, iki yoğun günde 1.200 MB tükettiğini varsay. Toplam 3.800 MB eder. Günlük sınırı olan pakette toplam hakkın yüksek olsa bile iki yoğun günü ayrıca kontrol et."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kullanım dengeliyse günlük sınırlar kolay planlanabilir.",
          "Veri ihtiyacı değişiyorsa ortak toplam hakkın geçerlilik süresini incele."
        ]
      }
    ],
    "task": "Yola çıkış ve dönüş saatlerini ekle. Paket süresinin hangi işlemle başladığını öğren.",
    "table": {
      "head": [
        "Günlük sınır",
        "Ortak havuz"
      ],
      "rows": [
        [
          "Sakin gün",
          "Kalanın devri önemli",
          "Toplamdan az düşer"
        ],
        [
          "Yoğun gün",
          "Günlük hakkı aşabilir",
          "Kalan miktarı kontrol et"
        ],
        [
          "Başlangıç",
          "Günün yenilenme saati",
          "Paket bitiş tarihi"
        ]
      ]
    }
  },
  "kiralik-aracta-dort-valiz-nasil-planlanir": {
    "intro": "Rezervasyonda görünen araç örnek model olabilir. Bagaj ihtiyacını kiralama sınıfı ve yolcu sayısıyla birlikte tarif edersen teslimde daha az sürpriz yaşarsın.",
    "sections": [
      {
        "title": "Bavulları evde diz",
        "paragraphs": [
          "Dört çantayı dik ve yatay iki düzende yerleştir. Tekerlekleri, yan cepleri ve üstte kalan tutacakları dahil ederek çevresindeki dikdörtgeni ölç. Çıkardığın ölçüyü arka koltuklar kullanımdayken sor."
        ]
      },
      {
        "title": "Aynı sınıfın alternatifleri",
        "paragraphs": [
          "Teslim edilebilecek iki modelin bagaj açıklığını karşılaştır. Dar yükleme ağzı sert kabuklu valizlerin dizilişini bozabilir. Bir büyük çanta yerine iki küçük yumuşak çantayla oluşan alanı tekrar ölç."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Araç değişebiliyorsa minimum bagaj ihtiyacını yazılı bildir.",
          "Çanta düzeni değişebiliyorsa önce elindeki alternatifleri dene."
        ]
      }
    ],
    "task": "Firmaya yolcu sayısını, en büyük çantanın ölçüsünü ve koltukların kullanımda kalacağını ilet.",
    "table": {
      "head": [
        "Sert valiz",
        "Yumuşak çanta"
      ],
      "rows": [
        [
          "Ölçü",
          "Tekerlek ve tutacak",
          "Dolu yan cepler"
        ],
        [
          "Diziliş",
          "Sabit köşeler",
          "Boşluğa göre biçim"
        ],
        [
          "Deneme",
          "Bagaj ağzından geçiş",
          "Üstte kalan hacim"
        ]
      ]
    }
  },
  "bagaj-dahil-bilet-mi-sonradan-ekleme-mi": {
    "intro": "Gidişte küçük bir çanta, dönüşte dolu bir valiz taşıyacaksan iki uçuşu aynı paketle satın almak fazladan masraf yaratabilir.",
    "sections": [
      {
        "title": "İki ayrı sepet aç",
        "paragraphs": [
          "Aynı uçuşları ve yolcu sayısını seç. Bir sepete her iki yönde bagaj dahil paketi koy. Diğerinde yalnız ihtiyacın olan yöne ek bagaj seç. Koltuk seçimi gibi gerçekten kullanacağın ekleri iki tarafta da eşitle."
        ]
      },
      {
        "title": "Yön başına fiyatı ayır",
        "paragraphs": [
          "Paket farkı tek yön için 450 TL ise gidiş dönüşte 900 TL ödersin. Yalnız dönüşe ek bagaj örneğin 620 TL tutuyorsa fark 280 TL olur. Her iki seçenekte ağırlık ve parça haklarının eşit olduğunu kontrol et."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "İki yönde de yükün varsa paket toplamını karşılaştır.",
          "Yalnız dönüşte gerekiyorsa tek yön eklentisini fiyatlandır."
        ]
      }
    ],
    "task": "Son ödeme ekranında her yolcunun adı altında görünen bagaj hakkını ayrı kontrol et.",
    "table": {
      "head": [
        "Paket",
        "Tek yön ekleme"
      ],
      "rows": [
        [
          "Gidiş",
          "450 TL",
          "0 TL"
        ],
        [
          "Dönüş",
          "450 TL",
          "620 TL"
        ],
        [
          "Örnek fark",
          "900 TL toplam",
          "280 TL daha az"
        ]
      ]
    }
  },
  "kamp-yerinde-cadirin-kapladigi-alan-nasil-hesaplanir": {
    "intro": "Çadırın tabanı ayrılan parsele sığsa bile kapıyı açacağın, eşyaları bırakacağın ve geçeceğin yer eksik kalabilir. Tam kurulu ölçüleri iste.",
    "sections": [
      {
        "title": "Çizime giriş alanını ekle",
        "paragraphs": [
          "Üreticinin yerleşim planından dış örtüyü, bagaj bölümünü ve belirtilen kurulum sınırlarını kâğıda aktar. İşletmeye ayrılan alana araç veya masa dahil olup olmadığını sor. Ağaç ve sabit mobilyaları plana ekle."
        ]
      },
      {
        "title": "Düz bir dikdörtgen varsayma",
        "paragraphs": [
          "Örnek olarak 4 × 5 metrelik alana 3 × 4 metrelik bir yerleşim çiz. Ortaladığında kenarlarda yarımşar metre kalır. Tam girişte bir ağaç varsa bu dağılımı değiştirmen gerekebilir."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sabit parselde tam kurulum çizimini işletmeyle paylaş.",
          "Serbest yerleşimde giriş yolunun yoğunluğunu ve zemin fotoğrafını sor."
        ]
      }
    ],
    "task": "Çadırın dış sınırlarını evde ip kullanarak yerde göster. Çantaları nereye koyacağını işaretle.",
    "table": {
      "head": [
        "Sabit parsel",
        "Serbest alan"
      ],
      "rows": [
        [
          "Ön bilgi",
          "Net sınırlar",
          "Kullanılabilir zemin"
        ],
        [
          "Engeller",
          "Sabit masa ve araç",
          "Ağaç ve geçişler"
        ],
        [
          "Giriş",
          "Parsel içi boşluk",
          "Ortak yola göre konum"
        ]
      ]
    }
  },
  "bungalov-fotografinda-hangi-alanlar-sana-ait": {
    "intro": "Fotoğraflardaki teras, bahçe ve mutfak farklı konaklama tiplerine ait olabilir. Rezervasyon öncesinde seçtiğin birimle fotoğrafı eşleştir.",
    "sections": [
      {
        "title": "Galeriyi üçe ayır",
        "paragraphs": [
          "Fotoğrafları yalnız sana ayrılan alanlar, ortak kullanılan yerler ve emin olamadıkların olarak grupla. Özellikle aynı isimle satılan farklı manzaralı birimler varsa tam oda tipini ve plana göre yönünü sor."
        ]
      },
      {
        "title": "Sabah rutinini tarif et",
        "paragraphs": [
          "Kahveyi hazırlayıp terasta oturmak istediğini düşün. Su ısıtıcısı odada mı, kahvaltı ortak salonda mı, terasa başka bir birimden geçiliyor mu? Bu sorular genel bir mahremiyet sorusundan daha net yanıt verebilir."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sessiz bir sabah istiyorsan servis ve giriş rotasını sor.",
          "Kalabalık grupla gideceksen ortak masanın kapasitesini öğren."
        ]
      }
    ],
    "task": "Rezervasyon ekranındaki birim adını seçtiğin üç fotoğrafla birlikte işletmeye gönder.",
    "table": {
      "head": [
        "Özel alan",
        "Ortak alan"
      ],
      "rows": [
        [
          "Teras",
          "Birimden doğrudan erişim",
          "Diğer misafirlerin rotası"
        ],
        [
          "Kahvaltı",
          "Birimde hazırlama imkânı",
          "Servis saatleri"
        ],
        [
          "Doğrulama",
          "Oda tipi fotoğrafı",
          "Tesis yerleşim planı"
        ]
      ]
    }
  },
  "gezi-cantasinda-kameraya-mi-gunluk-esyalara-mi-yer-acmali": {
    "intro": "Makineyi taşımakla onu gün boyunca kolayca çıkarabilmek farklı meseleler. En sık çekim yaptığın yürüyüşü evde bir çantayla prova et.",
    "sections": [
      {
        "title": "Sık kullanılanı üste koy",
        "paragraphs": [
          "Kameraya en çok kullandığın lensi takılı varsayarak toplam boyu ölç. Yağmurluk, su şişesi ve şarj cihazını da çantaya yerleştir. Bir şey çıkarmadan kameraya ulaşabiliyor musun?"
        ]
      },
      {
        "title": "Kaçırılan kareleri hatırla",
        "paragraphs": [
          "Son gezide objektif değiştirdiğin anları say. İkinci lensi yalnız bir kez kullandıysan o kareyi ne kadar önemsediğini düşün. Boşalan hacme günlük eşyaları koyunca ikinci çantaya ihtiyaç kalıp kalmadığını dene."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sık çekim yapıyorsan erişim süresini ölç.",
          "Uzun süre yürüyorsan dolu çantayı tart ve bölmeleri yeniden dağıt."
        ]
      }
    ],
    "task": "Çantayı üç kez açıp kapat. Her seferinde başka yere koymak zorunda kaldığın eşyaları listele.",
    "table": {
      "head": [
        "Fotoğraf ağırlıklı",
        "Yürüyüş ağırlıklı"
      ],
      "rows": [
        [
          "Öncelik",
          "Hızlı kamera erişimi",
          "Taşıma rahatlığı"
        ],
        [
          "Ek hacim",
          "İkinci lens",
          "Yağmurluk ve su"
        ],
        [
          "Prova",
          "Kamerayı çıkarma süresi",
          "Dolu çantayla yürüyüş"
        ]
      ]
    }
  },
  "otelde-kahvalti-paketi-hangi-gunlerde-ise-yarar": {
    "intro": "Kahvaltıyı çok sevsen bile erken turlar ve dönüş uçağı yüzünden ödediğin öğünlerin bir bölümüne yetişemeyebilirsin. Hesabı katılacağın sabahlarla yap.",
    "sections": [
      {
        "title": "Servis saatlerini takvime taşı",
        "paragraphs": [
          "Her sabah otelden ayrılacağın saati işaretle. Servisin açılışı ile çıkış arasındaki süreye hazırlanmayı da ekle. Erken çıkanlar için paket kahvaltı olup olmadığını ve fiyata dahil edilip edilmediğini sor."
        ]
      },
      {
        "title": "Öğün başına fark",
        "paragraphs": [
          "İki kişilik dört gecelik rezervasyonda kahvaltı farkı toplam 1.800 TL olsun. İkiniz de üç sabah katılırsanız toplam altı kahvaltı için kişi başına her sabah 300 TL ödersiniz. İki sabaha inerseniz bu tutar 450 TL olur."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sabah programın sabitse kullanılabilir öğünleri say.",
          "Rotan değişkense otelde tek günlük ekleme fiyatını öğren."
        ]
      }
    ],
    "task": "Paket farkını gerçekten katılacak kişi ve sabah sayısına böl.",
    "table": {
      "head": [
        "Üç sabah",
        "İki sabah"
      ],
      "rows": [
        [
          "Katılım",
          "İki kişi",
          "İki kişi"
        ],
        [
          "Öğün sayısı",
          "Altı",
          "Dört"
        ],
        [
          "Öğün başına",
          "300 TL",
          "450 TL"
        ]
      ]
    }
  },
  "masa-mikrofonu-mu-yaka-mikrofonu-mu-ayni-metni-uc-kez-oku": {
    "intro": "Masa başında iyi duyulan bir anlatım, sunum sırasında tahtaya dönünce değişebilir. Mikrofonu seçerken en hareketli bölümünü prova et.",
    "sections": [
      {
        "title": "Üç kısa kayıt hazırla",
        "paragraphs": [
          "Aynı cümleyi önce karşıya bakarak, sonra yana dönerek, son olarak ellerinle bir ürün gösterirken söyle. Her kaydın başında birkaç saniye bekle. Üzerindeki giysiyi ve oda düzenini sabit tut."
        ]
      },
      {
        "title": "Kaydı görüntüsüz dinle",
        "paragraphs": [
          "Birinden kayıt sırasını değiştirmesini iste. Kelimelerin kaybolduğu anları, giysi sesini ve masaya dokunuşları zamanıyla yaz. En yüksek sesi otomatik olarak kazanan saymamak için dinleme düzeylerini yakınlaştır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yerinden kalkmıyorsan masa düzeninin klavye sesini sınayabilirsin.",
          "Sürekli hareket ediyorsan giysi ve yön değişimini öne al."
        ]
      }
    ],
    "task": "Kendi çekiminde en sık yaptığın üç hareket için ayrı bir ses örneği iste.",
    "table": {
      "head": [
        "Masa mikrofonu",
        "Yaka mikrofonu"
      ],
      "rows": [
        [
          "Hareket",
          "Başın yönü",
          "Kumaş teması"
        ],
        [
          "Masa işi",
          "Klavye vuruşları",
          "Giysinin sürtünmesi"
        ],
        [
          "Prova",
          "Öne ve arkaya eğil",
          "Ürünü iki elle göster"
        ]
      ]
    }
  },
  "iki-kisilik-podcast-icin-kac-giris-ve-cikis-gerekir": {
    "intro": "Kutudaki kanal sayısını okuyunca iki mikrofonun ayrı kaydedileceğini düşünebilirsin. Önce konuşmacıların ne duyması ve kurguda neyin ayrılması gerektiğini yaz.",
    "sections": [
      {
        "title": "Sinyali kâğıtta izle",
        "paragraphs": [
          "İki mikrofon, iki kulaklık ve uzaktan bağlanan misafiri ayrı çiz. Her kişi için duyması gereken kaynakları işaretle. Ürün kılavuzunda aynı anda kullanılabilen mikrofon girişlerini ve bağımsız kulaklık ayarlarını bul."
        ]
      },
      {
        "title": "Örnek kayıt dosyasını aç",
        "paragraphs": [
          "İki kişi aynı anda konuşurken kısa bir deneme kaydı iste. Kurgu programında ilk konuşmacıyı tek başına dinleyebiliyor musun? Cihazın hangi kayıt modunda ayrı dosyalar veya kanallar ürettiğini doğrula."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sonradan ayrıntılı kurgu yapacaksan ayrı kayıtları öncele.",
          "Canlı yayın yapacaksan yayın sırasında erişeceğin ses kontrollerini dene."
        ]
      }
    ],
    "task": "Bir misafir daha eklenirse hangi girişin eksik kalacağını çizimde göster.",
    "table": {
      "head": [
        "Sonradan kurgu",
        "Canlı yayın"
      ],
      "rows": [
        [
          "Giriş",
          "Konuşmacı başına kayıt",
          "Hızlı seviye kontrolü"
        ],
        [
          "Kulaklık",
          "Geri dinleme",
          "Ayrı dinleme ayarları"
        ],
        [
          "Deneme",
          "Tek konuşmacıyı aç",
          "Misafir sesini ayarla"
        ]
      ]
    }
  },
  "tripod-secerken-govdeye-hangi-parcalari-eklemelisin": {
    "intro": "Kamera gövdesini tek başına tartmak günlük çekim düzenini eksik gösterir. En uzun objektifi ve üstte taşıdığın aksesuarları hesaba kat.",
    "sections": [
      {
        "title": "En ağır çekim gününü kur",
        "paragraphs": [
          "Gövde, objektif, pil, mikrofon ve bağlantı plakasının ağırlığını ayrı yaz. Örneğin 550, 720, 80, 110 ve 40 gramlık bir düzen toplam 1.500 gram eder. Başlık ve ayakların üretici sınırlarını ayrı doğrula."
        ]
      },
      {
        "title": "Kadraj kilitlenince izle",
        "paragraphs": [
          "Mağazada izinle kendi düzenine yakın bir kurulum dene. Kadrajı sabitleyip elini çektiğinde görüntünün kayıp kaymadığını kontrol et. Dikey çekimde bağlantı noktalarına erişimi de gözle."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Uzun objektif kullanıyorsan kadrajın sabit kalmasına bak.",
          "Sık yön değiştiriyorsan başlık ayarı için gereken hareketleri say."
        ]
      }
    ],
    "task": "Çekim çantandaki en ağır düzenin toplamını ve boş tripodun taşıma ağırlığını iki ayrı satıra yaz.",
    "table": {
      "head": [
        "Sabit kadraj",
        "Yön değiştirme"
      ],
      "rows": [
        [
          "Başlık",
          "Kilitten sonra kayma",
          "Dikey konuma geçiş"
        ],
        [
          "Ağırlık",
          "En ağır çekim seti",
          "Taşınacak toplam set"
        ],
        [
          "Erişim",
          "Pil ve kart kapağı",
          "Yan bağlantılar"
        ]
      ]
    }
  },
  "urun-videosunda-ikinci-isik-mi-yansitici-mi": {
    "intro": "Parlak bir kutunun üzerindeki yazı kayboluyorsa daha fazla ışık eklemeden önce yansımanın hangi açıdan geldiğini bul.",
    "sections": [
      {
        "title": "Tek değişkenle başla",
        "paragraphs": [
          "Kamera ve ürünü sabit tut. Pozlamayı sabitleyebiliyorsan aynı ayarda üç kare çek. Önce mevcut ışığı kullan, sonra karşı tarafa beyaz karton yerleştir, son olarak ışığın yönünü değiştir. Etiketin okunurluğunu büyüterek karşılaştır."
        ]
      },
      {
        "title": "Hareketli ürünü de göster",
        "paragraphs": [
          "Kutuyu eline alıp arka yüzünü çevirdiğin kısa bir video çek. İlk karede iyi görünen bir açı dönüşte parlayabilir. Kaybolan yazıların gölgede mi kaldığını yoksa açık bir lekeye mi dönüştüğünü ayır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sabit ürünlerde kartonla aldığın sonucu değerlendir.",
          "Hareket boyunca gölgeler değişiyorsa ikinci ışığı ödünç alıp karşılaştır."
        ]
      }
    ],
    "task": "Üç çekimi küçük telefon ekranında izle ve ilk bakışta okuyamadığın kelimeleri yaz.",
    "table": {
      "head": [
        "Beyaz karton",
        "İkinci ışık"
      ],
      "rows": [
        [
          "Yer",
          "Işık alan karşı yüz",
          "Ayarlanabilir açı"
        ],
        [
          "Deneme",
          "Etiket gölgesi",
          "Dönüşte parlama"
        ],
        [
          "Ek ihtiyaç",
          "Destek noktası",
          "Ayak ve güç kaynağı"
        ]
      ]
    }
  },
  "teleprompter-icin-mevcut-tabletin-yeterli-mi": {
    "intro": "Tablet ekrana sığsa bile kameranın önünde rahat okuyamayabilirsin. Önce normal çekim mesafende tek paragrafla bir okuma denemesi yap.",
    "sections": [
      {
        "title": "Metni gerçek ölçüde oynat",
        "paragraphs": [
          "Kullandığın yazı tipiyle yüz kelimelik bir metin hazırla. Tableti kamera hizasına yakın bir yere koy. Satır genişliğini daraltıp genişleterek aynı bölümü iki kez oku. Görüntüde göz hareketlerinin ne kadar fark edildiğini karşılaştır."
        ]
      },
      {
        "title": "Bir hata provası yap",
        "paragraphs": [
          "Bilerek bir cümleyi atla ve önceki satıra dön. Kumandaya ulaşmak, metni durdurmak ve aynı hızla devam etmek kolay mı? Uygulamanın yansıtma seçeneğini ve tutucunun kılıflı ölçüyü desteklediğini doğrula."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kısa metinde satır uzunluğunu düzenlemek yeterli olabilir.",
          "Tek başına uzun çekimde kumanda ve hızlı geri dönüş önem kazanır."
        ]
      }
    ],
    "task": "Bir dakikalık doğaçlama anlatımla metinden okuduğun kaydı sessiz izle.",
    "table": {
      "head": [
        "Kısa video",
        "Uzun anlatım"
      ],
      "rows": [
        [
          "Metin",
          "Satır sonları",
          "Paragraflar arası boşluk"
        ],
        [
          "Kontrol",
          "Başlat ve durdur",
          "Geri sar ve hız değiştir"
        ],
        [
          "İzleme",
          "Göz hareketleri",
          "Ritmin korunması"
        ]
      ]
    }
  },
  "gece-kurgu-yapanlar-icin-kulaklik-mi-studyo-monitoru-mu": {
    "intro": "Çalışma saatlerin akşam geç başlıyorsa hoparlörleri ne sıklıkta kullanabileceğin kararını etkiler. Önce teslim ettiğin son videoyu üç yerde dinle.",
    "sections": [
      {
        "title": "Sorunlu saniyeleri seç",
        "paragraphs": [
          "Bir cümlenin müzik altında kaldığı, geçiş sesinin yükseldiği ve ortam uğultusunun fark edildiği üç bölümü işaretle. Kulaklıkta, mevcut hoparlörde ve telefonda aynı saniyelere dön. Hangi sorunu ilk nerede duyduğunu kaydet."
        ]
      },
      {
        "title": "Masanın gerçek hâli",
        "paragraphs": [
          "İki hoparlör için ekranın yanlarına kâğıt şablon koy. Çalışma konumunda araya ekran veya raf girip girmediğine bak. Akşam kullanabildiğin ses düzeyinde konuşma ayrıntılarını değerlendirebildiğinden emin ol."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Gece sessizlik gerekiyorsa kulaklığı uzun bir kurgu oturumunda dene.",
          "Gündüz birlikte iş dinliyorsanız iki oturma noktasını da sınayın."
        ]
      }
    ],
    "task": "Geçen hafta kaç saat tek başına ve kaç saat bir başkasıyla ses kontrolü yaptığını yaz.",
    "table": {
      "head": [
        "Kulaklık",
        "Stüdyo monitörü"
      ],
      "rows": [
        [
          "Ortam",
          "Gece çalışma",
          "Ortak dinleme"
        ],
        [
          "Masa",
          "Kablo ve saklama",
          "İki hoparlörün yeri"
        ],
        [
          "Kontrol",
          "Uzun oturum",
          "Farklı dinleme konumu"
        ]
      ]
    }
  },
  "midi-klavye-mi-dijital-piyano-mu-ilk-parcani-dusun": {
    "intro": "Bilgisayarda ritim yazmakla oturup iki elle piyano çalmak farklı hazırlıklar gerektirir. En sık yapacağın işi ilk notadan önceki adımlarıyla tarif et.",
    "sections": [
      {
        "title": "Başlama süresini ölç",
        "paragraphs": [
          "Bir seçenekte bilgisayarı, yazılımı ve ses çıkışını hazırlaman gerekebilir. Diğerinde dahili sesleri kullanabilirsin. İlgilendiğin modelin bilgisayar olmadan ne yapabildiğini doğrula. Sık kullandığın sesin açılması için gereken işlemleri say."
        ]
      },
      {
        "title": "Parçanın en geniş aralığı",
        "paragraphs": [
          "Çalmak istediğin bölümün en pes ve en tiz notalarını belirle. İki elin aynı anda ihtiyaç duyduğu aralığı dene. Oktav değiştirme düğmesine bir elin doluyken erişmen gerekip gerekmediğini gözle."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kısa melodileri katmanlı kaydediyorsan masa alanını da düşün.",
          "İki elle kesintisiz çalıyorsan tuş aralığını parçayla sınayabilirsin."
        ]
      }
    ],
    "task": "En sevdiğin sekiz ölçüyü mağazada iki farklı düzende çal.",
    "table": {
      "head": [
        "MIDI klavye",
        "Dijital piyano"
      ],
      "rows": [
        [
          "İlk ses",
          "Yazılım bağlantısı",
          "Dahili ses kontrolü"
        ],
        [
          "Yer",
          "Masa ve bilgisayar",
          "Stand ve pedal"
        ],
        [
          "Çalma",
          "Kayıt katmanları",
          "İki el aralığı"
        ]
      ]
    }
  },
  "kisa-urun-videolarinda-telefonu-ne-zaman-degistirmeli": {
    "intro": "Yeni kamera bütçesi ayırmadan önce yayımlamadığın son beş videoya bak. Görüntüden şikâyet ettiğin bölümde ışık, ses ve kadrajı ayrı değerlendir.",
    "sections": [
      {
        "title": "Tek ürünü üç kez çek",
        "paragraphs": [
          "Telefonu sabitleyip aynı kutuyu önce normal yerinde, sonra pencere yanında ve son olarak daha sade bir fonda çek. Üç videoyu da kullandığın uygulamanın aynı çıktı ayarıyla dışa aktar. Etiketleri telefonda büyütmeden oku."
        ]
      },
      {
        "title": "Kurguya kadar geçen süre",
        "paragraphs": [
          "Ödünç alabileceğin bir kamerayla aynı çekimi yap. Dosya aktarımı, renk düzenlemesi ve dikey kırpma dahil teslim süresini ölç. On dakikalık ek iş haftada altı çekimde bir saate ulaşır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Işık değişince sorun çözülüyorsa mevcut telefonla yeni düzeni dene.",
          "Yakın planda gerekli ayrıntı hâlâ eksikse kamerayı kendi ürününle karşılaştır."
        ]
      }
    ],
    "task": "Beş videodan kaçının yalnızca daha sade bir fonla kullanılabileceğini işaretle.",
    "table": {
      "head": [
        "Telefon",
        "Ayrı kamera"
      ],
      "rows": [
        [
          "Çekim",
          "Mevcut uygulama",
          "Lens ve netlik seçimi"
        ],
        [
          "Kurgu",
          "Doğrudan düzenleme",
          "Dosya aktarımı"
        ],
        [
          "Çıktı",
          "Dikey paylaşım",
          "Kırpma sonrası ayrıntı"
        ]
      ]
    }
  },
  "cevrim-ici-derste-yanki-mi-klavye-sesi-mi-daha-baskin": {
    "intro": "Karşı tarafın duyduğu ses ile senin odanda duyduğun ses farklı olabilir. Yeni ekipman almadan önce derste yaptığın işleri kısa bir deneme görüşmesine taşı.",
    "sections": [
      {
        "title": "Üç bölüm kaydet",
        "paragraphs": [
          "Yalnız kendi sesinle bir örnek hazırla. İlk bölümde konuş, ikincide konuşurken yazı yaz, son bölümde ekrana bakmak için sandalyeni geri çek. Seçili mikrofonu ve uygulamanın ses ayarlarını not et."
        ]
      },
      {
        "title": "Masadaki yeri değiştir",
        "paragraphs": [
          "Mikrofonu klavyeden uzaklaştırıp aynı kaydı tekrarla. Ardından kulaklık kullanarak dene. Her turda tek değişiklik yaparsan hangi düzende kelimelerin daha anlaşılır kaldığını kolayca duyarsın."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yazı yazarken sorun artıyorsa mikrofon konumunu karşılaştır.",
          "Ses karşı tarafa geri dönüyorsa kulaklıklı görüşmeyi dene."
        ]
      }
    ],
    "task": "Bir dinleyiciden zor anladığı üç kelimeyi ve geçtiği saniyeyi yazmasını iste.",
    "table": {
      "head": [
        "Klavye etkisi",
        "Oda etkisi"
      ],
      "rows": [
        [
          "Deneme",
          "Yazarken konuş",
          "Konuşurken geri çekil"
        ],
        [
          "Tek değişiklik",
          "Mikrofon konumu",
          "Konuşma mesafesi"
        ],
        [
          "Dinleme",
          "Tuş vuruşları",
          "Kelime sonları"
        ]
      ]
    }
  },
  "yemek-fotografinda-yeni-lens-almadan-kadraji-nasil-denersin": {
    "intro": "Dar bir mutfakta aynı tabağın tamamını çekmek için ne kadar geri gidebildiğin belirleyici olabilir. En büyük tabağını ve normal masanı kullan.",
    "sections": [
      {
        "title": "Kadraj sınırını bantla göster",
        "paragraphs": [
          "Masaya servis tabağı, bardak ve çatal yerleştir. Kamerayı günlük kullanabildiğin iki noktadan dene. Her noktada fotoğrafın dışında kalan nesneleri not et. Zeminde daha fazla geri gidemediğin yeri işaretle."
        ]
      },
      {
        "title": "Son paylaşım ölçüsüne kırp",
        "paragraphs": [
          "Aynı kareyi kare ve dikey yayın biçimlerinde kes. Tabağın kenarından veya bardaktan ne kadar kaybettiğine bak. Mağazada farklı bir objektif deneyeceksen masa genişliğini ve kamera mesafesini yanında götür."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Açı değişikliğiyle tabak sığıyorsa mevcut objektifle devam etmeyi dene.",
          "Geri çekilme alanı yoksa daha geniş görüşü aynı mesafede karşılaştır."
        ]
      }
    ],
    "task": "Kullanacağın iki paylaşım oranında da görünen ortak alanı çiz.",
    "table": {
      "head": [
        "Kare yayın",
        "Dikey yayın"
      ],
      "rows": [
        [
          "Sınır",
          "Tabağın çevresi",
          "Sağ ve sol kenar"
        ],
        [
          "Ek nesne",
          "Yan tarafta çatal",
          "Üstte bardak"
        ],
        [
          "Kontrol",
          "Merkezde boşluk",
          "Alt yazı payı"
        ]
      ]
    }
  },
  "ikinci-el-gitar-ilanindaki-ses-kaydi-ne-anlatir": {
    "intro": "Satıcıdan gelen kısa bir kayıt ton hakkında fikir verebilir. Odanın, mikrofonun ve eklenen efektlerin payını ayırmak için kaydın nasıl yapıldığını sor.",
    "sections": [
      {
        "title": "Karşılaştırılabilir örnek iste",
        "paragraphs": [
          "Satıcıdan aynı kısa melodiyi ve birkaç açık akoru tek kayıtta çalmasını rica et. Telefonun sabit kalması, arka planda müzik olmaması ve varsa efektlerin belirtilmesi farkları yorumlamayı kolaylaştırır."
        ]
      },
      {
        "title": "Görüşmede aynı parçaya dön",
        "paragraphs": [
          "Kendi çaldığın bir bölümle kayıtta duyduğun bölümü art arda dene. Teller arasında seni rahatsız eden belirgin farkları yaz. Kayıtta duyulmayan sap hissi ve gövde rahatlığı için oturarak ayrıca zaman ayır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Uzaktan ilan elerken aynı kayıt koşullarını iste.",
          "Yüz yüze görüşmede alıştığın parçanın hissini öne al."
        ]
      }
    ],
    "task": "Kayda göre cevaplayamadığın üç soruyu randevu öncesi listele.",
    "table": {
      "head": [
        "İlan kaydı",
        "Yüz yüze"
      ],
      "rows": [
        [
          "Ses",
          "Efektsiz örnek",
          "Kendi çaldığın bölüm"
        ],
        [
          "Denge",
          "Aynı konumdan akor",
          "Telleri tek tek dinle"
        ],
        [
          "Hissetme",
          "Görüntüyle sınırlı",
          "Sap ve gövde rahatlığı"
        ]
      ]
    }
  },
  "ikinci-el-piyanoda-stand-ve-pedal-fiyata-dahil-mi": {
    "intro": "Fotoğraftaki piyano, sehpa, tabure ve pedal tek takım gibi görünür. Satıcı yalnız klavyeyi veriyorsa evde çalmaya başlamanın maliyeti değişir.",
    "sections": [
      {
        "title": "Karedeki parçaları say",
        "paragraphs": [
          "Model etiketini ve dahil olan aksesuarların tam listesini iste. Standın bağlantı parçalarıyla birlikte teslim edilip edilmeyeceğini sor. Pedalın işlevlerini cihazla birlikte deneme fırsatı bul."
        ]
      },
      {
        "title": "Eksikleri ayrı fiyatlandır",
        "paragraphs": [
          "Örnek olarak çıplak cihaz 11.000 TL, stand 1.200 TL, pedal 600 TL ve taşıma 700 TL olsun. İlk gün toplamı 13.500 TL olur. Aynı parçaları ve teslimatı içeren 13.200 TL’lik bir set bu durumda 300 TL avantajlıdır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Zaten uyumlu standın varsa tekrar satın alma bedelini çıkar.",
          "Sık taşınacaksan sökülen parçaların sayısını ve ağırlığını öğren."
        ]
      }
    ],
    "task": "İki ilanda eksik kalan her parçaya bir fiyat ve bulunabilirlik notu ekle.",
    "table": {
      "head": [
        "Parçalı alım",
        "Hazır set"
      ],
      "rows": [
        [
          "Cihaz",
          "11.000 TL",
          "Pakete dahil"
        ],
        [
          "Ekler ve taşıma",
          "2.500 TL",
          "Pakete dahil"
        ],
        [
          "Örnek toplam",
          "13.500 TL",
          "13.200 TL"
        ]
      ]
    }
  },
  "ikinci-el-monitor-icin-yanina-hangi-dosyalari-almalisin": {
    "intro": "Bir monitörü hareketli mağaza videosuyla değerlendirmek kolaydır. Gün boyu üzerinde çalışacağın küçük yazılar ve düz zeminler daha başka ayrıntılar gösterir.",
    "sections": [
      {
        "title": "Küçük bir deneme klasörü",
        "paragraphs": [
          "Kişisel veri içermeyen örnek tablo, açık ve koyu düz renk sayfaları ve sık baktığın bir fotoğraf hazırla. Kendi bilgisayarınla bağlanma imkânını önceden sor. Ekranın önerilen çözünürlüğünü ve kullandığın ölçeklemeyi kontrol et."
        ]
      },
      {
        "title": "Gördüğün izi takip et",
        "paragraphs": [
          "Belgeyi ekranda hareket ettir. İşaret belgeyle taşınıyorsa dosyayı başka ekranda aç. Aynı yerde kalıyorsa farklı zeminlerde tekrar bak. Satıcının işaret ettiği kozmetik kusuru normal oturma mesafenden değerlendir."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Metin ağırlıklı işte tabloyu tam bir sayfa kaydır.",
          "Görsel işinde alıştığın fotoğrafı aynı uygulamayla aç."
        ]
      }
    ],
    "task": "Dönüşte hatırlamak için gördüğün izin yerini dokuz karelik basit bir çizimde göster.",
    "table": {
      "head": [
        "Ofis işi",
        "Görsel iş"
      ],
      "rows": [
        [
          "Dosya",
          "İnce çizgili tablo",
          "Tanıdık fotoğraf"
        ],
        [
          "Hareket",
          "Sayfa kaydırma",
          "Pencereyi taşıma"
        ],
        [
          "Ayrıntı",
          "Küçük harfler",
          "Düz renk geçişleri"
        ]
      ]
    }
  },
  "ikinci-el-projeksiyonda-saticinin-odasi-seni-yaniltmasin": {
    "intro": "Karanlık odada küçük bir yüzeye düşen parlak görüntü, evindeki geniş duvarda aynı izlenimi vermeyebilir. Denemenin koşullarını kayıt altına al.",
    "sections": [
      {
        "title": "Mesafeyi eşitle",
        "paragraphs": [
          "Satıcının kurulumunda görüntü genişliğini ve cihazla yüzey arasındaki mesafeyi sor. Evindeki raf konumuyla karşılaştır. Kendi odanda da kullanacağın bir altyazılı sahne ve köşelerinde yazı olan bir sunum götür."
        ]
      },
      {
        "title": "Sessiz sahneye dikkat et",
        "paragraphs": [
          "Ses sistemini kısa süreliğine susturup kendi oturma mesafene geç. Fan sesini hangi görüntü modunda dinlediğini yaz. Parlaklık modunu değiştirdiğinde hem görüntüyü hem duyduğun sesi yeniden değerlendir."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sunum için köşe yazılarının okunurluğunu öncele.",
          "Film için uzun sessiz sahnelerde cihazı dinle."
        ]
      }
    ],
    "task": "Satıcıdan görüntü modu, mesafe ve genişliği aynı mesajda iste.",
    "table": {
      "head": [
        "Satıcının odası",
        "Kendi odan"
      ],
      "rows": [
        [
          "Mesafe",
          "Cihazın test konumu",
          "Rafın konumu"
        ],
        [
          "Işık",
          "Gösterim saati",
          "Normal izleme saati"
        ],
        [
          "Ses",
          "Cihaza yakın dinle",
          "Koltuk mesafesi"
        ]
      ]
    }
  },
  "ikinci-el-lenste-ornek-kareleri-nasil-karsilastirirsin": {
    "intro": "Küçültülmüş ilan fotoğrafları kenarlardaki ayrıntıları saklayabilir. Aynı konuyu kendi gövdenle birkaç kez çekmek daha anlamlı bir karşılaştırma sunar.",
    "sections": [
      {
        "title": "Tek bir konu seç",
        "paragraphs": [
          "Düz bir yüzeyde benzer boyutta yazılar veya desenler bul. Kamerayı yüzeye paralel konumlandırıp aynı noktaya birkaç kez netle. Çekimler arasında uzaklığı değiştirme. Merkez ve köşeleri aynı büyütmede incele."
        ]
      },
      {
        "title": "Tek kareyle karar verme",
        "paragraphs": [
          "Bir köşe yumuşak görünüyorsa konumu ve netlemeyi kontrol edip çekimi tekrarla. Mümkünse aynı düzeni mevcut objektifinle de dene. Belirgin fark sürerse tanı koymaya çalışmadan uzman incelemesi iste."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Portre için kendi çekim uzaklığındaki yüz ayrıntısına bak.",
          "Belge çekiminde köşelerdeki küçük metni incele."
        ]
      }
    ],
    "task": "Kopyaları aynı boyutta dışa aktar ve dosya adlarını görmeden tercih ettiğin kareleri seç.",
    "table": {
      "head": [
        "Portre",
        "Belge"
      ],
      "rows": [
        [
          "Netlik",
          "Göz çevresi",
          "Dört köşe"
        ],
        [
          "Uzaklık",
          "Normal çekim noktası",
          "Sayfayı sığdıran konum"
        ],
        [
          "Kıyas",
          "Aynı yüz ayrıntısı",
          "Aynı punto"
        ]
      ]
    }
  },
  "ikinci-el-bilgisayarda-uygulama-uyumunu-nasil-dogrularsin": {
    "intro": "Bütçene uygun bir bilgisayar buldun ama her gün kullandığın uygulamanın gereken sürümü açılacak mı? Kararı mevcut projenin ihtiyaçlarından başlat.",
    "sections": [
      {
        "title": "Bağımlılık listesi çıkar",
        "paragraphs": [
          "Ana yazılımın yanına eklenti, yazı tipi, harici cihaz ve teslim dosyası biçimini yaz. Üreticilerin destek sayfalarında kullanacağın sürüm için istenen işletim sistemi ve işlemciyi kontrol et. Eski bir eğitim videosunu güncel destek kanıtı sayma."
        ]
      },
      {
        "title": "Sadece açılışı deneme",
        "paragraphs": [
          "Kendi hesabını satıcının cihazına bağlamadan, gizli bilgi içermeyen örnek bir dosyayı uygun deneme ortamında açtır. Bir değişiklik yapıp çıktı al. Başka bir cihazda çıktının biçimini ve eksik eklentileri kontrol et."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Tek uygulama kritikse o sürümün desteğini şart koş.",
          "Birçok çevre birimin varsa adaptör ve sürücü ihtiyacını birlikte yaz."
        ]
      }
    ],
    "task": "Bir haftalık teslim işlerinden en karmaşık olanını üç dakikalık deneme dosyasına indir.",
    "table": {
      "head": [
        "Tek yazılım",
        "Ekipman seti"
      ],
      "rows": [
        [
          "Uyum",
          "Sürüm ve eklenti",
          "Sürücü ve bağlantı"
        ],
        [
          "Prova",
          "Örnek çıktı",
          "Tüm parçalar birlikte"
        ],
        [
          "Ek gider",
          "Lisans yükseltme",
          "Adaptör ve kablo"
        ]
      ]
    }
  },
  "ikinci-el-telefon-kamerasini-ilan-fotografindan-nasil-ayirirsin": {
    "intro": "Satıcının paylaştığı manzara fotoğrafı güzel görünebilir. Sen daha çok belge tarıyor veya iç mekânda video çekiyorsan aynı denemeyi bu görevlerle yap.",
    "sections": [
      {
        "title": "Kendi örnek sahneni hazırla",
        "paragraphs": [
          "Bir dergi sayfası, küçük yazılı kutu ve hareketli bir nesne seç. İki cihazı aynı ışıkta aynı noktadan dene. Hangi kamera seçeneğinin açık olduğunu not et. Düz metnin özellikle köşelerine bak."
        ]
      },
      {
        "title": "Videoyu son kullanacağın yerde izle",
        "paragraphs": [
          "Kısa bir videoda yakın ve uzak nesne arasında geçiş yap. Dosyaları izinle aynı ekranda karşılaştır. Mesajlaşma uygulamasının küçülttüğü bir kopyayla orijinali birbirine karıştırma."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sık belge çekiyorsan yazı okunurluğunu büyütmeden değerlendir.",
          "Aile videosunda hareket sırasında görüntü ve sesi birlikte izle."
        ]
      }
    ],
    "task": "Her telefondan üç örnek al ve yalnız kullanacağın görevlerdeki farkları yaz.",
    "table": {
      "head": [
        "Belge",
        "Video"
      ],
      "rows": [
        [
          "Konu",
          "Küçük yazı",
          "Hareketli nesne"
        ],
        [
          "Mesafe",
          "Sabit kadraj",
          "Yakından uzağa"
        ],
        [
          "Kontrol",
          "Sayfa köşeleri",
          "Ses ve geçiş"
        ]
      ]
    }
  },
  "iki-arac-ilanindaki-donanim-farki-nasil-dogrulanir": {
    "intro": "Aynı model yılı ve paket adıyla listelenen araçlarda günlük kullandığın özellikler farklı çıkabilir. Favori ilanlarını ortak bir özellik listesine aktar.",
    "sections": [
      {
        "title": "İlan başlığından somut soruya",
        "paragraphs": [
          "İlanda geçen konfor paketi yerine aradığın işlevi yaz. Örneğin telefon bağlantısı istiyorsan kendi uygulamanı kablolu mu kablosuz mu kullanacağını belirt. Satıcıdan ilgili menünün kişisel bilgileri kapalı görüntüsünü iste."
        ]
      },
      {
        "title": "Aracın yanında doğrula",
        "paragraphs": [
          "Araç park hâlindeyken satıcıdan işlevi göstermesini rica et. Donanımın fabrika çıkışı mı sonradan mı eklendiğini ve ücretli hizmet gerektirip gerektirmediğini sor. Bu liste mekanik durum için bağımsız incelemenin yerini tutmaz."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Her gün kullandığın özellik eksikse fiyat farkını yeniden düşün.",
          "Yılda birkaç kez kullanacağın seçenekleri ayrı puanla."
        ]
      }
    ],
    "task": "İlanlardaki beş ortak iddiayı doğrulandı, belirsiz ve yok şeklinde sınıflandır.",
    "table": {
      "head": [
        "İlanda",
        "Görüşmede"
      ],
      "rows": [
        [
          "Telefon",
          "Bağlantı adı",
          "Gerçek işlev"
        ],
        [
          "Paket",
          "Satıcı beyanı",
          "Ekipman gösterimi"
        ],
        [
          "Ek servis",
          "Üyelik bilgisi",
          "Kalan süre"
        ]
      ]
    }
  },
  "ikinci-el-kumandayi-kendi-oyun-tarzinla-nasil-denersin": {
    "intro": "Bir kumanda menüde düzgün çalışabilir. Yarış oyununda hassas dönüş veya iki kişinin aynı anda oynaması farklı ihtiyaçları ortaya çıkarır.",
    "sections": [
      {
        "title": "Kısa bir oyun bölümü seç",
        "paragraphs": [
          "Satıcıyla önceden hangi oyunu deneyebileceğini konuş. Sık kullandığın dört hareketi belirle. Aynı hareketleri önce birinci sonra ikinci kumandayla yap. Oyun içindeki kişisel düğme eşleşmelerinin farklı olup olmadığını kontrol et."
        ]
      },
      {
        "title": "İkinci oyuncuyu ekle",
        "paragraphs": [
          "İki kumandayı aynı oturumda dene. Aralarında geçiş yaparken bağlantı ve oyuncu atamasını gözle. Beş dakikalık denemeden toplam pil ömrü çıkarmak yerine satıcıya son uzun oturumunu sor."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Tek kişilik oyunda en çok kullandığın tuşların hissini karşılaştır.",
          "Paylaşımlı oyunda iki kumandanın eşzamanlı çalışmasını doğrula."
        ]
      }
    ],
    "task": "Test edeceğin hareketleri oyunun başından erişilebilir bir bölümde sırala.",
    "table": {
      "head": [
        "Tek oyuncu",
        "İki oyuncu"
      ],
      "rows": [
        [
          "Giriş",
          "Düğme tepkisi",
          "Birlikte bağlanma"
        ],
        [
          "Ayar",
          "Tuş yerleşimi",
          "Profil seçimi"
        ],
        [
          "Deneme",
          "Hassas hareket",
          "Eşzamanlı kontrol"
        ]
      ]
    }
  },
  "ikinci-el-fotograf-makinesinde-cekim-sayisi-yeterli-mi": {
    "intro": "İki gövdeden daha az çekim yapılanı seçmek cazip gelebilir. Taşıma koşulları, kullanım biçimi ve beraberindeki parçalar da günlük deneyimi değiştirir.",
    "sections": [
      {
        "title": "Sayının kaynağını sor",
        "paragraphs": [
          "Satıcıya verdiği sayıyı hangi yöntemle ve ne zaman elde ettiğini sor. Modelin farklı çekim biçimlerinin bu değere nasıl yansıdığını üretici belgelerinden doğrula. İki farklı modelin sayaçlarını doğrudan ortak bir ömür ölçüsü sayma."
        ]
      },
      {
        "title": "Bir çekim gününü canlandır",
        "paragraphs": [
          "Ekran açısı, menü tekerleği, kart bölmesi ve pil kapağı gibi sürekli kullanacağın parçaları sırayla dene. Birkaç fotoğrafı kaydedip geri izle. Kendi arşivleme programında örnek dosyanın açıldığını kontrol et."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Video ağırlıklı kullanımda kayıt ve aktarım denemesine zaman ayır.",
          "Fotoğraf ağırlıklı kullanımda sık kullandığın kontrolleri dene."
        ]
      }
    ],
    "task": "Her iki gövde için kaynağı belirsiz iddiaları ve doğrudan gözlemlerini ayrı sütunlara yaz.",
    "table": {
      "head": [
        "Fotoğraf",
        "Video"
      ],
      "rows": [
        [
          "Kayıt",
          "Ardışık kareler",
          "Kısa klip"
        ],
        [
          "Kontrol",
          "Tekerlek ve düğmeler",
          "Ekran ve bağlantılar"
        ],
        [
          "Aktarım",
          "Arşivde açma",
          "Kurguya alma"
        ]
      ]
    }
  },
  "kagit-ajanda-mi-dijital-takvim-mi-bir-haftalik-deney": {
    "intro": "Takvimdeki toplantı saati sürekli değişiyor ama yeni fikirleri elinle yazınca daha kolay buluyorsun. Planını iki yöntemle aynı hafta üzerinden dene.",
    "sections": [
      {
        "title": "Eski bir haftayı yeniden kur",
        "paragraphs": [
          "Geçen haftadan üç sabit randevu, iki ertelenen görev ve bir uzun toplantı notu seç. Ajandada ve tablette aynı değişiklikleri yap. Ertesi gün nottaki bir kararın tarihini bulmak için geçen süreyi ölç."
        ]
      },
      {
        "title": "İki yere yazmanın bedeli",
        "paragraphs": [
          "Hatırlatıcıyı telefona, ayrıntıyı kâğıda yazıyorsan bunları birbirine bağlayacak kısa bir başlık seç. Her düzeltmeyi iki yerde tekrarlıyorsan hangisinin güncel kalacağına baştan karar ver."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Tarihler sık değişiyorsa bildirimi ve taşımayı dene.",
          "Notlar çizim ağırlıklıysa boş sayfa düzenine öncelik ver."
        ]
      }
    ],
    "task": "Cuma günü açık kalan görevleri tek bakışta bulabildiğin yöntemi işaretle.",
    "table": {
      "head": [
        "Kâğıt",
        "Dijital"
      ],
      "rows": [
        [
          "Değişiklik",
          "Üstünü çiz ve taşı",
          "Yeni saate sürükle"
        ],
        [
          "Not",
          "Kenar çizimi",
          "Arama kelimesi"
        ],
        [
          "Takip",
          "Haftalık gözden geçirme",
          "Bildirim"
        ]
      ]
    }
  },
  "aile-bulusmasi-icin-kutu-oyunu-mu-ortak-yapboz-mu": {
    "intro": "Herkesin aynı anda masaya oturamadığı bir akşamda oyunun yarıda kalması keyfi bozabilir. Hediye seçerken önce grubun nasıl toplandığını düşün.",
    "sections": [
      {
        "title": "Masaya kim ne zaman geliyor?",
        "paragraphs": [
          "Son buluşmada ilk gelenle son gelen arasındaki süreyi hatırla. Bazıları mutfağa gidip geliyorsa sıra bekleten kurallar zorlayabilir. Ortak yapbozda ise masanın yemek saatinde boşalması gerekip gerekmediğini kontrol et."
        ]
      },
      {
        "title": "İlk on dakikayı tasarla",
        "paragraphs": [
          "Bir oyuncu kuralları anlatırken diğerlerinin ne yapacağını düşün. Yapboz seçiyorsan görselde farklı kişilerin ayrı çalışabileceği desenler bul. İlk kez katılan birinin nereden başlayacağını gösterebilmelisin."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Herkes aynı süre kalıyorsa kısa turlu oyunları incele.",
          "Katılım değişkense masada bırakılabilen ortak çalışmayı düşün."
        ]
      }
    ],
    "task": "Akşamın başlangıç, yemek ve dağılma saatlerini yazıp kesintisiz süreyi hesapla.",
    "table": {
      "head": [
        "Kutu oyunu",
        "Yapboz"
      ],
      "rows": [
        [
          "Başlangıç",
          "Ortak kurallar",
          "Parça ayırma"
        ],
        [
          "Ara katılım",
          "Turu bekleme",
          "Bölüm seçme"
        ],
        [
          "Masa",
          "Bir oturum",
          "Uzun süreli alan"
        ]
      ]
    }
  },
  "hediye-kitapta-ozel-baskiya-ne-zaman-deger": {
    "intro": "Aynı eserin cep boyu, ciltli ve açıklamalı baskıları arasında kaldığında hediyeyi alacak kişinin kitabı nerede okuyacağını düşün.",
    "sections": [
      {
        "title": "İçerik farkını bul",
        "paragraphs": [
          "Yayınevinin örnek sayfalarında çevirmen, önsöz, dipnotlar ve görselleri karşılaştır. Fazladan sayfaların açıklamalardan mı büyük puntodan mı kaynaklandığını anlamaya çalış. Kitabı zaten okumuş birine farklı bir çeviri ilginç gelebilir."
        ]
      },
      {
        "title": "Raf ve çanta testi",
        "paragraphs": [
          "Hediye edeceğin kişinin taşıdığı bir defterin ölçüsünü referans al. Özel baskı ondan genişse günlük çantaya girmeyebilir. Koleksiyon için alıyorsan serinin diğer ciltleriyle yükseklik ve tasarım uyumunu kontrol et."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yolculukta okuyan biri için ağırlığı karşılaştır.",
          "Not almayı seven biri için kenar boşluklarını incele."
        ]
      }
    ],
    "task": "İki baskı arasındaki farkı yalnızca içerik ve kullanım üzerinden bir cümlede anlat.",
    "table": {
      "head": [
        "Cep boyu",
        "Özel baskı"
      ],
      "rows": [
        [
          "Taşıma",
          "Çantaya uyum",
          "Ebat ve ağırlık"
        ],
        [
          "Okuma",
          "Punto ve boşluk",
          "Dipnot ve görseller"
        ],
        [
          "Saklama",
          "Günlük erişim",
          "Seri uyumu"
        ]
      ]
    }
  },
  "evcil-hayvan-yataginin-temizligi-haftana-nasil-sigar": {
    "intro": "Kılıfı çıkarılabilen iki yatak arasında seçim yapıyorsun. Fermuarların konumu ve dolgunun kaç parçadan oluştuğu her yıkamada harcayacağın süreyi değiştirir.",
    "sections": [
      {
        "title": "Bir yıkamanın adımlarını say",
        "paragraphs": [
          "Satıcıdan kılıfın çıkarılmış hâlini göstermesini iste. Kenar dolguları ayrıysa tekrar yerleştirmenin ne kadar kolay olduğunu gözle. Yıkama etiketini ve evdeki kurutma alanını karşılaştır."
        ]
      },
      {
        "title": "Yedek kılıfı hesaba kat",
        "paragraphs": [
          "Bir kılıfın kuruması ertesi güne uzuyorsa o arada kullanacağın örtüyü düşün. Yedek fiyatı, mevcut süpürgenin başlığının kumaş üzerinde ilerlemesi ve tüylerin dikişlerde birikmesi birlikte değerlendirilebilir."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sık yıkamada kolay sökülen kılıfa ağırlık ver.",
          "Günlük tüy toplamada düz yüzeyi ve dikişleri karşılaştır."
        ]
      }
    ],
    "task": "Her hafta iki kez tekrarlanan beş dakikalık ek işin dört haftada 40 dakika tuttuğunu kendi sürenle yeniden hesapla.",
    "table": {
      "head": [
        "Günlük",
        "Haftalık"
      ],
      "rows": [
        [
          "İş",
          "Yüzeydeki tüyler",
          "Kılıfın ayrılması"
        ],
        [
          "Araç",
          "Uygun başlık",
          "Etikete uygun yıkama"
        ],
        [
          "Bekleme",
          "Başlık değişimi",
          "Kurutma süresi"
        ]
      ]
    }
  },
  "kedi-tirmalama-tahtasina-salonun-neresinde-yer-var": {
    "intro": "Gösterişli bir kedi ağacı için boş bir köşe bulmuş olabilirsin. Kedinin en sık vakit geçirdiği geçişler başka bir yerleşime işaret edebilir.",
    "sections": [
      {
        "title": "Üç günlük gözlem haritası",
        "paragraphs": [
          "Salonun kaba planını çiz. Kedinin tırmaladığı yüzeyleri ve uyandıktan sonra izlediği yolu işaretle. Halı üzerinde yatay hareketle koltuk kenarındaki dik hareketi farklı simgelerle göster."
        ]
      },
      {
        "title": "Taban ve çevresi",
        "paragraphs": [
          "İki adayın tabanını kartondan kes. Koltuk örtüsünü kaldırırken veya süpürgeyi geçirirken tabanı her seferinde taşıman gerekip gerekmediğine bak. Değiştirilebilir yüzeyin hangi yönden çıktığını öğren."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yatay yüzeyler öne çıkıyorsa zemin alanını ölç.",
          "Dik yüzeylerde kesintisiz kullanılabilir yüksekliği kontrol et."
        ]
      }
    ],
    "task": "İki konum için bir haftada kaç kez yer değiştirmen gerekeceğini tahmin et.",
    "table": {
      "head": [
        "Yatay",
        "Dik"
      ],
      "rows": [
        [
          "Gözlem",
          "Halı kenarı",
          "Koltuk yanı"
        ],
        [
          "Ölçüm",
          "Boş zemin",
          "Kesintisiz yükseklik"
        ],
        [
          "Erişim",
          "Geçiş yolu",
          "Yan mobilya"
        ]
      ]
    }
  },
  "otelin-sac-kurutma-makinesi-yeterli-olur-mu": {
    "intro": "Hafta sonu valizine kendi cihazını eklemek için ne kadar yer ayıracaksın? Kararı oteldeki cihazın türünü ve günlük kullandığın başlıkları öğrenerek ver.",
    "sections": [
      {
        "title": "Odayı tarif ederek sor",
        "paragraphs": [
          "Rezervasyon yaptığın oda tipinde kurutma makinesinin duvara sabit mi taşınabilir mi olduğunu sor. Kullandığın özel bir başlık varsa oteldeki modele uyacağını varsayma. Başlık dahil çekilmiş bir fotoğraf iste."
        ]
      },
      {
        "title": "Valizi iki kez kapat",
        "paragraphs": [
          "Kendi makinenin sapını, kablosunu ve başlıklarını birlikte yerleştir. Kalan boşluğa normalde yanına alacağın çantayı sığdır. Sonra cihazı çıkarıp valizin ağırlığını ve kapanışını karşılaştır."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sadece kısa kurutma yapıyorsan otelin sunduğu seçeneği doğrula.",
          "Aynı başlığı her gün kullanıyorsan tüm setin kapladığı alanı hesapla."
        ]
      }
    ],
    "task": "Cihazı yanına aldığında evde bırakacağın iki eşyayı yaz.",
    "table": {
      "head": [
        "Otel cihazı",
        "Kendi cihazın"
      ],
      "rows": [
        [
          "Ön bilgi",
          "Oda donanımı",
          "Başlık listesi"
        ],
        [
          "Hacim",
          "Valizde yer açılır",
          "Kablo ve sap"
        ],
        [
          "Deneyim",
          "Kontroller farklı olabilir",
          "Alıştığın düzen"
        ]
      ]
    }
  },
  "seyahat-icin-tek-tiras-seti-nasil-olusturulur": {
    "intro": "Büyük bir aksesuar setinin içinden çoğu seyahatte yalnızca iki parçayı kullanıyor olabilirsin. En küçük seti bulmak için bir haftalık kullanımını izle.",
    "sections": [
      {
        "title": "Kullandığın parçaları ayır",
        "paragraphs": [
          "Her kullanım sonunda yararlandığın tarağı, kabloyu ve koruyucu kapağı ayrı bir kutuya koy. Bir hafta sonra ana kutuda kalan parçaların hangilerinin uzun bir yolculukta gerçekten gerekeceğini düşün."
        ]
      },
      {
        "title": "Şarj düzenini de taşı",
        "paragraphs": [
          "Seyahat çantasının ölçüsüne standı dahil et. Cihazın doğrudan kabloyla mı yoksa yalnızca yuvasından mı şarj olduğunu kılavuzda doğrula. Küçük bir gövde büyük bir standla birlikte daha çok yer kaplayabilir."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kısa konaklamada en sık kullandığın taraklara odaklan.",
          "Uzun seyahatte şarj parçalarına ve yedeklerin taşınmasına yer ayır."
        ]
      }
    ],
    "task": "Küçük kutuyla evde bir hafta geçir ve ana kutuya kaç kez döndüğünü say.",
    "table": {
      "head": [
        "Kısa konaklama",
        "Uzun gezi"
      ],
      "rows": [
        [
          "Tarak",
          "Günlük ölçü",
          "Alternatif boylar"
        ],
        [
          "Şarj",
          "Mevcut doluluk",
          "Yuva veya kablo"
        ],
        [
          "Kutu",
          "Küçük kılıf",
          "Parça bölmeleri"
        ]
      ]
    }
  },
  "bakim-cantasinda-tek-buyuk-goz-mu-cok-bolme-mi": {
    "intro": "Dışarıdayken aradığın küçük bir eşyaya ulaşmak için bütün çantayı boşaltıyorsan daha büyük hacim çözüm olmayabilir. Günlük eşyalarınla bir erişim denemesi yap.",
    "sections": [
      {
        "title": "Çıkış sırasına göre yerleştir",
        "paragraphs": [
          "Yedek kıyafet, mendil ve küçük kişisel eşyaları masaya koy. Sık kullanacaklarını ön tarafa al. Islak veya kullanılmış eşya için ayırdığın kesenin doluyken ne kadar yer kapladığına bak."
        ]
      },
      {
        "title": "Çantayı iki kişi denesin",
        "paragraphs": [
          "Bir kişi eşyaları yerleştirsin, diğeri tarif almadan üç parçayı bulsun. Ardından çantayı bebek arabasının üretici tarafından belirtilen eşya bölmesine yerleştirip fermuara erişimi kontrol edin. Bölmenin ölçü ve taşıma sınırına bakın."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Çantayı paylaşacaksan görünür ve ayırt edilebilir gözleri dene.",
          "Sık farklı eşya taşıyorsan çıkarılabilir küçük keseleri fiyatlandır."
        ]
      }
    ],
    "task": "Bir dışarı çıkıştan sonra hiç açılmayan bölmeleri ve sürekli taşan cepleri not et.",
    "table": {
      "head": [
        "Tek ana göz",
        "Çok bölme"
      ],
      "rows": [
        [
          "Geniş eşya",
          "Kolay yerleşim",
          "Ölçüye bağlı"
        ],
        [
          "Paylaşım",
          "Renkli keseler",
          "Belirli cepler"
        ],
        [
          "Prova",
          "Alttaki parçayı bul",
          "Fermuarları say"
        ]
      ]
    }
  },
  "ise-giderken-omuz-cantasi-mi-sirt-cantasi-mi": {
    "intro": "Laptop ölçüsü uygun olsa bile şarj cihazı, öğle yemeği ve küçük bir şemsiye eklendiğinde çantanın biçimi değişir. Haftanın en dolu gününü örnek al.",
    "sections": [
      {
        "title": "Fermuar açıklığını ölç",
        "paragraphs": [
          "Bilgisayarını kullandığın kılıfla birlikte ölç. Çantanın dış genişliği yerine ana açıklığı ve iç bölmenin köşelerini karşılaştır. Kılıfı yerleştirirken fermuarın köşelerinde takılma olup olmadığını kontrol et."
        ]
      },
      {
        "title": "Aktarma anını canlandır",
        "paragraphs": [
          "Bir elinde telefon varken ulaşım kartını çıkar. Ardından oturup çantayı dizine al ve bilgisayarı çıkarmadan defterine ulaş. Yağmurlu bir günde ıslak şemsiyeyi nereye koyacağını da planla."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sık kart ve anahtar çıkarıyorsan dış cep düzenini incele.",
          "Uzun yürüyüşlerde dolu çantayla kısa bir rota dene."
        ]
      }
    ],
    "task": "İki çantayı da aynı eşyalarla doldur. Başka bir parçayı çıkarmadan erişebildiğin eşyaları say.",
    "table": {
      "head": [
        "Omuz çantası",
        "Sırt çantası"
      ],
      "rows": [
        [
          "Ulaşım",
          "Kart erişimi",
          "Askıları çıkarma"
        ],
        [
          "Eşya",
          "Yatay açıklık",
          "Dikey bölmeler"
        ],
        [
          "Prova",
          "Otururken erişim",
          "Yürürken denge"
        ]
      ]
    }
  },
  "internetten-pantolon-alirken-kendi-olcu-tablonu-olustur": {
    "intro": "İki markanın aynı beden numarası farklı kesimlere denk gelebilir. Dolabındaki en rahat pantolonu düz bir yüzeye serip üç ölçüyü kaydet.",
    "sections": [
      {
        "title": "Ölçüm adlarını eşleştir",
        "paragraphs": [
          "Bel bandının düz genişliğini, iç bacak boyunu ve paça ağzını ölç. Satıcının tablosunda bitmiş ürün ölçüsü mü vücut ölçüsü mü verildiğine bak. Düz genişlikle çevreyi aynı değer gibi karşılaştırma."
        ]
      },
      {
        "title": "Kumaş ve kullanım farkı",
        "paragraphs": [
          "Oturduğunda rahat ettiğin esnek bir kotla daha tok bir takım pantolonunu ayrı referanslar olarak sakla. İki ürünün bel yüksekliği değişiyorsa bandın oturduğu yer de farklı olabilir. Gerekirse satıcıdan ölçüm noktasının fotoğrafını iste."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Aynı kesimi tekrar alıyorsan eski ürün kodunu kontrol et.",
          "Kesim değişiyorsa otururken karşılaştırdığın referans pantolonu yenile."
        ]
      }
    ],
    "task": "Ölçülerinin yanına hangi pantolondan ve hangi noktadan alındığını yaz.",
    "table": {
      "head": [
        "Kot",
        "Takım pantolonu"
      ],
      "rows": [
        [
          "Referans",
          "Benzer esneklik",
          "Benzer dokuma"
        ],
        [
          "Bel",
          "Bant yüksekliği",
          "Belin oturduğu yer"
        ],
        [
          "Paça",
          "Günlük ayakkabı",
          "Takımla giyilen ayakkabı"
        ]
      ]
    }
  },
  "kullanim-basina-maliyetle-heves-alisverisini-nasil-sinarsin": {
    "intro": "Kahve makinesi her gün, özel bir başvuru kitabı yılda birkaç kez kullanılabilir. İkisini de kendi alternatifleriyle karşılaştırırken tahmin ettiğin sıklığı yarıya indirmeyi dene.",
    "sections": [
      {
        "title": "İlk tahminin ne kadar iyimser?",
        "paragraphs": [
          "Örnek bir makine için 6.000 TL ödediğini varsay. İlk yılda 300 kullanımda cihaz payı fincan başına 20 TL olur. Yalnızca 100 kullanımda 60 TL’ye çıkar. Kahve ve bakım giderini ayrıca ekle."
        ]
      },
      {
        "title": "Alternatif gerçekten var mı?",
        "paragraphs": [
          "Özel bir kaynak kitabı gerektiğinde ödünç alabiliyorsan ulaşım süresini de düşün. Bir kullanımın senin için değerini, aynı ihtiyacı bugün nasıl karşıladığına bakarak belirle. Evde yapılan her kahveyi dışarıda satın alacağını varsayma."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Sık tekrarlanan işte sarf giderini tek kullanıma ekle.",
          "Seyrek ihtiyaçta kiralama veya ödünç alma imkânını araştır."
        ]
      }
    ],
    "task": "İlk yıl için iyimser ve temkinli iki kullanım sayısıyla aynı hesabı yap.",
    "table": {
      "head": [
        "300 kullanım",
        "100 kullanım"
      ],
      "rows": [
        [
          "Örnek bedel",
          "6.000 TL",
          "6.000 TL"
        ],
        [
          "Birim pay",
          "20 TL",
          "60 TL"
        ],
        [
          "Ek gider",
          "Sarf ve bakım",
          "Sarf ve bakım"
        ]
      ]
    }
  },
  "kutudan-ciktigi-gun-kullanmak-icin-ne-kadar-odersin": {
    "intro": "İlan fiyatına bakarak seçtiğin ürün ilk gün ek bir parçaya ihtiyaç duyabilir. Yazıcıyla ilk ödevini, konsolla ilk oyun akşamını tamamlayacak birer sepet kur.",
    "sections": [
      {
        "title": "İlk görevi açıkça tarif et",
        "paragraphs": [
          "Yazıcıda on renkli sayfayı hangi cihazdan göndereceğini yaz. Konsolda iki kişinin oynayacağı oyunu belirle. Her iki işte de kutu içeriği, mevcut eşyaların ve ayrıca gereken parçalar için ayrı sütun aç."
        ]
      },
      {
        "title": "İsteğe bağlı ekleri çıkar",
        "paragraphs": [
          "Örnek olarak bir paket 850 TL daha pahalı olsun. İhtiyacın olan ikinci parça ayrı alındığında 700 TL ise kalan 150 TL için ne aldığını kontrol et. Kullanmayacağın bir deneme üyeliğini bu farka karşılık sayma."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Temel kutu görevi tamamlıyorsa ekleri sonraya bırakabilirsin.",
          "Zorunlu aksesuar varsa teslim tarihini ana ürünle karşılaştır."
        ]
      }
    ],
    "task": "Ödeme öncesi sepetten bir parçayı çıkar. İlk görev hâlâ tamamlanıyor mu?",
    "table": {
      "head": [
        "Yazıcı",
        "Oyun konsolu"
      ],
      "rows": [
        [
          "İlk görev",
          "Renkli ödev",
          "İki kişilik oyun"
        ],
        [
          "Eksik parça",
          "Kâğıt ve sarf",
          "İkinci kumanda"
        ],
        [
          "Kontrol",
          "Bağlantı yöntemi",
          "Oyunun sürümü"
        ]
      ]
    }
  },
  "yedek-parca-bulunabilirligi-nasil-arastirilir": {
    "intro": "Aramada onlarca filtre veya fırça çıkması senin modeline uygun bir parçanın stokta olduğunu göstermeyebilir. Önce tam ürün kodunu bul.",
    "sections": [
      {
        "title": "Uyum tablosunda son harfi ara",
        "paragraphs": [
          "Cihazın model etiketini ve üreticinin belirttiği sarf kodunu yan yana yaz. Satış ilanında benzer seri adı geçiyorsa uyumlu modeller bölümünü aç. Kodun tamamı görünmüyorsa sipariş vermeden satıcıya sor."
        ]
      },
      {
        "title": "Bugün sepete eklenebiliyor mu?",
        "paragraphs": [
          "Arama sonucundaki fiyatı açıp seçili varyantı, paket adedini ve tahmini gönderim tarihini kontrol et. Sadece stok bildirimi açılabilen bir sayfayı hazır seçenek olarak sayma. Aynı parçayı farklı bir satıcıda da ara."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "İki farklı satıcıda doğru kod varsa teslim sürelerini karşılaştır.",
          "Tek satıcı varsa üreticinin doğrudan parça siparişi seçeneğini sor."
        ]
      }
    ],
    "task": "Telefonuna cihaz kodu, sarf kodu ve son kontrol tarihinden oluşan bir not kaydet.",
    "table": {
      "head": [
        "İlan",
        "Sipariş"
      ],
      "rows": [
        [
          "Uyum",
          "Seri adı",
          "Tam model kodu"
        ],
        [
          "Stok",
          "Görünen fiyat",
          "Seçili seçenek"
        ],
        [
          "Teslim",
          "Genel süre",
          "Sepetteki tarih"
        ]
      ]
    }
  },
  "ayni-isimli-iki-baski-arasinda-ne-fark-olabilir": {
    "intro": "Bir kutu oyunu veya kitap yıllar sonra aynı adla yeniden basılabilir. Hediye alırken alıcının elindeki sürümle yeni baskının birlikte kullanılmasını özellikle kontrol et.",
    "sections": [
      {
        "title": "Sürümün kimliğini bul",
        "paragraphs": [
          "Kitapta ISBN, çevirmen ve yayınevi bilgisini karşılaştır. Oyunda yayıncı, dil, baskı yılı ve ürün kodunu yaz. Sadece kapak tasarımının benzemesi içeriklerin aynı olduğunu kanıtlamaz."
        ]
      },
      {
        "title": "Birlikte kullanma sınavı",
        "paragraphs": [
          "Okuma grubunda belirli sayfa numaraları izlenecekse bir örnek bölümün yerini sor. Oyun genişlemesi düşünüyorsan ana kutunun sürümüyle uyumu yayıncının listesinde ara. Satıcının stoktaki gerçek kutuyu göstermesini iste."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Bağımsız kullanımda dil ve içerik farklarına odaklan.",
          "Mevcut seti tamamlıyorsan baskı kodunu önceliklendir."
        ]
      }
    ],
    "task": "İki ürünün adını kapat. Geri kalan bilgilerle doğru baskıyı ayırt edebiliyor musun?",
    "table": {
      "head": [
        "Kitap",
        "Kutu oyunu"
      ],
      "rows": [
        [
          "Kimlik",
          "ISBN",
          "Sürüm kodu"
        ],
        [
          "Metin",
          "Çevirmen",
          "Kart dili"
        ],
        [
          "Uyum",
          "Sayfa düzeni",
          "Genişleme paketi"
        ]
      ]
    }
  },
  "magaza-denemesinde-yanina-alman-gereken-uc-esya": {
    "intro": "Boş bir çantayla veya farklı kalınlıktaki bir çorapla yaptığın kısa prova günlük kullanımı yansıtmayabilir. Denemeye kendi düzeninden birkaç parça taşı.",
    "sections": [
      {
        "title": "Yükü benzet",
        "paragraphs": [
          "Çantanda sürekli taşıdığın dolu matara ve bir defter seç. Mağazadan izin alarak ağırlığı normalde koyacağın bölmelere yerleştir. Ayakkabı için birlikte giyeceğin çorabı götür. Referans olarak mevcut ayakkabının etiketini de fotoğraflayabilirsin."
        ]
      },
      {
        "title": "Aynı hareketleri tekrarla",
        "paragraphs": [
          "İki adayı aynı eşyalarla ve aynı süreyle dene. Çantadan matarayı çıkar, kısa bir yürüyüş yap ve oturup yeniden kalk. Satıcının yaptığı ayarları kendi başına tekrar edip edemediğine bak."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kısa kullanımda sık tekrarlanan erişim hareketlerine bak.",
          "Uzun bir gün için çantayı doldurup omuz askılarını dene."
        ]
      }
    ],
    "task": "Mağazadan çıktıktan sonra ilk hatırladığın kolaylığı ve seni yavaşlatan hareketi yaz.",
    "table": {
      "head": [
        "Çanta",
        "Ayakkabı"
      ],
      "rows": [
        [
          "Yanına al",
          "Matara ve defter",
          "Kendi çorabın"
        ],
        [
          "Prova",
          "Cebe erişim",
          "Normal yürüyüş"
        ],
        [
          "Ayar",
          "Askı boyu",
          "Bağcık düzeni"
        ]
      ]
    }
  },
  "kumas-ve-dolgu-ornegi-tam-urunu-ne-kadar-anlatir": {
    "intro": "Avuç içi kadar bir kumaş kartelası rengi gösterir. Büyük bir koltukta dikişlerin denk geldiği noktayı veya yatağın kenarındaki hissi anlamak için başka bilgiler gerekir.",
    "sections": [
      {
        "title": "Teşhir ürününün kodunu öğren",
        "paragraphs": [
          "Denediğin ürünle sipariş formundaki dolgu, kumaş ve ebat kodlarını eşleştir. Teşhirde farklı bir paket kullanılıyorsa seçtiğin kombinasyonu nerede görebileceğini sor. Farklı bir genişlikte dikişlerin yeri değişebilir."
        ]
      },
      {
        "title": "Normal kullanımını tekrarla",
        "paragraphs": [
          "Koltuğa tek başına ve izinle yanına biri oturduğunda bak. Yatakta kenar ile orta bölümü ayrı dene. Mağazadaki kalın örtü veya ek minderin sunulan pakete dahil olup olmadığını öğren."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kumaş değişiyorsa numuneyi evdeki ışıkta kontrol et.",
          "Dolgu değişiyorsa aynı içerikte bir teşhir örneği iste."
        ]
      }
    ],
    "task": "Sipariş formuna seçtiğin kumaş numarası ve denediğin dolgu kodunu birlikte yazdır.",
    "table": {
      "head": [
        "Numune",
        "Tam ürün"
      ],
      "rows": [
        [
          "Görünen",
          "Doku ve renk",
          "Dikiş ve kesim"
        ],
        [
          "Denenen",
          "Yüzey hissi",
          "Oturma alanı"
        ],
        [
          "Kod",
          "Kumaş numarası",
          "Dolgu ve ölçü"
        ]
      ]
    }
  },
  "ekran-boyutunda-fiyat-farkini-santimetreyle-karsilastir": {
    "intro": "İki ekranın köşegen farkı, masanda veya duvarında ne kadar fazla yer kaplayacağını doğrudan göstermez. Dış ölçüler daha işe yarar bir başlangıç sağlar.",
    "sections": [
      {
        "title": "Çerçeve dahil genişliği al",
        "paragraphs": [
          "İki modelin teknik çiziminden genişlik ve yüksekliği yaz. Dış genişlikler örneğin 110 ve 123 cm ise aynı merkezde büyük model iki yandan 6,5 cm daha fazla yer kaplar. Altındaki ayak aralığını ayrıca ölç."
        ]
      },
      {
        "title": "Fiyat farkını neye veriyorsun?",
        "paragraphs": [
          "Büyük model 3.900 TL daha pahalıysa 13 cm ek genişlik için santimetre başına 300 TL fark çıkar. Bu yalnızca yer ve fiyatı kıyaslar. Panel, bağlantı ve görüntü farklarını ayrı değerlendir."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yer sınırlıysa dış ölçü ve ayak yerleşimini kontrol et.",
          "Genişlik yeterliyse aynı içeriği normal mesafenden izle."
        ]
      }
    ],
    "task": "İki ekranın sınırlarını duvara işaretle ve ek alanın senin için değerini yaz.",
    "table": {
      "head": [
        "Küçük ekran",
        "Büyük ekran"
      ],
      "rows": [
        [
          "Genişlik",
          "110 cm",
          "123 cm"
        ],
        [
          "Merkezden yana",
          "55 cm",
          "61,5 cm"
        ],
        [
          "Örnek fiyat farkı",
          "Başlangıç",
          "3.900 TL fazla"
        ]
      ]
    }
  },
  "kablosuz-aksesuarin-uyumunu-siparisten-once-nasil-sinarsin": {
    "intro": "Kulaklık telefonunda çalışıyor olabilir. Konsolunda arkadaşlarının sesini duymak ve mikrofonla konuşmak için gereken bağlantı farklı olabilir.",
    "sections": [
      {
        "title": "İşlevleri tek tek ayır",
        "paragraphs": [
          "Oyun sesi, sesli sohbet, sessize alma ve ses dengesini ayrı satırlara yaz. Tam konsol sürümünü ve kulaklık modelini üreticinin uyum tablosunda birlikte ara. Ek alıcı gerekiyorsa kutuda bulunduğunu kontrol et."
        ]
      },
      {
        "title": "Bir arkadaşla kısa oturum",
        "paragraphs": [
          "Deneme imkânın varsa oyun açıkken sohbete katıl. Kendi mikrofonunu kapatıp aç, ardından kumandayı ve kulaklığı yeniden bağla. İşlevlerden biri yalnız bilgisayardaki yazılımla değişiyorsa bu ayarın cihazda kalıp kalmadığını sor."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yalnız oyun sesi istiyorsan temel bağlantıyı doğrula.",
          "Takımla oynuyorsan mikrofon ve sohbet sesini birlikte dene."
        ]
      }
    ],
    "task": "Satıcıya cihaz adının yanında çalışmasını beklediğin iki işlevi de gönder.",
    "table": {
      "head": [
        "Oyun sesi",
        "Takım sohbeti"
      ],
      "rows": [
        [
          "Bağlantı",
          "Ses çıkışı",
          "Mikrofon girişi"
        ],
        [
          "Kontrol",
          "Ses düzeyi",
          "Sessize alma"
        ],
        [
          "Deneme",
          "Oyun açılışı",
          "Sohbete katılma"
        ]
      ]
    }
  },
  "katlanir-urunde-saticidan-nasil-olcu-istemeli": {
    "intro": "İlanda genişlik, yükseklik ve derinlik sırası belirsizse üç sayı yanıltıcı olabilir. Ürünün hangi durumda ölçüldüğünü gösteren bir fotoğraf iste.",
    "sections": [
      {
        "title": "Ölçünün başlangıcını gör",
        "paragraphs": [
          "Valizde tekerlekten üst sapa, bebek arabasında katlı gövdenin en dış iki noktasına uzanan ölçüyü sor. Fotoğrafta metrenin sıfır ucu ve bittiği nokta birlikte görünsün. Çıkarılmış parçaları ayrıca not et."
        ]
      },
      {
        "title": "Yanlış ekseni ele",
        "paragraphs": [
          "Ürünün üstten ve yandan görünümünü ayrı çiz. Örneğin bagaj açıklığının dar tarafı 47 cm ise 45 cm gövdenin yanındaki iki adet 2 cm çıkıntı toplamı 49 cm’ye taşır. Başka yönde geçip geçmediğini ayrıca dene."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Her kullanımda katlayacaksan parçalar takılıyken ölçü al.",
          "Mevsimlik depolayacaksan ayrılan parçaların saklanacağı alanı ekle."
        ]
      }
    ],
    "task": "“En geniş noktayı tekerlekler takılıyken gösterebilir misiniz?” sorusunu kendi ürününe uyarla.",
    "table": {
      "head": [
        "Valiz",
        "Bebek arabası"
      ],
      "rows": [
        [
          "Alt nokta",
          "Tekerlek",
          "Katlı şasi"
        ],
        [
          "Geniş nokta",
          "Dolu yan cep",
          "Dış tekerlek"
        ],
        [
          "Ek hacim",
          "Üst sap",
          "Ayrılan parçalar"
        ]
      ]
    }
  },
  "sezonluk-ekipmani-satin-almak-mi-kiralamak-mi": {
    "intro": "Yılda birkaç gün kullanacağın ekipmanın satın alma fiyatını tek günlük kirayla karşılaştırmak kolaydır. Depolama, teslim alma ve bakım zamanı hesabı değiştirebilir.",
    "sections": [
      {
        "title": "Aynı kullanım süresini kur",
        "paragraphs": [
          "Örnek olarak satın alma bedeli 9.000 TL, iki sezonluk ek gider 1.000 TL olsun. Günlük kiralama 500 TL ise 20 günlük kullanımda iki tutar eşitlenir. Teslim ücretini ve kiraya dahil aksesuarları iki seçeneğe göre düzelt."
        ]
      },
      {
        "title": "Günleri gerçek takvime koy",
        "paragraphs": [
          "Son iki sezonda gerçekten çıktığın gezileri say. Hafta sonu iptallerini ve ekipmanı teslim alabileceğin saatleri düşün. Evde saklama alanın yoksa kiralanacak alanı ayrıca ekle. Gelecekteki ikinci el satışını kesin bir gelir olarak yazma."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yılda birkaç deneme yapacaksan kiralama koşullarını incele.",
          "Düzenli kullanıyorsan teslim alma süresinin toplamını hesapla."
        ]
      }
    ],
    "task": "Kötü hava nedeniyle iki planı iptal ettiğinde hesabın nasıl değiştiğini gör.",
    "table": {
      "head": [
        "Satın alma",
        "Kiralama"
      ],
      "rows": [
        [
          "Başlangıç",
          "9.000 TL",
          "Günlük 500 TL"
        ],
        [
          "20 gün",
          "Eklerle 10.000 TL",
          "10.000 TL"
        ],
        [
          "10 gün",
          "Eklerle 10.000 TL",
          "5.000 TL"
        ]
      ]
    }
  },
  "tasinma-teklifi-alirken-esya-listesini-nasil-hazirlarsin": {
    "intro": "Bir evin oda sayısı taşınacak iş miktarını anlatmaya yetmez. İki firmanın aynı işi fiyatlandırabilmesi için kapıdan kapıya tek bir liste oluştur.",
    "sections": [
      {
        "title": "Oda başına üç satır",
        "paragraphs": [
          "Her oda için kutuya girecekleri, sökülecek mobilyaları ve özel taşıma isteyen parçaları ayır. Büyük eşyaların ölçüsünü ekle. Fotoğraflarda aile belgelerini ve adres bilgilerini görünür bırakma."
        ]
      },
      {
        "title": "İki binanın koşullarını yaz",
        "paragraphs": [
          "Çıkış ve varış katlarını, kullanılabilen asansörü ve araçtan kapıya kalan mesafeyi belirt. Teklifte paketleme malzemesi, söküm ve tekrar kurulumun hangi kalemlerde yer aldığını yazılı iste. İki teklif arasında boş kalan satırları işaretle."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kutuları kendin hazırlayacaksan malzeme giderini ekle.",
          "Tam hizmette dolap içlerinin kim tarafından boşaltılacağını sor."
        ]
      }
    ],
    "task": "Tek bir odanın listesini hazırlayıp iki firmadan aynı kapsamı fiyatlandırmasını iste.",
    "table": {
      "head": [
        "Çıkış adresi",
        "Varış adresi"
      ],
      "rows": [
        [
          "Eşya",
          "Söküm",
          "Kurulum"
        ],
        [
          "Bina",
          "Asansör erişimi",
          "Kat mesafesi"
        ],
        [
          "Araç",
          "Yükleme noktası",
          "İndirme noktası"
        ]
      ]
    }
  },
  "boya-tekliflerinde-oda-sayisi-neden-yetmez": {
    "intro": "Aynı büyüklükte iki odadan birinde çok sayıda pencere, diğerinde tamir gerektiren yüzeyler olabilir. Fiyatı değerlendirmek için görünen işi tarif et.",
    "sections": [
      {
        "title": "Brüt yüzeyi hesapla",
        "paragraphs": [
          "Dört metreye üç metrelik dikdörtgen bir odanın çevresi 14 metredir. Duvar yüksekliği 2,7 metre ise açıklıkları çıkarmadan duvar yüzeyi 37,8 metrekaredir. Tavanı ayrıca istiyorsan 12 metrekare daha yaz. Bu örnek kesin malzeme hesabı değildir."
        ]
      },
      {
        "title": "Hazırlığı görünür yap",
        "paragraphs": [
          "Mobilyaları taşıma, zemini örtme, yüzey düzeltme ve son temizlik için ayrı satır aç. Ustadan hangi yüzeye hangi işlemin dahil olduğunu belirtmesini iste. Renk değişimi veya ek hazırlığın teklifi nasıl etkilediğini öğren."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Boş evde hazırlık ve bitiş tarihlerini karşılaştır.",
          "Oturulan evde odaların hangi sırayla teslim edileceğini sor."
        ]
      }
    ],
    "task": "Bir oda için duvar, tavan ve hazırlık işini ayrı ayrı yazıp iki teklifte işaretle.",
    "table": {
      "head": [
        "Duvar",
        "Tavan"
      ],
      "rows": [
        [
          "Örnek ölçü",
          "14 m çevre",
          "4 × 3 m"
        ],
        [
          "Alan",
          "37,8 m² brüt",
          "12 m²"
        ],
        [
          "Ek işlem",
          "Yüzey düzeltme",
          "Örtme"
        ]
      ]
    }
  },
  "tasinma-temizligini-hangi-gune-koymali": {
    "intro": "Dolaplar boşken erişilen yüzeyler ile taşıma bittikten sonra yeniden kirlenebilen alanlar farklıdır. Takvimi hazırlarken bu iki işi ayrı düşün.",
    "sections": [
      {
        "title": "Önce boş kalması gerekenler",
        "paragraphs": [
          "Dolap içleri, beyaz eşya boşlukları ve büyük mobilyaların geleceği duvar diplerini sırala. Boya veya montaj işi devam ediyorsa ekibin hangi odalara girebileceğini belirle. Anahtar teslimi ve bina giriş saatini doğrula."
        ]
      },
      {
        "title": "Son turu küçült",
        "paragraphs": [
          "Taşınma sırasında en çok kullanılan giriş ve koridoru işaretle. Örneğin temizlik ekibi 14.00’te çıkıyor, nakliye 13.30’da başlıyorsa aynı alanda yarım saat çakışma olur. İki ekipten de gecikme durumunda kiminle görüşeceğini öğren."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Tek randevuda erişimi kaybolacak alanlara öncelik ver.",
          "İki randevuda ikinci ziyaretin minimum ücretini sor."
        ]
      }
    ],
    "task": "Taşıma güzergâhını bir renk, boşken temizlenecek alanları başka bir renkle planına ekle.",
    "table": {
      "head": [
        "Taşınmadan önce",
        "Taşınmadan sonra"
      ],
      "rows": [
        [
          "Öncelik",
          "Dolap içleri",
          "Giriş ve koridor"
        ],
        [
          "Engel",
          "Devam eden işler",
          "Açılmamış kutular"
        ],
        [
          "Zaman",
          "Montaj sonrası",
          "Ekip ayrılınca"
        ]
      ]
    }
  },
  "kiraya-cikarken-eski-perdeler-yeni-eve-uyar-mi": {
    "intro": "Pencere genişliği benzer olsa bile rayın konumu ve zemine kadar olan mesafe değişebilir. Yeni perde siparişinden önce elindeki takımları eşleştir.",
    "sections": [
      {
        "title": "Her odaya bir kod ver",
        "paragraphs": [
          "Eski perdelerin bitmiş boyunu ve kullanılırken kapladığı genişliği yaz. Yeni evde bağlantı noktasından hedeflediğin alt çizgiye kadar ölç. Yere yakın biten perdeler için sağ, orta ve solda ayrı değer al."
        ]
      },
      {
        "title": "Tadilat hesabı",
        "paragraphs": [
          "Üç perdenin kısaltılması örneğin parça başına 250 TL, toplam ulaşım 150 TL ise gider 900 TL olur. Yeni ürüne bakarken korniş uyumu ve ek malzemeler dahil fiyat iste. Kumaşta sonradan uzatma payı kalıp kalmadığını terziye sor."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Boy fazlaysa kısaltma teklifini al.",
          "En yetersizse daha dar bir odada aynı perdeyi dene."
        ]
      }
    ],
    "task": "Odaları genişliğe göre sıralayıp önce en zor eşleşmeyi çöz.",
    "table": {
      "head": [
        "Eski ev",
        "Yeni ev"
      ],
      "rows": [
        [
          "Genişlik",
          "Perdenin kapattığı alan",
          "Rayın uzunluğu"
        ],
        [
          "Boy",
          "Bitmiş kumaş",
          "Raydan zemine"
        ],
        [
          "Ekler",
          "Mevcut bağlantı",
          "Gereken parçalar"
        ]
      ]
    }
  },
  "mutfak-planinda-bulasik-makinesini-nereye-koymali": {
    "intro": "Makinenin kapağı açıkken tabakları kaldıracağın dolaba erişebiliyor musun? Dolap siparişinden önce bulaşıkları toplama ve yerleştirme hareketini çiz.",
    "sections": [
      {
        "title": "Kirli tabaktan dolaba",
        "paragraphs": [
          "Masa, evye, makine ve tabak rafını işaretle. Dolu tabağın izleyeceği yolu ve temiz tabağın döneceği güzergâhı iki ayrı renkle göster. Tesisatın izin verdiği konumları uygulayıcıdan öğren."
        ]
      },
      {
        "title": "İki kapağı birlikte aç",
        "paragraphs": [
          "Makinenin açık kapağını üretici çizimindeki ölçülerle plana ekle. Çatal çekmecesini de açık çiz. Birinin kapanması diğerini açmak için şartsa her boşaltmada kaç kez dönmen gerekeceğini düşün. Köşedeki kulpları unutma."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Dar mutfakta açık kapağın yanından geçişi ölç.",
          "Geniş mutfakta en sık kullanılan rafa yürüyüşü kısalt."
        ]
      }
    ],
    "task": "Bir akşam yemeğinin bulaşığını kâğıt plan üzerinde tek tek kaldır.",
    "table": {
      "head": [
        "Doldurma",
        "Boşaltma"
      ],
      "rows": [
        [
          "Başlangıç",
          "Masa",
          "Açık makine"
        ],
        [
          "Hedef",
          "Alt ve üst sepet",
          "Tabak rafı"
        ],
        [
          "Çakışma",
          "Evye önü",
          "Çatal çekmecesi"
        ]
      ]
    }
  },
  "banyo-dolabi-secerken-cekmece-nereye-kadar-acilir": {
    "intro": "Duvara sığan bir lavabo dolabı, çekmece açıldığında kapıya veya karşıdaki eşyaya çarpabilir. Satın almadan önce ön görünüşle birlikte üst görünüşü iste.",
    "sections": [
      {
        "title": "Kapalı ve açık derinliği ayır",
        "paragraphs": [
          "Dolabın en öndeki noktasından karşı duvara mesafeyi ölç. Açık çekmecenin eklediği derinliği düş. Örneğin 85 cm boşluktan 38 cm çekmece çıkardığında hareket için 47 cm kalır. Bu alanı kartonla evde canlandır."
        ]
      },
      {
        "title": "İç düzeni kontrol et",
        "paragraphs": [
          "Lavabo altındaki tesisat için çekmecede ayrılan girintiyi çizime ekle. En uzun şişenin ve sık kullandığın sepetin gerçekten nereye oturduğunu gör. Ölçüleri uygulayıcının yerinde kontrol etmesini iste."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Derinlik darsa daha kısa çekmece hareketini dene.",
          "İç hacim önemliyse girintinin iki yanında kalan genişliği karşılaştır."
        ]
      }
    ],
    "task": "Bir çekmeceyi günlük eşyalarının ölçülerinde kâğıt parçalarıyla doldur.",
    "table": {
      "head": [
        "Dış alan",
        "İç alan"
      ],
      "rows": [
        [
          "Ölçü",
          "Açık derinlik",
          "Kullanılabilir hacim"
        ],
        [
          "Engel",
          "Kapı yayı",
          "Tesisat girintisi"
        ],
        [
          "Prova",
          "Önünde dur",
          "Şişeleri yerleştir"
        ]
      ]
    }
  },
  "kolcaklar-masanin-altina-girer-mi-iki-olcuyle-bak": {
    "intro": "Masanın üst yüzey yüksekliğiyle koltuğun katalog yüksekliğini karşılaştırmak yeterli olmayabilir. Masanın altındaki kayıt veya çekmece geçişi daraltır.",
    "sections": [
      {
        "title": "Önce çalışma ayarını bul",
        "paragraphs": [
          "Koltuğu kullanacağın konuma getir. Zeminden kolçağın en yüksek noktasına kadar ölç. Masanın alt kenarındaki en düşük sabit parçayı belirle. Örneğin kolçak 68 cm, çekmece altı 66 cm ise o ayarda iki santimetre çakışma vardır."
        ]
      },
      {
        "title": "Yandan da bak",
        "paragraphs": [
          "Kolçakların dıştan dışa genişliğini masa ayaklarının arasındaki net açıklıkla karşılaştır. Ayaklar içe doğru daralıyorsa koltuğun gireceği derinlikte ölç. Her akşam kolçağı indirip sabah geri ayarlamak isteyip istemediğini düşün."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Masayı değiştirmiyorsan mevcut en düşük noktayı sınır al.",
          "Koltuğu koruyorsan masa seçerken çekmece yerini kontrol et."
        ]
      }
    ],
    "task": "Çalışma ve gün sonunda toplama konumlarını iki ayrı fotoğrafta karşılaştır.",
    "table": {
      "head": [
        "Koltuk",
        "Masa"
      ],
      "rows": [
        [
          "Yükseklik",
          "Kolçak tepesi",
          "En alçak kayıt"
        ],
        [
          "Genişlik",
          "İki kolçak dışı",
          "Ayakların içi"
        ],
        [
          "Hareket",
          "İçe doğru itme",
          "Çekmecenin açılması"
        ]
      ]
    }
  },
  "evden-calisirken-yeni-dairede-interneti-nasil-degerlendirirsin": {
    "intro": "İlanda internet altyapısı bulunduğunun yazması çalışma masasındaki bağlantıyı anlatmaz. Daireyi gezerken hizmet seçeneğini ve oda düzenini ayrı araştır.",
    "sections": [
      {
        "title": "Daire düzeyinde teyit",
        "paragraphs": [
          "Sağlayıcının adres sorgusunda doğru bina ve daireyi seç. Sunulan paketin yükleme değerini, kurulum randevusunu ve varsa ek donanım ihtiyacını öğren. Mevcut kiracının kullandığı paketin sana da sunulacağını varsayma."
        ]
      },
      {
        "title": "Çalışma gününü yerleştir",
        "paragraphs": [
          "Bağlantı girişinin ve masanın olası yerini plana işaretle. Aradaki duvarları ve kablo rotasını gözden geçir. Aynı anda iki kişinin görüşmeye gireceği odaları ayrı değerlendir. Bağlantı henüz yoksa ilk çalışma günün için alternatif belirle."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Kurulum süresi uzunsa ilk haftanın çalışma planını oluştur.",
          "Uzak odada çalışacaksan bağlantı girişinden masaya mesafeyi ölç."
        ]
      }
    ],
    "task": "Taşınma takvimine başvuru, randevu ve ilk çevrim içi toplantıyı ekle.",
    "table": {
      "head": [
        "Daireye kadar",
        "Odanın içinde"
      ],
      "rows": [
        [
          "İlk soru",
          "Sunulan paket",
          "Giriş noktası"
        ],
        [
          "Süre",
          "Kurulum randevusu",
          "Masa hazırlığı"
        ],
        [
          "Ek ihtiyaç",
          "Geçici bağlantı",
          "Odaya erişim"
        ]
      ]
    }
  },
  "klima-teklifinde-standart-montaj-neleri-kapsiyor": {
    "intro": "Aynı cihaz için iki mağazanın fiyatı yakın olabilir. Tekliflerden birinde gereken ek malzemeler ayrıca ücretlendiriliyorsa teslim sonundaki tutar değişebilir.",
    "sections": [
      {
        "title": "Kapsamı yazılı iste",
        "paragraphs": [
          "Yerinde keşifte cihazın düşünülen konumunu yetkili ekibe göster. Paketteki hat uzunluğu, ek malzeme, ulaşım ve özel erişim ücretlerini ayrı sor. Konuma ilişkin teknik değerlendirmeyi uygulayıcıya bırak."
        ]
      },
      {
        "title": "İki örneği aynı uzunluğa getir",
        "paragraphs": [
          "Örnek A teklifinde üç metre dahil, ek metre 600 TL olsun. Ekibin beş metre gerektiğini bildirdiği durumda fark 1.200 TL olur. Beş metreyi kapsayan B teklifi başlangıçta 900 TL daha pahalıysa diğer koşullar eşitken 300 TL avantaj sağlar."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Keşif yapılmadıysa açık kalan birim fiyatları listele.",
          "Keşif tamamlandıysa kapsamı son teklifle karşılaştır."
        ]
      }
    ],
    "task": "Satıcıya ek ücret çıkabilecek üç kalemi ve bunların nasıl onaylanacağını sor.",
    "table": {
      "head": [
        "Teklif A",
        "Teklif B"
      ],
      "rows": [
        [
          "Dahil uzunluk",
          "3 metre",
          "5 metre"
        ],
        [
          "Ek ödeme",
          "1.200 TL",
          "0 TL"
        ],
        [
          "İlk fiyata göre",
          "1.200 TL fazla",
          "900 TL fazla"
        ]
      ]
    }
  },
  "yeni-evde-mobilya-alisverisine-hangi-parcadan-baslamali": {
    "intro": "Bütün mobilyaları aynı gün seçmek cazip gelebilir. Ancak bir parçanın ölçüsü diğer odaların kullanımını etkiliyorsa sipariş sırasını değiştirmek işe yarar.",
    "sections": [
      {
        "title": "En az seçeneği olan yer",
        "paragraphs": [
          "Sabit bir nişe girecek dolap, yalnızca bir duvara sığan masa ve yeri değişebilen küçük parçaları ayrı işaretle. Kapı açılımlarıyla birlikte her mobilya için kaç gerçek yerleşim seçeneği kaldığını say."
        ]
      },
      {
        "title": "Teslim sırasını da düşün",
        "paragraphs": [
          "Önce gelen koliler sonradan kurulacak dolabın parçalarını yayacak alanı kapatabilir. Satıcılara yaklaşık kutu boyutlarını ve kurulum için gereken boşluğu sor. Tek bir oda boş kalabiliyorsa onu hangi gün hangi ekibin kullanacağını planla."
        ]
      },
      {
        "title": "Hangi durumda neye öncelik vermeli?",
        "paragraphs": [
          "Yerleşim kısıtlıysa ölçüsü en az değişebilen parçayı önce doğrula.",
          "Teslimler yakınsa açılmamış paketlerin geçişini hesaba kat."
        ]
      }
    ],
    "task": "Her ürünün yanına siparişten önce kesinleşmesi gereken diğer ölçüyü yaz.",
    "table": {
      "head": [
        "Sabit konum",
        "Esnek konum"
      ],
      "rows": [
        [
          "Örnek",
          "Nişe giren dolap",
          "Küçük masa"
        ],
        [
          "Öncelik",
          "Net iç ölçü",
          "Geçiş genişliği"
        ],
        [
          "Teslim",
          "Kurulum alanı",
          "Paketlerin bekleme yeri"
        ]
      ]
    }
  }
};
