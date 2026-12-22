import type { Calculation } from '@/components/ArticleMath';

export const articleMath:Record<string,Calculation> = {
  "laptop-mu-tablet-mi": {
    "operation": "sum",
    "label": "Tablet seti",
    "unit": "TL",
    "inputs": [
      [
        "Tablet (TL)",
        16000.0
      ],
      [
        "Klavye (TL)",
        3000.0
      ],
      [
        "Kalem (TL)",
        2000.0
      ],
      [
        "Adaptör (TL)",
        750.0
      ]
    ]
  },
  "robot-supurge-mi-dikey-supurge-mi": {
    "operation": "difference",
    "label": "Robotun devralabileceği azami süre",
    "unit": "dk",
    "inputs": [
      [
        "Toplam temizlik (dk)",
        90.0
      ],
      [
        "Koltuk (dk)",
        25.0
      ],
      [
        "Merdiven (dk)",
        15.0
      ]
    ]
  },
  "indirimli-urun-gercekten-ucuz-mu": {
    "operation": "difference",
    "label": "Paket için ek ödeme",
    "unit": "TL",
    "inputs": [
      [
        "Paket (TL)",
        19400.0
      ],
      [
        "Tek ürün (TL)",
        18650.0
      ]
    ]
  },
  "telefon-hafizasi-ne-kadar-olmali": {
    "operation": "projection",
    "label": "Tahmini kullanım",
    "unit": "GB",
    "inputs": [
      [
        "Mevcut alan kullanımı (GB)",
        72.0
      ],
      [
        "Aylık artış (GB)",
        1.5
      ],
      [
        "Ay sayısı",
        36.0
      ]
    ]
  },
  "camasir-kurutma-makinesi-kapasitesi": {
    "operation": "difference",
    "label": "Kurutucuya kalan",
    "unit": "kg",
    "inputs": [
      [
        "Toplam kuru yük (kg)",
        7.0
      ],
      [
        "Asılacak bölüm (kg)",
        2.0
      ]
    ]
  },
  "ikinci-el-telefon-pil-masrafi": {
    "operation": "sum",
    "label": "Servis dahil ilk telefon",
    "unit": "TL",
    "inputs": [
      [
        "İlan (TL)",
        12500.0
      ],
      [
        "Servis (TL)",
        1800.0
      ]
    ]
  },
  "calisma-masasi-derinligi": {
    "operation": "difference",
    "label": "Kalan derinlik",
    "unit": "cm",
    "inputs": [
      [
        "Masa (cm)",
        60.0
      ],
      [
        "Arka pay (cm)",
        6.0
      ],
      [
        "Ayak (cm)",
        22.0
      ],
      [
        "Klavye (cm)",
        15.0
      ]
    ]
  },
  "yazici-sayfa-maliyeti": {
    "operation": "pages",
    "label": "Cihaz ve yedek sarf toplamı",
    "unit": "TL",
    "inputs": [
      [
        "Cihaz (TL)",
        3000.0
      ],
      [
        "Toplam sayfa",
        1200.0
      ],
      [
        "Başlangıç sayfası",
        200.0
      ],
      [
        "Yedek başına sayfa",
        500.0
      ],
      [
        "Yedek fiyatı (TL)",
        750.0
      ]
    ]
  },
  "bebek-arabasi-bagaja-sigar-mi": {
    "operation": "difference",
    "label": "Açıklıkta kalan pay",
    "unit": "cm",
    "inputs": [
      [
        "Net açıklık (cm)",
        85.0
      ],
      [
        "Katlı genişlik (cm)",
        76.0
      ]
    ]
  },
  "airfryer-mi-firin-mi": {
    "operation": "product",
    "label": "Yalnız pişirme süresi",
    "unit": "dk",
    "inputs": [
      [
        "Tur sayısı",
        2.0
      ],
      [
        "Tur başına dakika",
        18.0
      ]
    ]
  },
  "ikinci-el-konsol-paketi": {
    "operation": "difference",
    "label": "Paketin ek maliyeti",
    "unit": "TL",
    "inputs": [
      [
        "Paket farkı (TL)",
        2000.0
      ],
      [
        "Kumanda (TL)",
        1200.0
      ],
      [
        "Oyunlar (TL)",
        600.0
      ]
    ]
  },
  "e-kitap-okuyucu-kac-kitapta-kendini-amorti-eder": {
    "operation": "books",
    "label": "Maliyeti karşılayan kitap sayısı",
    "unit": "kitap",
    "inputs": [
      [
        "Cihaz ve kılıf (TL)",
        4800.0
      ],
      [
        "Kitap başına tasarruf (TL)",
        80.0
      ]
    ]
  },
  "fotograf-arsivi-icin-ne-buyuklukte-harici-disk-gerekir": {
    "operation": "projection",
    "label": "Tahmini arşiv",
    "unit": "GB",
    "inputs": [
      [
        "Mevcut arşiv (GB)",
        310.0
      ],
      [
        "Aylık eklenen (GB)",
        36.0
      ],
      [
        "Ay sayısı",
        12.0
      ]
    ]
  },
  "gunluk-cantada-buyuk-powerbank-tasimaya-deger-mi": {
    "operation": "difference",
    "label": "Ek taşınacak ağırlık",
    "unit": "g",
    "inputs": [
      [
        "Büyük model (g)",
        340.0
      ],
      [
        "Küçük model (g)",
        180.0
      ]
    ]
  },
  "yuvarlak-mi-dikdortgen-masa-mi-sandalyelerle-olc": {
    "operation": "product",
    "label": "Yan yana gerekli genişlik",
    "unit": "cm",
    "inputs": [
      [
        "Sandalye sayısı",
        3.0
      ],
      [
        "Bir sandalye (cm)",
        48.0
      ]
    ]
  },
  "surgulu-gardirop-mu-menteseli-kapak-mi": {
    "operation": "difference",
    "label": "Kapak önünde kalan",
    "unit": "cm",
    "inputs": [
      [
        "Dolap ve yatak arası (cm)",
        72.0
      ],
      [
        "Açılma mesafesi (cm)",
        52.0
      ]
    ]
  },
  "kahve-kosesi-icin-tezgahta-ne-kadar-alan-ayirmali": {
    "operation": "sum",
    "label": "Toplam hareket alanı",
    "unit": "cm",
    "inputs": [
      [
        "Gövde derinliği (cm)",
        38.0
      ],
      [
        "Tepsi hareketi (cm)",
        20.0
      ]
    ]
  },
  "yedek-filtre-fiyati-uc-yilda-ne-kadar-fark-yaratir": {
    "operation": "packs",
    "label": "Paketler için toplam ödeme",
    "unit": "TL",
    "inputs": [
      [
        "Gereken parça",
        3.0
      ],
      [
        "Paketteki adet",
        2.0
      ],
      [
        "Paket bedeli (TL)",
        900.0
      ]
    ]
  },
  "erken-ucus-icin-havaalani-oteli-mantikli-mi": {
    "operation": "sum",
    "label": "Oda ve ulaşım",
    "unit": "TL",
    "inputs": [
      [
        "Oda (TL)",
        1600.0
      ],
      [
        "Ulaşım (TL)",
        900.0
      ]
    ]
  },
  "kalabalik-tatilde-villa-mi-ayri-odalar-mi": {
    "operation": "rate",
    "label": "Kişi başına bir gece",
    "unit": "TL",
    "inputs": [
      [
        "Tüm konaklama (TL)",
        30000.0
      ],
      [
        "Toplam kişi-gece",
        20.0
      ]
    ]
  },
  "tur-programinda-gercekten-kac-saat-serbestsin": {
    "operation": "product",
    "label": "Toplam mola",
    "unit": "dk",
    "inputs": [
      [
        "Eşit mola sayısı",
        3.0
      ],
      [
        "Bir mola (dk)",
        45.0
      ]
    ]
  },
  "yurt-disi-interneti-icin-kac-gb-gerekir": {
    "operation": "distance",
    "label": "Tahmini tüketim",
    "unit": "MB",
    "inputs": [
      [
        "Sakin gün sayısı",
        4.0
      ],
      [
        "Sakin günde MB",
        350.0
      ],
      [
        "Yoğun gün sayısı",
        2.0
      ],
      [
        "Yoğun günde MB",
        1200.0
      ]
    ]
  },
  "bagaj-dahil-bilet-mi-sonradan-ekleme-mi": {
    "operation": "difference",
    "label": "Tek yönde eklemenin avantajı",
    "unit": "TL",
    "inputs": [
      [
        "İki yön paket farkı (TL)",
        900.0
      ],
      [
        "Dönüş eklentisi (TL)",
        620.0
      ]
    ]
  },
  "otelde-kahvalti-paketi-hangi-gunlerde-ise-yarar": {
    "operation": "split",
    "label": "Bir kahvaltının kişi başı bedeli",
    "unit": "TL",
    "inputs": [
      [
        "Toplam fark (TL)",
        1800.0
      ],
      [
        "Kişi sayısı",
        2.0
      ],
      [
        "Katılacağınız sabah",
        3.0
      ]
    ]
  },
  "tripod-secerken-govdeye-hangi-parcalari-eklemelisin": {
    "operation": "sum",
    "label": "Çekim setinin ağırlığı",
    "unit": "g",
    "inputs": [
      [
        "Gövde (g)",
        550.0
      ],
      [
        "Lens (g)",
        720.0
      ],
      [
        "Pil (g)",
        80.0
      ],
      [
        "Mikrofon (g)",
        110.0
      ],
      [
        "Plaka (g)",
        40.0
      ]
    ]
  },
  "kisa-urun-videolarinda-telefonu-ne-zaman-degistirmeli": {
    "operation": "product",
    "label": "Haftalık ek iş",
    "unit": "dk",
    "inputs": [
      [
        "Çekim sayısı",
        6.0
      ],
      [
        "Ek süre (dk)",
        10.0
      ]
    ]
  },
  "ikinci-el-piyanoda-stand-ve-pedal-fiyata-dahil-mi": {
    "operation": "sum",
    "label": "Çalmaya hazır tutar",
    "unit": "TL",
    "inputs": [
      [
        "Cihaz (TL)",
        11000.0
      ],
      [
        "Stand (TL)",
        1200.0
      ],
      [
        "Pedal (TL)",
        600.0
      ],
      [
        "Teslimat (TL)",
        700.0
      ]
    ]
  },
  "evcil-hayvan-yataginin-temizligi-haftana-nasil-sigar": {
    "operation": "product",
    "label": "Toplam ek süre",
    "unit": "dk",
    "inputs": [
      [
        "Haftada tekrar",
        2.0
      ],
      [
        "Her tekrarda dakika",
        5.0
      ],
      [
        "Hafta sayısı",
        4.0
      ]
    ]
  },
  "kullanim-basina-maliyetle-heves-alisverisini-nasil-sinarsin": {
    "operation": "rate",
    "label": "Kullanım başına cihaz payı",
    "unit": "TL",
    "inputs": [
      [
        "Bedel (TL)",
        6000.0
      ],
      [
        "Kullanım sayısı",
        300.0
      ]
    ]
  },
  "kutudan-ciktigi-gun-kullanmak-icin-ne-kadar-odersin": {
    "operation": "difference",
    "label": "Paketin ilave farkı",
    "unit": "TL",
    "inputs": [
      [
        "Paket farkı (TL)",
        850.0
      ],
      [
        "Ayrı parça (TL)",
        700.0
      ]
    ]
  },
  "ekran-boyutunda-fiyat-farkini-santimetreyle-karsilastir": {
    "operation": "rate",
    "label": "Ek genişlik başına fark",
    "unit": "TL/cm",
    "inputs": [
      [
        "Fiyat farkı (TL)",
        3900.0
      ],
      [
        "Genişlik farkı (cm)",
        13.0
      ]
    ]
  },
  "katlanir-urunde-saticidan-nasil-olcu-istemeli": {
    "operation": "sum",
    "label": "Toplam genişlik",
    "unit": "cm",
    "inputs": [
      [
        "Gövde (cm)",
        45.0
      ],
      [
        "Sol çıkıntı (cm)",
        2.0
      ],
      [
        "Sağ çıkıntı (cm)",
        2.0
      ]
    ]
  },
  "sezonluk-ekipmani-satin-almak-mi-kiralamak-mi": {
    "operation": "rate",
    "label": "Eşit maliyet noktası",
    "unit": "gün",
    "inputs": [
      [
        "Satın alma ve ekler (TL)",
        10000.0
      ],
      [
        "Günlük kira (TL)",
        500.0
      ]
    ]
  },
  "boya-tekliflerinde-oda-sayisi-neden-yetmez": {
    "operation": "area",
    "label": "Brüt duvar yüzeyi",
    "unit": "m²",
    "inputs": [
      [
        "En (m)",
        3.0
      ],
      [
        "Boy (m)",
        4.0
      ],
      [
        "Yükseklik (m)",
        2.7
      ]
    ]
  },
  "kiraya-cikarken-eski-perdeler-yeni-eve-uyar-mi": {
    "operation": "projection",
    "label": "Toplam tadilat",
    "unit": "TL",
    "inputs": [
      [
        "Ulaşım (TL)",
        150.0
      ],
      [
        "Parça başına (TL)",
        250.0
      ],
      [
        "Perde sayısı",
        3.0
      ]
    ]
  },
  "banyo-dolabi-secerken-cekmece-nereye-kadar-acilir": {
    "operation": "difference",
    "label": "Açıkken kalan",
    "unit": "cm",
    "inputs": [
      [
        "Boşluk (cm)",
        85.0
      ],
      [
        "Çekmece hareketi (cm)",
        38.0
      ]
    ]
  },
  "kolcaklar-masanin-altina-girer-mi-iki-olcuyle-bak": {
    "operation": "difference",
    "label": "Geçiş payı",
    "unit": "cm",
    "inputs": [
      [
        "Masa altı (cm)",
        66.0
      ],
      [
        "Kolçak yüksekliği (cm)",
        68.0
      ]
    ]
  },
  "klima-teklifinde-standart-montaj-neleri-kapsiyor": {
    "operation": "excess",
    "label": "Ek hat bedeli",
    "unit": "TL",
    "inputs": [
      [
        "Gereken uzunluk (m)",
        5.0
      ],
      [
        "Dahil olan uzunluk (m)",
        3.0
      ],
      [
        "Ek metre bedeli (TL)",
        600.0
      ]
    ]
  }
};
