import Link from 'next/link';

export default function BuyingQuestions({slug}:{slug:string}){
  const style='nd-panel space-y-4 leading-7 [&_h2]:font-bold [&_h2]:text-xl [&_h3]:font-semibold [&_a]:underline';
  if(slug==='televizyon-alirken')return <section className={style}>
    <h2>OLED, QLED ve Mini LED arasında nasıl seçim yapılır?</h2>
    <p>QLED, LCD televizyonda renk üretimine yardımcı olan kuantum noktalarını anlatır. Mini LED arka aydınlatmayı tarif eder. Aynı televizyon iki özelliği de taşıyabilir. OLED’de her piksel kendi ışığını üretir.</p>
    <div className="grid md:grid-cols-3 gap-3">{[
      ['Gece film izliyorum','OLED’de karanlık alanlardaki pikseller kapanabilir. Aynı sahneyi bir Mini LED ekranda aç. Beyaz altyazının çevresinde ışık halesi görüp görmediğine bak.'],
      ['Salonum aydınlık','Parlak bir Mini LED modeliyle OLED’i gündüz görüntüsünde karşılaştır. Pencere yansımasına ve tüm ekran aydınlandığında yüzlerde kalan ayrıntıya bak.'],
      ['Spor ve oyun öncelikli','Topu takip ederken hareketi, yan koltuktan renkleri dene. Konsol kullanıyorsan istediğin çözünürlükte 120 Hz ve VRR desteğinin hangi girişlerde çalıştığını doğrula.']
    ].map(([t,p])=><div key={t} className="nd-note"><h3>{t}</h3><p>{p}</p></div>)}</div>
    <p>Mağazada iki ekranı da aynı görüntü moduna al. Aynı boyutta, aynı yayınla dene. Farklı boyutlarda aynı serinin paneli bile değişebilir.</p>
    <Link href="/araclar/tv-ekran-boyutu-hesaplama/">Mesafene göre ekran boyutunu hesapla</Link> · <a href="https://www.rtings.com/tv/learn/mini-led-vs-oled">RTINGS ekran testleri</a>
  </section>;
  if(slug==='motosiklet-topcase-alirken')return <section className={style}>
    <h2>Topcase nedir? Hangi motosiklet çantası bana uyar?</h2>
    <p>Topcase veya top case, motosikletin arkasındaki taşıyıcıya sabitlenen üst bagaj kutusudur. Hacmi litreyle, izin verilen yükü kilogramla belirtilir. Kutunun, bağlantı tablasının ve taşıyıcının model kodlarını ayrı ayrı kontrol et.</p>
    <h3>Bir kask ve günlük çanta</h3>
    <p>Kendi kaskını, interkom takılıyken kutuya yerleştir. Kapak baskı yapmadan kapanmalı. Çantayı da koyunca kilit mekanizması serbest kalıyor mu? Dış ölçü, kapağın içindeki çıkıntıları göstermez.</p>
    <h3>İki kişiyle hafta sonu yolculuğu</h3>
    <p>Yolcu alanı ve arka kutunun açılması için gereken mesafeyi birlikte kontrol et. Yan çantalarla genişliği, iç çantayla otele götüreceğin yükü karşılaştır. Sırt dayama aparatı takılacaksa uyum listesini ayrıca iste.</p>
    <h3>Taşıyıcı ve aksesuar bütçesi</h3>
    <p>Satıcıdan motosikletinin model yılına göre taşıyıcı, tabla, bağlantı kiti, kilit ve montaj dahil fiyat al. Üreticilerin yük sınırlarına ve hangi parçaların ağırlığını dahil ettiklerine uy. Belgeler uyuşmuyorsa yetkili servisten teyit al.</p>
    <div className="flex flex-wrap gap-4"><Link href="/rehberler/motosiklet-yan-cantasi/">Yan çanta seçimi</Link><Link href="/otomobil-motosiklet/motosiklet-kaski-alirken/">Kask rehberi</Link><Link href="/otomobil-motosiklet/motosiklet-interkomu-alirken/">İnterkom uyumu</Link><a href="https://www.givi.it/my-motorcycle/product/yamaha/n-max-125-25--26/topcase/e455-simply-iv-tech">GIVI uyumluluk örneği</a></div>
  </section>;
  if(slug==='kulaklik-alirken')return <section className={style}>
    <h2>Kulaklıkta empedans kaç ohm olmalı?</h2>
    <p>Her cihaz için tek bir ideal değer yok. Kablolu kulaklığı telefonla kullanacaksan önce 32 ohm gibi düşük empedanslı bir modeli kendi adaptörünle dene. Ses seviyesini hassasiyet ve kaynağın çıkış gücü de belirler. Aynı ohm değerindeki iki kulaklık farklı ses verebilir.</p>
    <p>Örneğin 80 ohm bir kulaklık için ses kartının bu yüke verdiği gücü kontrol et. Hassasiyet değerlerini karşılaştırırken dB/mW ile dB/V birimlerini karıştırma. Bluetooth modunda sürücüyü kulaklığın kendi devresi besler.</p>
    <a href="https://content-files.shure.com/Pubs/srh240a/srh240a-specsheet-letter-en.pdf">Shure teknik özellik tablosu örneği</a>
  </section>;
  return null;
}
