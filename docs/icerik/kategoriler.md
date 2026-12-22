# Kategori dizini

`src/data/departments.ts` ziyaretçinin gezdiği bölümleri, kategorileri ve Amazon Türkiye arama indekslerini tanımlar. Bir rehber yayımlandığında slug değerini uygun gruba bir kez ekleyin. Sayfanın derlemesi eksik ve tekrar eden rehberleri denetler. Rehberin kalıcı adresi ve kategori sayfası değişmez.

## Amazon Türkiye

Amazon'un [Türkiye listesi](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/locale-reference/turkey) ile eşleşen ürünlerde özel arama indeksi kullanılır. Diğer uygun sorgular All ile çalışır. Tire işaretli gruplar ve izinli arama kataloğunda olmayan rehberler API'ye gönderilmez.

[Creators API erişimi](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/frequently-asked-questions) onaylandıktan sonra EU 3.2 kimlik bilgilerini yalnızca Cloudflare Worker gizli değişkenlerine girin. CREATORS_TR_ID için istemci kimliği, CREATORS_TR_SECRET için istemci sırrı kullanılır. Bunları tarayıcıya, depoya veya herkese açık yapılandırmaya eklemeyin.

[SearchItems](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/api-reference/operations/search-items) araması, rehberin ilk onaylı ifadesiyle ve www.amazon.com.tr için yapılır. Sonuçlarda alt kategori varsa alışveriş alanına eklenir. Aynı Worker örneğinde sonuçlar 15 dakika saklanır. Kimlik bilgileri yoksa, yanıt boşsa veya kota dolarsa mevcut arama bağlantıları görünür. Ziyaretçinin yazdığı arama metni Amazon'a gönderilmez.

`node scripts/test-creators.mjs` ağ isteği yapmadan örnek yanıtı sınar. Canlı kontrol için bağlantı etkinleştirildikten sonra bir ürün rehberinin alışveriş bölümünde Amazon'un döndürdüğü alt kategori ve yönlendirme adresini doğrulayın.
