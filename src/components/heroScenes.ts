const pins = {
  phone: ['akilli-telefon','Telefon','Kaç yıl daha güncelleme alacak?','Depolama alanı videolarına yeter mi?','Ekranı güneşte rahat okunuyor mu?'],
  washer: ['camasir-makinesi','Çamaşır makinesi','Hortumlar için arkada yer kaldı mı?','Kısa programda kaç kilo yıkanıyor?','Sıkma sırasında ne kadar ses çıkarıyor?'],
  laptop: ['laptop','Laptop','Bellek sonradan artırılabiliyor mu?','Şarj aletiyle birlikte kaç kilo?','Ekranında ışık yansıması var mı?'],
  car: ['ikinci-el-araba','İkinci el araba','Bağımsız ekspertiz raporunu gördün mü?','Bagaj ağzı yükün için yeterince geniş mi?','Bakım kayıtları kilometreyle tutarlı mı?'],
  tv: ['televizyon','Televizyon','Koltuktan bakınca ekran ışık yansıtıyor mu?','Ayakları TV ünitesine sığıyor mu?','Bağlantı noktalarına kolayca ulaşabilir misin?'],
  fridge: ['buzdolabi','Buzdolabı','Kapak açıldığında çekmeceler çıkıyor mu?','Rafların yüksekliği ayarlanabiliyor mu?','Net hacim haftalık alışverişine yeter mi?'],
  tablet: ['tablet','Tablet','İstediğin kalem bu modelle uyumlu mu?','Kılıf ve klavye fiyata dahil mi?','Kullandığın uygulamalar bu cihazda çalışıyor mu?'],
  robot: ['robot-supurge','Robot süpürge','Oda eşiklerini aşabiliyor mu?','İstasyon için uygun bir yer var mı?','Koltuklarının altına girebiliyor mu?'],
  vacuum: ['elektrikli-supurge','Süpürge','Kablo en uzak köşeye erişiyor mu?','Yedek filtreyi kolayca bulabilir misin?','Başlık halıda rahat hareket ediyor mu?'],
  oven: ['mikrodalga-firin','Mikrodalga','En büyük tabağın içine sığıyor mu?','Kapak açıldığında tezgâhta yer kalıyor mu?','İç yüzeyi kolay silinebiliyor mu?'],
  stroller: ['bebek-arabasi','Bebek arabası','Katlandığında bagaja sığıyor mu?','Tek elle katlanabiliyor mu?','Asansör kapısından rahat geçiyor mu?'],
  audio: ['kulaklik','Kulaklık','Uzun kullanımda kulağını sıkıyor mu?','Şarjı yolculuk boyunca yeter mi?','İki cihaz arasında kolayca geçiş yapıyor mu?']
} as const;

type Pin = keyof typeof pins;
// Ürün sırası soldaki, ortadaki ve sağdaki etiketle eşleşir.
const groups: [string,string,Pin,Pin,Pin][] = [
  ['Almadan önce,','iyi ki baktım.','phone','laptop','audio'],
  ['Önce ölç,','sonra seç.','washer','fridge','oven'],
  ['Evin senin,','seçim senin.','tablet','tv','robot'],
  ['Yola çıkarken','için rahat etsin.','stroller','car','audio'],
  ['Az efor,','temiz bir ev.','vacuum','washer','robot'],
  ['Film gecesi','evde güzel.','phone','tv','audio'],
  ['Dar mutfakta','yer aç.','tablet','fridge','oven'],
  ['İşin yanında,','yükün hafif.','phone','car','laptop'],
  ['Toza karşı','hangisi iyi?','phone','vacuum','robot'],
  ['Ders başlıyor,','hazır mısın?','tablet','laptop','audio'],
  ['Yeni evde','ilk seçimler.','washer','tv','fridge'],
  ['Bir elin boş','kalsın.','stroller','car','phone'],
  ['Öğle molası','kısa mı?','phone','oven','laptop'],
  ['Halıda da','rahat mısın?','vacuum','tv','robot'],
  ['Notlarını','yanına al.','phone','laptop','tablet'],
  ['Ev işinde','vakit kazan.','washer','oven','robot'],
  ['Uzun yolda','keyfin yerinde.','tablet','car','audio'],
  ['Fişe takınca','kaça gelir?','washer','fridge','vacuum'],
  ['Maç keyfi','hangi ekranda?','phone','tv','tablet'],
  ['Bebek uyurken','sessizlik iyi.','stroller','washer','robot'],
  ['Ekranını','genişlet.','tablet','tv','laptop'],
  ['Rafı da ölç,','kabı da.','phone','fridge','oven'],
  ['Bagajında','yer var mı?','stroller','car','tablet'],
  ['Sen çalış,','o süpürsün.','phone','laptop','robot'],
  ['Evde sinema,','yanında mısır.','audio','tv','oven'],
  ['Kontrol','cebinde.','phone','washer','robot'],
  ['Yol boyunca','şarjın yetsin.','phone','car','audio'],
  ['Az eşya,','bol alan.','vacuum','fridge','oven'],
  ['Oyun için','ne gerekir?','audio','tv','laptop'],
  ['Küçük evde','büyük kolaylık.','stroller','vacuum','robot'],
  ['Bir tarif,','üç yardımcı.','phone','oven','tablet'],
  ['Bütçeni bil,','öyle yenile.','washer','tv','robot'],
  ['Ofisin de','seninle gelsin.','tablet','car','laptop'],
  ['Sesi dinle,','farkı duy.','audio','washer','vacuum'],
  ['Küçük mola,','sıcak bir tabak.','laptop','fridge','oven'],
  ['Evde yayın','başlıyor.','phone','tv','laptop'],
  ['Aile arabası','nasıl seçilir?','stroller','car','vacuum'],
  ['Az ses,','çok odak.','audio','laptop','robot'],
  ['Yemek hazır,','dizi başlasın.','tablet','tv','oven'],
  ['Temizlikte','işi bölüş.','vacuum','washer','phone'],
  ['İlk ev için','neler lazım?','washer','fridge','robot'],
  ['Yolun ritmi','sana kalsın.','phone','car','tablet'],
  ['Mola senin,','işi ona bırak.','audio','tv','robot'],
  ['Tek odada','çok iş var.','washer','laptop','oven'],
  ['Kapıdan','geçer mi?','stroller','fridge','washer'],
  ['Müzik aç,','işler bitsin.','phone','vacuum','audio'],
  ['Yola hazır,','işe hazır.','audio','car','laptop'],
  ['Sofra hazır,','ya sonrası?','vacuum','oven','robot'],
  ['Bebek uyudu,','film başlasın.','stroller','tv','audio'],
  ['Günün sana','kalsın.','tablet','washer','robot']
];

const uses = new Map<Pin,number>();
function nextPin(key:Pin) {
  const [slug,label,...tips] = pins[key];
  const count = uses.get(key) ?? 0;
  uses.set(key,count+1);
  return { slug:slug+'-alirken',label,tip:tips[count%tips.length] };
}
export const scenes = groups.map(([first,last,left,center,right])=>({
  first,last,items:[left,center,right].map(nextPin)
}));
