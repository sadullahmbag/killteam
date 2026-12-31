// Ortak veriler: silah kuralları, terimler, anlar, temel kurallar, evrensel ekipman.
// Biçim: metinlerde boş satır yeni paragraf, "- " ile başlayan satır madde, **kalın** vurgu demektir.
window.KT = { takimlar: [] };

/* ---------- SİLAH KURALLARI ----------
   her kural: [desen, Türkçe adı, tek cümle özet, tam açıklama, ipucu]
   özet ve açıklamada $x sayının yerine geçer */
KT.silahKurallari = [
  { ad: 'Accurate', d: /^Accurate (\d)/, tr: 'Garanti isabet', k: '$x zarı atmadan isabet say.',
    t: 'Saldırı zarlarından en fazla $x tanesini hiç atmadan normal isabet olarak kenara koyarsın, kalanını atarsın. Birden fazla kaynaktan Accurate geldiyse toplamı en fazla Accurate 2 sayılır.' },
  { ad: 'Balanced', d: /^Balanced/, tr: 'Dengeli', k: '1 saldırı zarını yeniden atabilirsin.',
    t: 'Zarlarını attıktan sonra istediğin 1 saldırı zarını yeniden atabilirsin. Yeni sonuç geçerlidir, eskisine dönemezsin.' },
  { ad: 'Blast', d: /^Blast (\d+)/, tr: 'Patlama', k: 'Hedefin $x" çevresindeki herkes de vurulur.',
    t: 'Önce ana hedefe ateş et. Sonra ana hedefi gören ve ona $x" içinde olan **herkese** ayrı ayrı ateş et; gizli (Conceal) olmaları fark etmez. Kendi modellerin de dâhildir!\n\nAna hedef siperde veya perdelenmişse diğerleri de öyle sayılır; değilse onlar da değildir.',
    ip: 'Dip dibe duran düşmanlara karşı kullan. Kendi modellerin yakındaysa vazgeç.' },
  { ad: 'Brutal', d: /^Brutal/, tr: 'Acımasız', k: 'Rakip bunu sadece kritik zarla bloklayabilir.',
    t: 'Rakip senin zarlarını yalnızca kritik başarılarıyla bloklayabilir. Normal başarıları blok yapmaya yaramaz.' },
  { ad: 'Ceaseless', d: /^Ceaseless/, tr: 'Durmaksızın', k: 'Seçtiğin bir sayıyı gösteren bütün zarları yeniden at.',
    t: 'Tek bir sayı seç ve o sayıyı gösteren bütün saldırı zarlarını yeniden at. Örneğin iki tane 2 geldiyse ikisini de yeniden atabilirsin.' },
  { ad: 'Devastating', d: /^(?:(\d+)" )?Devastating (\d)/, tr: 'Yıkıcı', k: 'Her kritik, bloklansa bile anında $x hasar verir.',
    t: 'Elinde tuttuğun her kritik isabet hedefe **hemen** $x hasar verir. Rakip o zarı sonradan bloklasa bile bu hasar geri alınmaz. Zar da harcanmaz: bloklanmazsa ayrıca kritik hasarını da verir.\n\nBaşında mesafe yazıyorsa (örneğin 1" Devastating 1) aynı hasarı, hedefi gören ve ona o mesafede olan diğer herkes de alır.' },
  { ad: 'Heavy', d: /^Heavy \(([^)]+) only\)/i, tr: 'Ağır', k: 'Bu silahla ateş edeceksen tek izinli hareket: $x.',
    t: 'Bu silahı kullandığın aktivasyonda yapabileceğin tek hareket **$x** aksiyonudur. Başka türlü hareket ettiysen bu silahı kullanamazsın; kullandıysan da başka türlü hareket edemezsin.' },
  { ad: 'Heavy', d: /^Heavy$/, tr: 'Ağır', k: 'Hareket edip bu silahla ateş edemezsin.',
    t: 'Modelin hareket ettiği aktivasyonda bu silah kullanılamaz. Silahı kullandıysan da o aktivasyonda hareket edemezsin.' },
  { ad: 'Hot', d: /^Hot/, tr: 'Aşırı ısınır', k: 'Atıştan sonra zar at: düşük gelirse kendine hasar verir.',
    t: 'Silahı kullandıktan sonra 1 zar at. Sonuç silahın isabet sayısından küçükse kendi modelin, **zarın iki katı** kadar hasar alır. İsabet 3+ ise: 1 gelirse 2, 2 gelirse 4 hasar. 3 ve üstünde bir şey olmaz.\n\nAynı aksiyonda birkaç hedefe ateş etsen de sadece 1 zar atılır.' },
  { ad: 'Lethal', d: /^Lethal (\d)\+/, tr: 'Ölümcül', k: '$x ve üstü gelen isabetler kritik sayılır.',
    t: 'Normalde yalnızca 6 kritiktir. Bu silahla $x ve üstü gelen her isabet kritik olur.' },
  { ad: 'Limited', d: /^Limited (\d)/, tr: 'Sınırlı', k: 'Bütün savaşta sadece $x kez kullanılır.',
    t: 'Model bu silahı savaş boyunca $x kez kullanır, sonra silah biter. Tek aksiyonda birkaç hedefe ateş etmek bir kullanım sayılır.' },
  { ad: 'Piercing Crits', d: /^Piercing Crits (\d)/, tr: 'Kritikte zırh delici', k: 'Kritik attıysan rakip $x zar eksik savunur.',
    t: 'En az bir kritik isabetin varsa rakip $x tane daha az savunma zarı atar (normalde 3 zar atar). Kritiğin yoksa bir etkisi olmaz.' },
  { ad: 'Piercing', d: /^Piercing (\d)/, tr: 'Zırh delici', k: 'Rakip $x zar eksik savunur.',
    t: 'Rakip savunurken $x tane daha az zar kullanır. Normalde 3 savunma zarı vardır; Piercing 1 ile 2, Piercing 2 ile 1 zar kalır.' },
  { ad: 'Punishing', d: /^Punishing/, tr: 'Cezalandırıcı', k: 'Kritiğin varsa 1 ıskan normal isabet olur.',
    t: 'En az bir kritik attıysan, ıskaladığın zarlardan birini çöpe atmak yerine normal isabet sayabilirsin.' },
  { ad: 'Range', d: /^Range (\d+)/, tr: 'Menzil', k: 'Hedef en fazla $x" uzakta olabilir.',
    t: 'Bu silahla yalnızca $x" içindeki hedeflere ateş edebilirsin. Range yazmayan ateşli silahların menzil sınırı yoktur, gördüğünü vurur.' },
  { ad: 'Relentless', d: /^Relentless/, tr: 'Amansız', k: 'İstediğin kadar saldırı zarını yeniden at.',
    t: 'Saldırı zarlarından istediğin kadarını, istersen hepsini, birer kez yeniden atabilirsin. En iyi yeniden atma kuralıdır.' },
  { ad: 'Rending', d: /^Rending/, tr: 'Parçalayıcı', k: 'Kritiğin varsa 1 normal isabetin de kritik olur.',
    t: 'En az bir kritik attıysan, normal isabetlerinden birini de kritik sayabilirsin.' },
  { ad: 'Saturate', d: /^Saturate/, tr: 'Siper dinlemez', k: 'Rakip siper hakkını kullanamaz.',
    t: 'Hedef siperde olsa bile zar atmadan bedava başarı alamaz, bütün savunma zarlarını atmak zorundadır. Bu kural gizli ve siperdeki bir modeli hedef almanı sağlamaz, sadece savunmasını zayıflatır.' },
  { ad: 'Seek Light', d: /^Seek Light/, tr: 'Hafif siperi yok say', k: 'Hafif arazi arkasına gizleneni de vurabilirsin.',
    t: 'Hedef seçerken Light (hafif) arazi siper sayılmaz. Yani hafif arazinin arkasında Conceal ile saklanan bir modeli, görüyorsan hedef alabilirsin. Savunurken siper hakkı yine durur.' },
  { ad: 'Seek', d: /^Seek$/, tr: 'Siperi yok say', k: 'Siperde gizleneni de vurabilirsin.',
    t: 'Hedef seçerken hiçbir arazi siper sayılmaz. Conceal ile saklanan bir modeli, görüyorsan hedef alabilirsin. Savunurken siper hakkı yine durur.' },
  { ad: 'Severe', d: /^Severe/, tr: 'Şiddetli', k: 'Hiç kritiğin yoksa 1 normal isabetin kritik olur.',
    t: 'Hiç kritik atamadıysan normal isabetlerinden birini kritik yapabilirsin. Böyle kazandığın kritik, Devastating ve Piercing Crits kurallarını çalıştırır; Punishing ve Rending kurallarını çalıştırmaz.' },
  { ad: 'Shock', d: /^Shock/, tr: 'Şok', k: 'İlk kritik vuruşun rakibin 1 zarını da çöpe atar.',
    t: 'Dövüşte kritikle **ilk vurduğunda** rakibin bekleyen normal başarılarından biri de çöpe gider. Normal başarısı yoksa kritiklerinden biri gider.' },
  { ad: 'Silent', d: /^Silent/, tr: 'Sessiz', k: 'Gizliyken (Conceal) de ateş edebilirsin.',
    t: 'Conceal emrindeki model normalde ateş edemez. Bu silahla edebilir; yani ateş ettikten sonra da gizli kalırsın.' },
  { ad: 'Stun', d: /^Stun/, tr: 'Sersemletici', k: 'Kritiğin varsa hedef 1 aksiyon puanı kaybeder.',
    t: 'En az bir kritik attıysan hedefin APL değeri, onun bir sonraki aktivasyonunun sonuna kadar 1 azalır.' },
  { ad: 'Torrent', d: /^Torrent 0/, tr: 'Alev, tek hedef', k: 'Alev silahı sayılır ama ikinci hedef seçemez.',
    t: 'Torrent 0" demek, başka hedef seçemezsin demektir. Silah yine de Torrent silahı sayılır; Torrent silahlarına ek avantaj veren arazi kurallarından yararlanır.' },
  { ad: 'Torrent', d: /^Torrent (\d+)/, tr: 'Yayılan ateş', k: 'Hedefin $x" yakınındaki diğer hedeflere de ateş et.',
    t: 'Önce normal kurallarla ana hedefini seç. Sonra ona $x" içinde olan ve **normalde de vurabileceğin** başka hedefler seç; istediğin kadar. Yanında senin modelin olan düşmanı seçemezsin. Her birine ayrı ayrı zar at.\n\nBlast\'tan farkı: Hedefleri sen seçersin, kendi modellerine zarar vermez.' },
  { ad: 'PSYCHIC', d: /^PSYCHIC/, tr: 'Psişik', k: 'Psişik saldırı. Tek başına etkisi yok, bir etikettir.',
    t: 'Bu bir etikettir. Bazı takımların psişik saldırılara karşı özel kuralları olabilir. Plague Marines takımında aynı psişik ateşli silah bir aktivasyonda en fazla bir kez seçilir.' },
  // Takımlara özel silah kuralları
  { ad: 'Shield', d: /^Shield\*/, tr: 'Kalkan', k: 'Her blok 1 yerine 2 zar durdurur.', oz: 1,
    t: 'Bu silahla dövüşürken veya karşılık verirken yaptığın her blok, rakibin bekleyen iki başarısını birden durdurabilir.' },
  { ad: 'Phase Sweep', d: /^Phase Sweep/, tr: 'Savurma', k: 'Dibindeki her düşmanla sırayla bedava dövüş.', oz: 1,
    t: 'Bu profille dövüştükten sonra model hâlâ ayaktaysa hemen bedava bir Fight daha yapar. Yine bu profili seçmelisin ve her düşmanla yalnızca bir kez dövüşebilirsin. Kontrol menzilindeki bütün düşmanlarla dövüşene veya düşene kadar sürer.' },
  { ad: 'Poison', d: /^Poison/, tr: 'Zehir', k: 'Hasar verirsen hedef zehir token\'ı alır.', oz: 1,
    t: 'Bu silah zarlarıyla hasar verirse hedef 1 Poison token\'ı alır (zaten varsa ikinciyi almaz). Token\'ı olan model her oynatıldığında 1 hasar alır. Kendi Plague Marine\'lerin zehirlenmez.' },
  { ad: 'Toxic', d: /^Toxic/, tr: 'Toksik', k: 'Hedef zaten zehirliyse her isabet +1 hasar verir.', oz: 1,
    t: 'Aksiyonun başında hedefte senin Poison token\'ın varsa bu silahın normal ve kritik hasarı 1\'er artar.' },
  { ad: 'Repress', d: /^Repress/, tr: 'Bastırma', k: 'Blokların 2 zar durdurur; sana saldırılırsa ilk sen oynarsın.', oz: 1,
    t: '- Yaptığın her blok rakibin bekleyen iki başarısını durdurabilir.\n- Sana saldırıldıysa (karşılık veriyorsan) ilk zarı saldıran değil **sen** oynarsın.' },
  { ad: 'Salvo', d: /^Salvo/, tr: 'Yaylım ateşi', k: 'İki farklı hedefe ateş edebilirsin.', oz: 1,
    t: 'Vurabileceğin en fazla iki farklı hedef seç. Dibinde senin modelin olan düşmanı seçemezsin. İkisine de ayrı ayrı zar at.' },
  { ad: 'Spray', d: /^Spray/, tr: 'Tarama', k: 'Vurabildiğin bütün hedeflere ateş edebilirsin.', oz: 1,
    t: 'Vurabileceğin hedeflerden istediğin kadarını seç. Dibinde senin modelin olan düşmanı seçemezsin. Her birine ayrı ayrı zar at.' },
  { ad: 'Squeeze', d: /^Squeeze/, tr: 'Sıkma', k: 'Dövüş sonunda ek hasar için zar kapışması yaparsın.', oz: 1,
    t: 'Dövüş bitti ve iki model de ayaktaysa kullanabilirsin. O dövüşte kritikle kaç kez vurduysan **o kadar zar** at, en yükseğini al. Rakip 1 zar atar.\n- Seninki yüksekse aradaki fark kadar hasar ver ve tekrarla.\n- Berabere kalır veya kaybedersen biter.\n- Bir dövüşte bu yolla toplam en fazla 6 hasar verilir.' },
  { ad: 'Burn', d: /^Burn/, tr: 'Yakma alanı', k: 'Hedef seçmezsin, önündeki koridoru yakarsın.', oz: 1,
    t: 'Hedef seçme. 6" içine 40 mm\'lik Burn işaretçisini koy. İşaretçi ile Skorcha Boss arasındaki koridor ve işaretçinin altı yanma alanıdır. Alandaki **gördüğün herkese** (kendi modellerin dâhil) yakından uzağa sırayla ateş et. Siperde sayılmazlar ama perdelenmiş olabilirler.' },
  { ad: 'Kaboom!', d: /^Kaboom/, tr: 'Güm!', k: 'Yalnızca bu model düştüğünde patlar.', oz: 1,
    t: 'Bunu normal silah gibi seçemezsin. Skorcha Boss saf dışı kalınca 1 zar at (istersen 2). Herhangi biri 4+ gelirse kaldırılmadan önce bununla bedava Shoot yapar. Ana hedef **kendisidir**, siperde veya perdelenmiş sayılmaz; 2" çevresindeki herkes patlamadan etkilenir. Emri ve dibinde düşman olması engel değildir.' },
  { ad: 'Concealed Position', d: /^Concealed Position/, tr: 'Gizli mevzi', k: 'Sadece savaştaki ilk atışında kullanılır.', oz: 1,
    t: 'Bu profili yalnızca modelin savaş boyunca yaptığı **ilk** Shoot aksiyonunda seçebilirsin.' },
];

/* ---------- TERİMLER ---------- */
KT.terimler = [
  { ad: 'inç', en: 'Inch, "', tr: 'Mesafe birimi', t: 'Sayının yanındaki " işareti inç demektir. 1 inç yaklaşık 2,5 cm. Oyunun kendi cetveliyle ölçülür.' },
  { ad: 'aktivasyon', en: 'Activation', tr: 'Activation', t: 'Bir modelin sırası gelip oynatılması. Emrini seçersin, aksiyonlarını yaparsın, biter. Her model turda bir kez oynatılır.' },
  { ad: 'ploy', en: 'Ploy', tr: 'Özel hamle', t: 'CP harcayarak yaptığın takım hamlesi. Strategy ploy tur başında yapılır ve tur boyunca sürer. Firefight ploy oyun sırasında, yazdığı anda yapılır. Her biri 1 CP ve turda bir kez.' },
  { ad: 'token', en: 'Token', tr: 'Hatırlatma pulu', t: 'Bir etkinin sürdüğünü unutmamak için modelin yanına koyduğun küçük pul. Örneğin zehirli modelin yanına zehir pulu.' },
  { ad: 'D3', en: 'D3 ve D6', tr: 'Zar', t: 'D6: normal altı yüzlü zar.\n- D3: aynı zarı at, 1-2 gelirse 1, 3-4 gelirse 2, 5-6 gelirse 3 say.\n- 2D3: iki kez D3 at ve topla.\n- D3+1: D3 at, sonuca 1 ekle.' },
  { ad: 'STRATEGIC GAMBIT', en: 'Strategic gambit', tr: 'Tur başı hamlesi', t: 'Tur başında, Strategy ploy\'ların oynandığı sırada yaptığın hamle. Kartında CP yazmıyorsa bedavadır. Turda bir kez kullanılır.' },
  { ad: 'SUPPORT', en: 'Support', tr: 'Destek kuralı', t: 'Bir dostuna yardım eden kurallara konan etiket. Telsiz (Comms Device) ekipmanı bu kuralların mesafesini uzatır.' },
  { ad: 'Accessible', en: 'Accessible terrain', tr: 'Geçilebilir arazi', t: 'Kapı ve geçit gibi, içinden geçilebilen arazi. Geçmek 1" fazladan hareket harcar.' },
  { ad: 'Vantage', en: 'Vantage terrain', tr: 'Yüksek yer', t: 'Binanın üst katı veya platform gibi, üstünde durulabilen yüksek yer. Yukarıdan ateş eden avantajlıdır.' },
  { ad: 'arazi türü', en: 'Heavy ve Light arazi', tr: 'Arazi türleri', t: '- **Heavy:** Bina ve büyük duvar gibi büyük parçalar. Hem siper hem perde sağlar.\n- **Light:** Barikat ve alçak duvar gibi küçük parçalar. Siper sağlar, perde sağlamaz.\n\nHangi parçanın hangisi olduğunu oyundan önce konuşun.' },
  { ad: 'Nob', en: 'Nob ve grot', tr: 'Ork takımının iki türü', t: 'Nob: takımdaki bütün iri orklar (Killa Boss ve adında Boss geçen herkes). Grot: küçük, zayıf yardımcılar (Bomb, Gun ve Knife Grot).' },
  { ad: 'Riled', en: 'Riled', tr: 'Sinirli', t: 'Nobz Mob takımının pulu. Bir Nob saldırıya uğrayınca veya saldırınca alır. Sonra harcayıp ya D6 hasarı siler ya da D3 fazla hasar verir.' },
  { ad: 'frag', en: 'Frag grenade', tr: 'Parça tesirli bomba', t: 'Kalabalığa atılır. 4 zar, 4+ isabet, normal 2, kritik 4 hasar. En fazla 6" uzağa. Hedefin 2" çevresini de vurur, siper işe yaramaz.' },
  { ad: 'krak', en: 'Krak grenade', tr: 'Zırh delen bomba', t: 'Zırhlı tek hedefe atılır. 4 zar, 4+ isabet, normal 4, kritik 5 hasar. En fazla 6" uzağa. Rakip 1 zar eksik savunur, siper işe yaramaz.' },
  { ad: 'Breach', en: 'Breach ve Operate Hatch', tr: 'Duvar delme ve kapı açma', t: 'Yalnızca bazı kapalı sahalarda bulunan aksiyonlar. Breach duvarda geçit açar, Operate Hatch kapıyı açar veya kapatır. Sahanda böyle duvar ve kapılar yoksa bunları unut.' },
  { ad: 'Operative', tr: 'Model', t: 'Takımındaki her bir minyatür. Bu uygulamada hep "model" diyoruz.' },
  { ad: 'APL', tr: 'Aksiyon puanı', t: 'Modelin bir aktivasyonda harcayabileceği aksiyon puanı (AP). APL 3 ise üç tane 1 AP\'lik aksiyon yapar. APL ayrıca görev işaretçisi kapmada güç sayılır. Etkiler üst üste binse de normal değerinden en fazla 1 artar veya 1 azalır.' },
  { ad: 'Move', tr: 'Hareket', t: 'Modelin inç olarak yürüyebildiği mesafe. Hiçbir etki bunu 4" altına düşüremez.' },
  { ad: 'Save', tr: 'Zırh', t: 'Ateş altındayken savunma zarlarının tutması gereken sayı. 3+ demek 3, 4, 5 ve 6 kurtarır demektir. Küçük sayı daha iyidir.' },
  { ad: 'Wounds', tr: 'Can', t: 'Modelin dayanabileceği hasar. Sıfıra inerse model saf dışı kalır.' },
  { ad: 'Engage', tr: 'Çatışma emri', t: 'Model açıkta savaşır: ateş edebilir, hücum edebilir, Counteract yapabilir. Karşılığında, görüldüğü anda hedef alınabilir.' },
  { ad: 'Conceal', tr: 'Gizlenme emri', t: 'Model saklanır: siperdeyken hedef alınamaz. Karşılığında Shoot ve Charge yapamaz. Dövüşebilir, yürüyebilir, görev yapabilir.' },
  { ad: 'Counteract', tr: 'Karşı hamle', t: 'Bütün modellerin oynadı ama rakibin hâlâ oynayacak modeli varsa: Engage emrindeki bir modelin bedava 1 AP\'lik bir aksiyon yapar, en fazla 2" hareket eder. Her model turda bir kez Counteract yapabilir. Space Marine takımları Conceal emrindeyken de yapabilir.' },
  { ad: 'kontrol menzili', en: 'Control range', tr: '1" ve görüyor', t: 'Bir modelin 1 inç yakınında olan ve onun gördüğü her şey kontrol menzilindedir. Kısaca "dibinde" demektir. İki model arasında karşılıklıdır.' },
  { ad: 'siper', en: 'Cover', tr: 'Cover', t: 'Hedefin 1" yakınında, ateş edenle arasında arazi varsa hedef siperdedir. Ateş eden 2" veya daha yakınsa siper işe yaramaz.\n- Hedef Conceal ise: hiç vurulamaz.\n- Hedef Engage ise: vurulabilir ama siper hakkı kazanır.' },
  { ad: 'siper hakkı', en: 'Cover save', tr: 'Cover save', t: 'Siperdeki model savunma zarlarından birini atmadan normal başarı sayar, kalanını atar.' },
  { ad: 'perdelenmiş', en: 'Obscured', tr: 'Obscured', t: 'Arada Heavy (ağır) arazi var ve bu arazi iki modele de 1"ten uzaksa hedef perdelenmiştir. Ateş eden bir isabetini çöpe atar ve bütün kritikleri normal isabete döner. Aynı arazi parçasından hem siper hem perde alınmaz, savunan birini seçer.' },
  { ad: 'geçerli hedef', en: 'Valid target', tr: 'Valid target', t: 'Ateş edebileceğin hedef. Engage emrindeyse görmen yeter. Conceal emrindeyse görmen ve siperde olmaması gerekir. Ayrıca hedefin dibinde (1") senin başka bir modelin olmamalı.' },
  { ad: 'kritik', en: 'Critical success', tr: 'Critical success', t: 'Zarda 6 gelmesi. Daha çok hasar verir ve durdurması daha zordur. Bazı silahlarda 5 de kritik sayılır (Lethal 5+).' },
  { ad: 'karşılık', en: 'Retaliate', tr: 'Retaliate', t: 'Dövüşte saldırılan taraf da aynı anda zar atıp vurabilir. Buna karşılık vermek denir. Bu yüzden zayıf bir modelle güçlüye saldırmak tehlikelidir.' },
  { ad: 'yaralı', en: 'Injured', tr: 'Injured', t: 'Canı başlangıcın yarısının altına düşen model yaralıdır: hareketi 2" azalır, silahlarının isabeti 1 zorlaşır (3+ iken 4+ olur).' },
  { ad: 'saf dışı', en: 'Incapacitated', tr: 'Incapacitated', t: 'Canı sıfıra inen model saf dışı kalır ve sahadan kaldırılır.' },
  { ad: 'görev işaretçisi', en: 'Objective marker', tr: 'Objective marker', t: 'Puan almak için kapıştığın 40 mm\'lik yuvarlak işaretçi. 1" yakınında toplam APL\'si fazla olan taraf kontrol eder.' },
  { ad: 'görev aksiyonu', en: 'Mission action', tr: 'Mission action', t: 'Oynadığın görevin puan için yaptırdığı aksiyon. Örneğin Secure, Loot, Transmission.' },
  { ad: 'drop zone', en: 'Drop zone', tr: 'Başlangıç bölgesi', t: 'Oyunun başında modellerini dizdiğin, kendi kenarındaki şerit.' },
  { ad: 'kendi sahan', en: 'Your territory', tr: 'Territory', t: 'Oyun alanının sana ait yarısı. Diğer yarısı rakip sahadır.' },
  { ad: 'CP', tr: 'Komuta puanı', t: 'Ploy denen özel hamlelerin parası. Oyuna 2 CP ile başlarsın, her turun başında 1 CP alırsın. İkinci turdan itibaren inisiyatifi olmayan taraf 2 CP alır.' },
  { ad: 'inisiyatif', en: 'Initiative', tr: 'Initiative', t: 'O turda ilk oynama hakkı. Tur başında zar atılır, yüksek atan kimin başlayacağına karar verir. Eşitlikte önceki turda inisiyatifi olmayan karar verir.' },
  { ad: 'hazır', en: 'Ready', tr: 'Ready', t: 'Bu turda henüz oynamamış model. Oynayınca "oynadı" (expended) olur.' },
];

/* ---------- ANLAR: "Şu an ne oluyor?" ---------- */
KT.anlar = [
  { id: 'tur', ad: 'Tur başlıyor', alt: 'Strategy phase', renk: 0,
    adim: ['Herkes 1 zar atar. Yüksek atan, kimin başlayacağını seçer.', 'CP al: 1. turda herkes 1. Sonraki turlarda ilk oynayan 1, diğeri 2.', 'Bütün modellerini hazır konumuna getir.', 'İlk oynayandan başlayarak sırayla birer strateji hamlesi yapın veya pas geçin. Üst üste pas gelince tur başlar.'] },
  { id: 'aktif', ad: 'Modelimi oynatıyorum', alt: 'Activation',
    adim: ['Önce emrini seç: Engage (savaş) veya Conceal (gizlen).', 'APL kadar aksiyon yap. Aynı aksiyonu iki kez yapamazsın.', 'Bitince modeli "oynadı" diye işaretle, sıra rakibe geçer.'] },
  { id: 'ates', ad: 'Ateş ediyorum', alt: 'Shoot, 1 AP',
    adim: ['Emrin Engage olmalı, dibinde (1") düşman olmamalı.', 'Hedefi görüyor musun? Conceal ise siperde de olmamalı.', 'Silahın zar sayısı kadar at. 6 kritik, 1 her zaman ıska. Üst kattaysan ve hedef Engage ise 2" fark 1, 4" fark 2 garanti isabet verir.', 'Rakip 3 zarla savunur. Kalan isabetler hasar verir.'] },
  { id: 'hedef', ad: 'Bana ateş ediliyor', alt: 'Savunma',
    adim: ['3 savunma zarı al (silahta Piercing varsa daha az).', 'Siperdeysen 1 tanesini atmadan başarılı say.', 'Kalanları at. Zırhın (Save) 3+ ise 3, 4, 5, 6 kurtarır.', '1 normal, 1 normali durdurur. 1 kritik, her şeyi durdurur. 2 normal, 1 kritiği durdurur.'] },
  { id: 'dovus', ad: 'Dövüşe ben girdim', alt: 'Fight, 1 AP',
    adim: ['Dibinde (1") bir düşman olmalı.', 'İkiniz de yakın dövüş silahı seçip aynı anda zar atarsınız.', 'Aynı düşmanın dibinde duran, başka düşmanla uğraşmayan her dostun isabet sayını 1 kolaylaştırır (3+ iken 2+).', 'Sen başlarsın. Sırayla birer zar oynayın: ya vur ya blokla.'] },
  { id: 'karsi', ad: 'Bana dövüşte saldırdılar', alt: 'Retaliate',
    adim: ['Sen de silahını seçip zar atarsın, yani karşılık verirsin.', 'İlk zarı saldıran oynar, sonra sen.', 'Her zarla ya vur ya rakibin bir zarını blokla.', 'Biri düşünce dövüş hemen biter.'] },
  { id: 'hasar', ad: 'Modelim hasar aldı veya düştü', alt: 'Damage',
    adim: ['Hasarı candan düş.', 'Yarının altına indiyse yaralı: Move 2" azalır, isabet 1 zorlaşır.', 'Sıfıra indiyse saf dışı. Taşıdığı işaretçiyi dibine bırakır.'] },
  { id: 'rakip', ad: 'Rakip oynuyor', alt: 'Rakibin aktivasyonu',
    adim: ['Rakip bir modelini oynatırken araya girebileceğin kuralların aşağıda.'] },
  { id: 'counter', ad: 'Counteract yapıyorum', alt: 'Benim modellerim bitti',
    adim: ['Bütün modellerin oynadıysa ve rakibin hâlâ hazır modeli varsa yapılır.', 'Oynamış bir modelin bedava 1 AP\'lik bir aksiyon yapar. Guard yapamaz.', 'En fazla 2" hareket eder. Her model turda bir kez.', 'Normalde Engage emri gerekir.'] },
];

/* ---------- AKSİYONLAR ---------- */
KT.aksiyonlar = [
  { ad: 'Reposition', tr: 'Yürü', ap: 1, t: 'Move değerin kadar hareket et. Düz çizgilerle yürürsün, her parça tam inçe yukarı yuvarlanır.', y: 'Dibinde düşman varken veya aynı aktivasyonda Charge ya da Fall Back yaptıysan olmaz.' },
  { ad: 'Dash', tr: 'Kısa koşu', ap: 1, t: 'En fazla 3" hareket et. Tırmanamazsın. Reposition ile aynı aktivasyonda yapılabilir.', y: 'Dibinde düşman varken veya aynı aktivasyonda Charge yaptıysan olmaz.' },
  { ad: 'Charge', tr: 'Hücum', ap: 1, t: 'Move + 2" hareket et ve bir düşmanın dibinde (1") bitir.', y: 'Conceal emrindeyken, zaten dibinde düşman varken veya Reposition, Dash ya da Fall Back yaptıysan olmaz.' },
  { ad: 'Fall Back', tr: 'Geri çekil', ap: 2, t: 'Düşmanın dibinden Move değerin kadar uzaklaş. Düşman dibinde bitiremezsin.', y: 'Yalnızca dibinde düşman varken yapılır. Reposition veya Charge yaptıysan olmaz.' },
  { ad: 'Shoot', tr: 'Ateş et', ap: 1, t: 'Ateşli silahla görebildiğin bir hedefe ateş et.', y: 'Conceal emrindeyken veya dibinde düşman varken olmaz.' },
  { ad: 'Fight', tr: 'Dövüş', ap: 1, t: 'Dibindeki (1") bir düşmanla yakın dövüşe gir. O da karşılık verir.', y: 'Dibinde düşman yoksa olmaz. Conceal emrindeyken yapılabilir.' },
  { ad: 'Pick Up Marker', tr: 'İşaretçiyi al', ap: 1, t: 'Kontrol ettiğin, alınabilen bir işaretçiyi sırtlan.', y: 'Dibinde düşman varken veya zaten bir işaretçi taşıyorken olmaz.' },
  { ad: 'Place Marker', tr: 'İşaretçiyi bırak', ap: 1, t: 'Taşıdığın işaretçiyi 1" içine bırak. Model saf dışı kalırsa bedavaya bırakmak zorundadır.', y: 'Aynı aktivasyonda aldığın işaretçiyi bırakamazsın.' },
  { ad: 'Guard', tr: 'Nöbet', ap: 1, t: 'Yalnızca kapalı alan haritalarında (Gallowdark, Tomb World). Nöbete geç; düşman bir aksiyon bitirince araya girip bedava Shoot veya Fight yap. Shoot aksiyonu sayılır.', y: 'Conceal emrindeyken veya dibinde düşman varken olmaz. Counteract ile yapılamaz.' },
];

/* ---------- KURAL SAYFASI BÖLÜMLERİ ---------- */
KT.kurallar = [
  { id: 'ozet', ad: 'Oyunun özeti', alt: 'İlk kez oynuyorsan buradan başla', t:
    `İki takım 4 tur boyunca çatışır. Görev işaretçilerini tutarak ve düşman düşürerek puan toplarsınız. En çok puanı olan kazanır.
- **Sırayla oynanır.** Sen bir model oynatırsın, rakip bir model oynatır. Herkesin modelleri bitince tur biter.
- **Her modelin 2 veya 3 aksiyon puanı var** (APL). Yürümek, ateş etmek, dövüşmek genelde 1 puan.
- **Her model bir emir alır.** Engage: savaşır ama açıktadır. Conceal: siperde saklanır ama ateş edemez.
- **CP** denen puanlarla takımına özel hamleler (ploy) yaparsın.

**Zarlar hep aynı mantıkla çalışır:** "3+" yazıyorsa 3, 4, 5, 6 başarılıdır. 6 her zaman kritik, 1 her zaman başarısızdır. D3 demek, zarı at ve ikiye böl: 1-2 bir, 3-4 iki, 5-6 üç.

**Mesafeler inçtir:** 6" yazıyorsa 6 inç demektir. 1 inç yaklaşık 2,5 cm. Oyunun kendi cetveliyle ölçülür. "6" içinde" demek, 6 inç veya daha yakın demektir.

**Bir modelin "dibinde"** demek, 1 inç yakınında ve onu görüyor demektir.

**Altı noktalı kelimeler** açıklanabilir: dokunursan ne demek olduğu çıkar.` },
  { id: 'kurulum', ad: 'Oyunu kurma', alt: 'Masaya oturunca sırayla yapılacaklar', adim: [
    'Arazileri 30" x 22" sahaya yerleştirin. Hangi parça Heavy (büyük), hangisi Light (küçük) konuşun.',
    'Zar atın. Kazanan inisiyatifi alır, kendi kenarını (drop zone) seçer.',
    'Görev işaretçilerini koyun. En basiti: 1 tanesi orta çizgiye, 1\'er tane her oyuncunun sahasına (orta çizgiye 3" içinde, birbirinden 5"ten uzak).',
    'Kadronuzu ve en fazla 4 ekipmanınızı gizlice seçip aynı anda açıklayın.',
    'Barikat, merdiven, mayın gibi ekipmanları sırayla yerleştirin.',
    'Sırayla, her seferinde takımınızın üçte birini drop zone\'a dizin. Herkes Conceal emriyle başlar.',
    'Herkesin 2 CP\'si var. 1. tur başlıyor.'] },
  { id: 'tur', ad: 'Bir tur nasıl oynanır', alt: 'Strategy phase, sonra Firefight phase', adim: [
    '**Zar at.** Yüksek atan, kimin ilk oynayacağına karar verir.',
    '**CP al.** 1. turda herkes 1 CP. Sonraki turlarda ilk oynayan 1, diğeri 2 CP.',
    '**Modelleri hazırla.** Hepsi yeniden oynayabilir.',
    '**Strateji hamleleri.** Sırayla birer Strategy ploy veya STRATEGIC GAMBIT kullanın ya da pas geçin. Aynı hamle turda bir kez.',
    '**Çatışma.** İlk oyuncudan başlayarak sırayla birer model oynatın.',
    '**Counteract.** Modelleri biten taraf, rakip oynamaya devam ederken aralarda bedava 1 AP\'lik hamle yapar.',
    'Herkes bitince tur biter. 4. turun sonunda puanları sayın.'] },
  { id: 'aksiyon', ad: 'Aksiyonlar', alt: 'Bir model neler yapabilir', ozel: 'aksiyon' },
  { id: 'hedef', ad: 'Onu vurabilir miyim?', alt: 'Soruları cevapla, uygulama söylesin', ozel: 'hedef' },
  { id: 'ates', ad: 'Ateş etme', alt: 'Shoot, 6 adım', adim: [
    '**Silahını seç.** ATK sayısı kadar zar al.',
    '**Hedefini seç.** Görmen gerekir. Conceal emrindeyse siperde de olmamalı. Dibinde (1") senin modelin olmamalı.',
    '**Zar at.** Silahın isabet sayısı ve üstü isabettir. 6 kritik, 1 ıska. Üst kattan, en az 2" aşağıdaki Engage hedefe ateş ediyorsan 1 zarı (4" ise 2 zarı) atmadan isabet say. Hedef perdelenmişse 1 isabetini çöpe at, kritiklerin normal sayılır.',
    '**Rakip savunur.** 3 zar alır (Piercing varsa daha az). Siperdeyse 1 zarı atmadan başarılı sayar. Kalanı Save değerine karşı atar.',
    '**Blok.** 1 normal savunma 1 normal isabeti, 1 kritik savunma herhangi bir isabeti, 2 normal savunma 1 kritiği durdurur.',
    '**Hasar.** Durdurulamayan her normal isabet ilk hasar sayısını, her kritik ikinci hasar sayısını verir.'] },
  { id: 'dovus', ad: 'Yakın dövüş', alt: 'Fight, 4 adım', adim: [
    '**Dibindeki (1") bir düşmanı seç.** O da karşılık verecek.',
    '**İkiniz de yakın dövüş silahı seçin,** ATK kadar zar alın.',
    '**Aynı anda atın.** Düşmanın dibinde olan ve başka düşmanla meşgul olmayan her dostun, isabet sayını 1 kolaylaştırır (4+ iken 3+ olur).',
    '**Sırayla birer zar oynayın, saldıran başlar.** Her zarla ya **vur** (hasar ver) ya **blokla** (rakibin bekleyen bir zarını iptal et). Normal zar normali bloklar, kritik zar ikisini de bloklar. Birinin zarı biterse diğeri kalanların hepsini oynar. Biri düşerse dövüş o an biter.'],
    ip: 'Rakibin kritiği varsa ve sende de kritik varsa önce onu bloklamayı düşün. Bir vuruşla düşürebiliyorsan bloklama, vur: düşen model karşılık veremez.' },
  { id: 'hasar', ad: 'Hasar ve yaralanma', alt: 'Can azalınca ne olur', t:
    `- **Can yarının altına inince** model yaralıdır: Move 2" azalır (4" altına inmez), silahlarının isabeti 1 zorlaşır (3+ iken 4+ olur).
- **Can sıfıra inince** model saf dışı kalır, aksiyon bitince sahadan kaldırılır. Taşıdığı işaretçiyi önce dibine bırakır.
- APL değişiklikleri üst üste binmez: en fazla 1 artar veya 1 azalır.` },
  { id: 'siper', ad: 'Siper, perde ve yüksek yer', alt: 'Cover, Obscured, Vantage', t:
    `**Siper (Cover):** Hedefin 1" yakınında, aranızda arazi varsa siperdedir. Ama ateş eden 2" içindeyse siper sayılmaz. Conceal ve siperdeyse vurulamaz. Engage ve siperdeyse 1 savunma zarını atmadan başarılı sayar.

**Perde (Obscured):** Arada Heavy arazi var ve ikinize de 1"ten uzaksa hedef perdelenmiştir. Ateş eden 1 isabetini kaybeder, kritikleri normale döner.

**Yüksek yer (Vantage):** Hedeften en az 2" yüksekteysen:
- Engage emrindeki hedefe Accurate 1 kazanırsın; en az 4" yüksekteysen Accurate 2.
- Hafif (Light) arazinin arkasına Conceal ile saklananı da vurabilirsin. O da savunurken ya siper hakkını kritik sayar ya da 1 siper hakkı daha alır.

**Aşağıdan yukarı ateş:** Üst kattaki hedefin önündeki korkuluk ve bastığı katın kenarı ona siper olabilir. Conceal emrindeyse o zaman vurulamaz.

**Bina ve perde:** Senin veya hedefin üstünde durduğu binanın kendi parçaları perde sayılmaz.` },
  { id: 'hareket', ad: 'Tırmanma, inme, atlama', alt: 'Arazide hareket', t:
    `- **Tırmanma:** Araziye yatayda 1", dikeyde 3" içinde olmalısın. Her tırmanış en az 2" sayılır. Dash ile tırmanılmaz.
- **İnme:** Bir aksiyonda toplam 2" iniş bedavadır, fazlası hareketinden düşer.
- **Atlama:** 2"ten yüksek bir kattan yatay en fazla 4" atlayabilirsin.
- **Accessible** yazan araziden (kapı gibi) geçmek 1" fazladan harcar.
- Kendi modellerinin içinden geçebilirsin, düşmanın içinden geçemezsin.` },
  { id: 'gorev', ad: 'Görev ve puan', alt: 'Basit görev: 3 işaretçi, 4 tur', t:
    `Temel kitaptaki basit görev (Preliminary Ops) iki yoldan puan verir.

**1. Kill op, düşman düşürmek:** Düşman düştükçe derecen yükselir, her derece 1 puan (en fazla 5). Oyun sonunda derecesi yüksek olan 1 puan daha alır. Skor ekranı bunu kendisi hesaplar.

**2. Crit op, görev işaretçileri:** Oyun başında zar atıp birini seçin. Her birinin aksiyonu 1 AP tutar, 1. turda ve dibinde düşman varken yapılamaz.
- **1-2, Secure:** Kontrol ettiğin işaretçiyi güvenceye al. Rakip alana kadar senindir. 2. turdan itibaren her tur sonunda en az 1 tane seninse 1 puan, rakipten fazlaysa 1 puan daha.
- **3-4, Loot:** Kontrol ettiğin işaretçiyi yağmala, 1 puan. Turda en fazla 2 puan. Her işaretçi turda bir kez yağmalanır.
- **5-6, Transmission:** Kontrol ettiğin işaretçiyi yayına al. 2. turdan itibaren tur sonunda yayındaki en az 1 işaretçiyi kontrol ediyorsan 1 puan, rakipten fazlaysa 1 puan daha.

**Kontrol nasıl olur?** İşaretçinin 1" yakınındaki modellerinin toplam APL\'si rakibinkinden fazlaysa sen kontrol edersin.`,
    ip: 'Turnuva kuralları (Approved Ops 2026) ayrı satılan bir kart destesi kullanır. O deste varsa puanlamayı ondan yapın, skor ekranı yine işinizi görür.' },
  { id: 'coklu', ad: '3 kişi, 4 kişi ve 2\'ye 2', alt: 'Herkes herkese karşı, deathmatch, takım oyunu', t:
    `**Herkes tek başına (3 veya 4 kişi), resmî Multiplayer Ops:**
- İki sahayı uzun kenarlarından birleştirin.
- Herkes zar atar, yüksekten düşüğe **oyuncu sırası** belirlenir. İnisiyatifin yerini bu sıra tutar.
- Sırayla birer model oynatılır. Diğer herkes düşmandır.
- **Elimination op:** 2. turdan itibaren her tur sonunda o turda en çok düşüren 2, ikinci 1 puan alır. Eşitlikte ikisi de üst sıranın puanını alır. Canı 12 ve üstü olan model 2 sayılır.
- **Crit op:** Secure ve Transmission\'da işaretçi başına 1 puan (turda en fazla 3), Loot\'ta yağma başına 1 puan (turda en fazla 2).

**Deathmatch, masa önerisi:** Görevle uğraşmak istemiyorsanız işaretçi koymayın. Kurulum ve sıra yukarıdaki gibi. Düşürdüğün her model 1 puan, kartında canı 12 ve üstü olan model 2 puan. 4. turun sonunda en çok puanı olan kazanır. Skor ekranında 3 veya 4 kişiyi, sonra Deathmatch\'i seçin.

**2\'ye 2 ve CP dağılımı, masa önerisi:** Temel kitapta 2\'ye 2 kuralı yok, şunu öneriyoruz. Başlamadan önce anlaşın.
- Taraflar sırayla oynar: A1, B1, A2, B2. Her seferinde bir model.
- Ortağının modelleri dost sayılır (içinden geçilir, dövüşte destek verir) ama takım kuralları ve ploy\'lar yalnızca kendi takımında çalışır.
- Herkes kendi CP\'sini tutar. Tur başında ilk oynayan taraf 1\'er, diğer taraf 2\'şer CP alır. 3-4 kişilik herkes tek oyunda da ilk oyuncu 1, diğerleri 2 CP alır.
- Puanlar taraf olarak toplanır.` },
  { id: 'silahk', ad: 'Silah kuralları sözlüğü', alt: 'Lethal, Brutal, Piercing...', ozel: 'silah' },
  { id: 'terim', ad: 'Terimler', alt: 'İngilizce kart terimlerinin karşılığı', ozel: 'terim' },
];

/* Kill op tablosu: düşman başlangıç sayısı -> derece eşikleri */
KT.killOp = { 5:[1,2,3,4,5], 6:[1,2,4,5,6], 7:[1,3,4,6,7], 8:[2,3,5,6,8], 9:[2,4,5,7,9], 10:[2,4,6,8,10], 11:[2,4,7,9,11], 12:[2,5,7,10,12], 13:[3,5,8,10,13], 14:[3,6,8,11,14] };

/* ---------- EVRENSEL EKİPMAN ---------- */
KT.ekipman = [
  { id: 'u-patlayici', ad: 'Explosive Grenades', tr: 'Patlayıcı el bombaları', k: 'Toplam 2 el bombası: frag, krak veya birer tane.', m: ['ates'], kez: { t: 'savas', n: 2 },
    t: 'İki bomba seç: 2 frag, 2 krak ya da birer tane. Modellerin bunları ateşli silah gibi kullanır; bütün takım savaş boyunca toplam bu kadar atabilir.\n- **Frag:** 4 zar at, 4 ve üstü isabet. Normal 2, kritik 4 hasar. En fazla 6" uzağa. Hedefin 2" çevresini de vurur (Blast), siper işe yaramaz (Saturate).\n- **Krak:** 4 zar at, 4 ve üstü isabet. Normal 4, kritik 5 hasar. En fazla 6" uzağa. Rakip 1 zar eksik savunur (Piercing 1), siper işe yaramaz (Saturate).',
    ip: 'Kalabalığa frag, zırhlı tek hedefe krak.' },
  { id: 'u-yardimci', ad: 'Utility Grenades', tr: 'Sis ve sersemletme bombaları', k: 'Toplam 2 bomba: sis, sersemletme veya birer tane.', m: ['aktif'], kez: { t: 'savas', n: 2 },
    t: 'İki bomba seç: 2 smoke, 2 stun ya da birer tane. İkisi de 1 AP\'lik aksiyondur, dibinde düşman varken yapılamaz.\n- **Smoke (sis):** 6" içine, gördüğün yere işaretçi koy. 1" çevresi sis olur. Tamamen sisin içindeki model, 2"ten uzaktakilere karşı perdelenmiş sayılır; o da onları perdelenmiş görür. Sisteki modele karşı Piercing 2, Piercing 1\'e; Piercing Crits 2, Piercing Crits 1\'e iner (2" içindelerse inmez). Sis bu tur boyunca durur. Sonraki turun başında D3 at: o kadar model oynatıldıktan sonra (iki taraf toplam) veya tur bitince kalkar.\n- **Stun (sersemletme):** 6" içinde gördüğün bir düşman ve 1" çevresindeki herkes için birer zar at. 3+ gelirse (ateş edebileceğin bir hedefse 2+) onun APL\'si sonraki aktivasyonunun sonuna kadar 1 azalır.',
    ip: 'Sis: açık alandan geçerken. Stun: rakibin güçlü modeli oynamadan hemen önce.' },
  { id: 'u-cephane', ad: 'Ammo Cache', tr: 'Cephane sandığı', k: 'Sandığın yanındaki model atışlarında 1 zarı yeniden atar.', m: ['aktif', 'ates'], kez: { t: 'tur', n: 1 },
    t: 'Oyundan önce tamamen kendi sahana 1 işaretçi koy. Onu kontrol eden modelin **Ammo Resupply (0 AP)** yapabilir: bir sonraki turun başına kadar kendi kartındaki silahlarla ateş ederken 1 saldırı zarını yeniden atabilir. Turda bir kez kullanılır, dibinde düşman varken olmaz.',
    ip: 'Geride duran keskin nişancının veya ağır silahçının yanına koy.' },
  { id: 'u-telsiz', ad: 'Comms Device', tr: 'Telsiz', k: 'Dostlarına yardım eden kuralların 3" daha uzağa yetişir.', m: ['aktif', 'tur'],
    t: 'Oyundan önce tamamen kendi sahana 1 işaretçi koy. Onu kontrol eden modelin, dost modellerle ilgili SUPPORT kurallarındaki mesafelere 3" ekle. Rakibin telsizinden yararlanamazsın.',
    ip: 'Yalnızca SUPPORT yazan kuralı olan takımlarda işe yarar.' },
  { id: 'u-mayin', ad: 'Mines', tr: 'Mayın', k: 'İlk basan model D3+3 hasar alır.', m: ['rakip'], kez: { t: 'savas', n: 1 },
    t: 'Oyundan önce tamamen kendi sahana, diğer işaretçilere, kapılara ve Accessible arazilere 2"ten uzak 1 mayın koy. İşaretçiye 1" yaklaşan **ilk** model D3+3 hasar alır, mayın kalkar.',
    ip: 'Kendi modellerin de basabilir. Rakibin mecburen geçeceği dar yola koy.' },
  { id: 'u-tel', ad: 'Razor Wire', tr: 'Dikenli tel', k: 'Üzerinden geçmek fazladan 1" harcatır.', m: ['rakip'],
    t: 'Oyundan önce tamamen kendi sahana, yere; diğer ekipmanlara, kapılara ve Accessible arazilere 2"ten uzak yerleştir. 1" yakınında üzerinden geçen model fazladan 1" harcar. Siper veya perde sağlamaz.' },
  { id: 'u-hafif', ad: 'Light Barricades (2)', tr: 'İki hafif barikat', k: 'Kendi sahana 2 küçük siper.', m: ['hedef'],
    t: 'Oyundan önce 2 hafif barikatı tamamen kendi sahana, yere; diğer ekipmanlara, kapılara ve Accessible arazilere 2"ten uzak yerleştir. Light arazidir: siper sağlar, perde sağlamaz. Ayakları siper sayılmaz.',
    ip: 'Görev işaretçisinin yanına koy ki orada duran modelin siperi olsun.' },
  { id: 'u-agir', ad: 'Heavy Barricade', tr: 'Ağır barikat', k: 'Başlangıç bölgene yakın, sağlam bir siper.', m: ['hedef'],
    t: 'Oyundan önce 1 ağır barikatı, drop zone\'una 4" içinde kalacak şekilde yere; diğer ekipmanlara, kapılara ve Accessible arazilere 2"ten uzak yerleştir. Heavy arazidir: hem siper hem perde sağlayabilir.' },
  { id: 'u-merdiven', ad: 'Ladders (2)', tr: 'İki merdiven', k: 'Merdivenli tırmanış yalnızca 1" sayılır.', m: ['aktif'],
    t: 'Oyundan önce 2 merdiveni tamamen kendi sahana, en az 2" yükseklikte bir araziye dayalı koy. Diğer ekipmanlara 2"ten, kapılara 1"ten uzak olsun. Tırmanış boyunca merdiven modelin 1" yakınındaysa dikey mesafe 1" sayılır (aksiyonda bir kez).',
    ip: 'Keskin nişancını ilk turda yükseğe çıkarmak için.' },
  { id: 'u-portatif', ad: 'Portable Barricade', tr: 'Taşınabilir kalkan', k: 'Yanında taşıdığın siper. Save değerini 1 iyileştirir.', m: ['hedef', 'aktif'],
    t: 'Oyundan önce tamamen kendi sahana, yere; diğer ekipmanlara, kapılara ve Accessible arazilere 2"ten uzak koy. Yalnızca arkasına yerleşen (iç tarafına değen) modele siper verir ve Save değerini 1 iyileştirir (en iyi 2+).\n\n**Move With Barricade (1 AP):** Kalkanla birlikte Move eksi 2" yürü. Tırmanamaz, inemez, atlayamazsın. Reposition sayılır. Dibinde düşman varken veya Charge ya da Fall Back yaptıysan olmaz. Bittiği yerde kalkanı kuramıyorsan kalkan kalkar.' },
  { id: 'u-gedik', ad: 'Breaching Charge', tr: 'Gedik patlayıcısı', k: 'Breach aksiyonunu bir kez 1 AP ucuzlatır.', m: ['aktif'], kez: { t: 'savas', n: 1 },
    t: 'Savaşta bir kez, bir modelin Breach aksiyonu yaparken 1 AP az harcar (en az 1 AP) ve kartında "breach marker" yazıyormuş gibi yapar.',
    ip: 'Yalnızca Tomb World gibi Breach aksiyonu olan sahalarda işe yarar.' },
];

/* Ekipmanla veya özel yetenekle gelen bombalar */
KT.bombalar = {
  frag: { id: 'frag', g: 'r', ad: 'Frag grenade', tr: 'parça tesirli el bombası', a: 4, h: 4, n: 2, c: 4, k: ['Range 6"', 'Blast 2"', 'Saturate'] },
  krak: { id: 'krak', g: 'r', ad: 'Krak grenade', tr: 'zırh delici el bombası', a: 4, h: 4, n: 4, c: 5, k: ['Range 6"', 'Piercing 1', 'Saturate'] },
};

KT.reroll = { id: 'reroll', ad: 'Command Re-roll', tr: 'Zarı yeniden at', k: 'Attığın 1 saldırı veya savunma zarını yeniden at.', m: ['ates', 'hedef', 'dovus', 'karsi'],
  t: 'Saldırı veya savunma zarlarını attıktan sonra bunlardan **1 tanesini** yeniden at. Turda istediğin kadar kullanabilirsin (her seferinde 1 CP) ama aynı zar iki kez yeniden atılamaz. Bütün takımlarda vardır.',
  ip: 'Modelinin hayatı tek bir zara bağlıysa kullan. Sıradan bir ıska için harcama.' };
