import written from '@/data/written.json';
import expanded from '@/data/expanded.json';
export const enhanced=new Set(expanded);
import rows from '@/data/shortIndex.json';
import names from '@/data/sectionNames.json';
export const sections:Record<string,string>=names;
export const quick=rows.map(([slug,name,topic,section],id)=>({id,slug,name,topic,section,written:Object.hasOwn(written,slug),expanded:enhanced.has(slug),href:'/rehberler/'+slug+'/'}));
export const quickBySlug=new Map(quick.map(x=>[x.slug,x]));
export const library=[
 ['rehberler','Tüm rehberler','Seçim ölçütleri, örnekler ve karşılaştırma araçları'],
 ['karsilastir','Karşılaştırma merkezi','İki alternatifi ihtiyaç, maliyet ve kullanım açısından yan yana değerlendir.'],
 ['sozluk','Alışveriş sözlüğü','Ürün açıklamalarındaki kısaltmaları ve seçiminde neyi değiştirdiklerini öğren.'],
 ['bunu-biliyor-muydun','Bunu biliyor muydun?','Alışveriş öncesi gözden kaçan ayrıntıları keşfet.'],
 ['hediye-rehberi','Hediye rehberi','Yılın her döneminde kullanılabilecek, ilgi alanına göre hediye fikirleri.'],
 ['hesaplamalar','Tüm hesaplama araçları','Bağımsız araçlar ve yazıların içindeki hesaplar tek yerde.'],
 ['yeni-rehberler','Yeni eklenen rehberler','Kütüphaneye son eklenen seçim rehberleri.'],
 ['guncellenen-rehberler','Güncellenen rehberler','Ayrıntılı rehberleri son içerik güncellemesine göre incele.'],
 ['en-cok-arastirilanlar','En çok araştırılanlar','Arama sonuçlarından seçilen konuların haftalık özeti.'],
 ['rehber-talep-et','Rehber talep et','Bulamadığın konuyu ve kararsız kaldığın noktayı ilet.'],
 ['sik-sorulan-sorular','Sık sorulan sorular','Rehberler, kayıtlı listeler, karşılaştırmalar ve iş ortaklığı hakkında cevaplar.'],
 ['gizlilik','Gizlilik ve kişisel veriler','Formlarda, aramada ve bu cihazda hangi bilgilerin kullanıldığını öğren.']
];
