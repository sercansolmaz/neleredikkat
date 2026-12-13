// Görsel sırası public/urunler.webp içindeki 4 × 3 ızgaraya karşılık gelir.
const products: [string, string, string, string][] = [
  ['akilli-telefon', 'Akıllı telefon', 'Güncelleme süresi, kamera ve depolama', 'Teknoloji'],
  ['camasir-makinesi', 'Çamaşır makinesi', 'Kapasite, sıkma sesi ve yerleşim', 'Ev'],
  ['laptop', 'Laptop', 'İşlemci, ekran ve yükseltme seçenekleri', 'Teknoloji'],
  ['ikinci-el-araba', 'İkinci el araba', 'Ekspertiz, hasar kaydı ve test sürüşü', 'Araç'],
  ['televizyon', 'Televizyon', 'İzleme mesafesi, panel ve parlaklık', 'Teknoloji'],
  ['buzdolabi', 'Buzdolabı', 'Net hacim, kapı yönü ve enerji tüketimi', 'Ev'],
  ['tablet', 'Tablet', 'Kalem uyumu, ekran ve uygulamalar', 'Teknoloji'],
  ['robot-supurge', 'Robot süpürge', 'Eşikler, haritalama ve istasyon', 'Ev'],
  ['elektrikli-supurge', 'Elektrikli süpürge', 'Başlık, kablo erişimi ve filtre gideri', 'Ev'],
  ['mikrodalga-firin', 'Mikrodalga fırın', 'Kap ölçüsü, yerleşim ve çıkış gücü', 'Ev'],
  ['bebek-arabasi', 'Bebek arabası', 'Katlanma, bagaj uyumu ve manevra', 'Bebek'],
  ['kulaklik', 'Kulaklık', 'Konfor, bağlantı ve ses yalıtımı', 'Teknoloji']
];

export const PRODUCTS = products.map(([id, title, hint, group], tile) => ({
  slug: id + '-alirken', title, hint, group, tile
}));
