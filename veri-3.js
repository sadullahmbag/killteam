// Nobz Mob ve Exaction Squad
{
const W = KT.W;

/* =============== NOBZ MOB =============== */
const rokkit = (s, h = 5) => [W(s, 'r', 'Kombi-rokkit (rokkit)', 'roket, tek atımlık', 6, h, 4, 5, 'Range 8", Blast 1", Limited 1')];
KT.takimlar.push({
  id: 'nobz', ad: 'Nobz Mob', tr: 'İri ork patronlar ve üç kurnaz grot', renk: '#3b661d', vurgu: '#c9e2ad', guncel: 'Aralık 2026',
  arketip: 'Seek & Destroy, Security', sayi: 8, savas: '5 ork, 3 grot, yakın dövüşte korkunç',
  nasil: [
    'Ork\'ların işi dalıp dövüşmek, grot\'ların işi arkada görev yapmak.',
    'Vurulduğunda sinirlenirsin: her Nob\'un hasar alınca Riled token\'ı kazanır. Sonra bunu harcayıp D6 hasar silersin. Oyunun anahtarı bu.',
    'Riled harcamak için Engage emri gerekir. Sana saldırılınca Conceal\'dan Engage\'e bedava geçebilirsin.',
    'Grot\'ları Conceal ile siperde tut: kimse hedef alamaz. İşaretçileri onlar toplasın.',
  ],
  karsi: [
    'Yakın dövüşe girme, uzaktan vur. Zırhları zayıf (5+) ama canları çok.',
    'Kritik hasar ve Devastating, Riled token\'ıyla silinemez. Kritik üreten silahlar (Lethal, Severe, Rending) kullan.',
    'Vurduğun Nob, Conceal\'dan Engage\'e geçip karşılık verebilir. 2" yakınına sokulup ateş etmek tehlikelidir.',
    'Grot\'ların 5 canı var: 2" yakınına girersen vurabilirsin. Görev puanını onlar toplar, onları düşür.',
    'Deathwatch oynuyorsan Suffer Not the Alien burada tam güç çalışır.',
  ],
  isaret: [{ id: 'riled', ad: 'Riled', haric: 'grot' }],
  kural: [
    { id: 'might', ad: 'Might Makes Right', tr: 'Güçlü olan haklıdır', k: 'Hasar alınca Riled token\'ı kazan, sonra harcayıp D6 hasar sil.', m: ['hedef', 'karsi', 'dovus', 'hasar', 'ates'],
      t: `Nob, takımdaki bütün iri orklardır. Bu kural küçük grot\'lara işlemez.

**İki dövüş:** Her Nob aktivasyonunda iki kez Fight yapabilir.

**Sinirlen:** Nob\'un hasar alacağı zaman **veya** onun adına saldırı ya da savunma zarı atacağın her seferde şunların ikisini de yapabilirsin:
- Emri Conceal ise Engage yap.
- 1 Riled token\'ı al (en fazla 1 tane).

**Harca (Engage emrinde olmalı):**
- Hasar aldığında token\'ı at, o hasarın **D6** kadarını yok say. Kritik zarın hasarında ve Devastating hasarında kullanılamaz.
- Ya da dövüşürken veya karşılık verirken vurduğunda token\'ı at, **D3 fazla** hasar ver.

Aynı aksiyonda hem token alıp hem harcayamazsın.`,
      ip: 'Zar alır almaz token\'ı al. Ateş ederken bile! Bir sonraki saldırıda hasar silmek için hazır olur.' },
    { id: 'runt', ad: 'Ammo Runt', tr: 'Cephane taşıyan grot', k: 'Grot siperde görünmez; yanındaki Nob iki kez ateş eder.', m: ['ates', 'hedef', 'rakip'],
      t: `- **Grot saklanır:** Conceal emrindeki ve siperdeki grot hiçbir kuralla hedef alınamaz (Seek ve Vantage bile işlemez). Tek istisna: 2" içine giren düşman.
- **Nob iki kez ateş eder:** Bir Nob, gördüğü bir grot\'a 3" içindeyse aktivasyonunda iki Shoot yapabilir. En az biri adında "shoota" geçen bir silah olmalı. Kombi-rokkit (rokkit) shoota sayılmaz.` },
  ],
  strateji: [
    { id: 'dakka', ad: 'Dakka! Dakka! Dakka!', tr: 'Mermi! Mermi! Mermi!', k: 'Kritik atan ateşli silahın 1 ıskası isabet olur.', m: ['ates'],
      t: 'Bu tur boyunca bütün ateşli silahların **Punishing** kazanır: en az bir kritiğin varsa ıskalarından biri normal isabet olur.', ip: 'Birkaç modelin ateş edecekse kullan.' },
    { id: 'waaagh', ad: 'Waaagh!', tr: 'Waaagh!', k: 'Dövüşte 1 zarını yeniden at.', m: ['dovus', 'karsi'],
      t: 'Bu tur boyunca bütün yakın dövüş silahların **Balanced** kazanır: 1 saldırı zarını yeniden at. Karşılık verirken de geçerli.', ip: 'Dövüşün başladığı her turda en iyi tercih.' },
    { id: 'stuck', ad: 'Get Stuck In', tr: 'Hemen dal', k: 'Tur daha başlamadan bir Nob bedava dövüşsün.', m: ['tur'],
      t: 'Engage emrindeki bir Nob (grot değil) hemen bedava şunlardan birini yapar: Fight, Hack (yalnızca Hacka Boss) veya Klobber (yalnızca Klobber Boss).', ip: 'Tur biterken bir düşmanın dibinde kaldıysan rakip kaçamadan vur.' },
    { id: 'never', ad: 'Orks is Never Beaten', tr: 'Orklar yenilmez', k: 'Rakip zarlarını iyileştirirse aynısını sen de savunmada yaparsın.', m: ['hedef'],
      t: `Bu tur boyunca bir Nob\'una (grot değil) ateş edildiğinde, o atışta:
- Rakibin **atmadan** saydığı her isabet için sen de bir savunma zarını atmadan aynı cins başarı say (siper hakkın da bu sayıya dâhildir, topladığın zardan fazlası olmaz).
- Rakibin **yeniden attığı** her zar için sen de bir savunma zarını yeniden at.
- Rakibin **ıskadan isabete çevirdiği** her zar için sen de bir başarısız zarını aynı cins başarı yap.`,
      ip: 'Çok yeniden zar atan takımlara karşı: Deathwatch ve Angels of Death gibi.' },
  ],
  catisma: [
    { id: 'scrap', ad: 'Up for a Scrap', tr: 'Kavgaya hazır', k: 'Yakından vurana anında D3+1 hasar.', m: ['hedef', 'karsi', 'hasar'],
      t: 'Bir düşman Fight veya Shoot ile bir Nob\'una (grot değil) hasar verdi ama düşüremediyse, aksiyonun sonunda kullan. Nob Engage emrinde ve o düşmanı 2" içinde görüyorsa düşman D3+1 hasar alır.' },
    { id: 'lucky', ad: 'Lucky Grot', tr: 'Şanslı grot', k: 'Grot\'un bir zarını masadaki başka bir zara eşitle.', m: ['hedef', 'ates', 'dovus', 'karsi'],
      t: 'Grot\'un saldırı veya savunma zarını attıktan sonra, yeniden atmadan önce kullan. Zarlarından birini o saldırıdaki başka bir zarın sonucuna eşitle (rakibin zarı da olur). Sonra bütün ıskalarını çöpe atarsın; yeniden atılamaz ve isabete çevrilemezler.', ip: 'Rakip 6 attıysa senin grot\'un da 6 atmış olur.' },
    { id: 'duff', ad: 'Duff Up', tr: 'Dayak', k: 'Bu dövüşte kimse blok yapamaz.', m: ['dovus'],
      t: 'Bir Nob (grot değil) dövüşe girdiğinde, zarlar atıldıktan sonra kullan. O dövüşte **iki taraf da** blok yapamaz, her zar vuruştur.', ip: 'Zarların iyi geldiyse ve canın çoksa. Rakibin zarı da iyiyse kullanma.' },
    { id: 'erewego', ad: '\'Ere We Go!', tr: 'Hadi dalalım', k: 'Hücumda düşman düşürünce kalan hareketle yeniden hücum et.', m: ['dovus', 'aktif'],
      t: 'Bir Nob (grot değil) Charge yaptı, sonra Fight ile düşmanı düşürdü ve dibinde başka düşman kalmadıysa kullan. İlk Charge\'dan **artan hareket mesafesiyle** hemen bedava bir Charge daha yapar. Arada Charge ve Fight dışında aksiyon yapmamış olmalı; sonrasında yapabilir.' },
  ],
  ekipman: [
    { id: 'bosspoles', ad: 'Bosspoles', tr: 'Patron direkleri', k: 'APL düşmez, isabet 5+\'dan kötü olmaz.', m: ['hasar', 'rakip'],
      t: 'Nob\'larının (grot hariç) APL değişikliklerini yok sayabilirsin. Silahlarının isabeti hiçbir etkiyle 5+\'dan kötü olmaz.', ip: 'Plague Marines\'e ve sersemletme bombasına karşı.' },
    { id: 'skav', ad: 'Skav Squig', tr: 'Isırgan yaratık', k: 'Savaşta bir kez, bir düşmanın APL\'sini 1 düşür.', m: ['rakip'], kez: { t: 'savas', n: 1 },
      t: 'Bir düşman, bir Nob\'un (grot değil) gördüğü ve 6" içindeyken oynatılırsa kullanabilirsin. 1 zar at: sonuç düşmanın APL\'sinden yüksekse o aktivasyonda APL\'si 1 azalır ve ekipman tükenir. Yüksek değilse hak bitmez, başka düşmanda yine deneyebilirsin.', ip: 'Tutana kadar her düşmanda dene. Uygulamada ancak tuttuğunda "Kullandım" de.' },
    { id: 'mek', ad: 'Mek Speshul', tr: 'Tamirci işi', k: 'Turda bir kez, bir shoota atışı +1 hasar verir.', m: ['ates'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, bir shoota silahı (kustom big shoota hariç) veya slugga ile ateş ederken kullan. O aksiyonda silahın iki hasarı da 1 artar. Ama çöpe attığın her ıska için aksiyon sonunda kendi modelin 1 hasar alır. Gun Grot\'un Let Me Try Dat One! tekrarında kullanılamaz.' },
    { id: 'eavy', ad: '\'Eavy Armour', tr: 'Ağır zırh', k: 'Nob\'ların zırhı 4+, hareketi 5" olur.', m: ['hedef', 'aktif'],
      t: 'Nob\'larının (grot hariç) Save değeri 1 iyileşir (5+ yerine 4+), Move değeri 1" azalır (6" yerine 5").', ip: 'Rakip çok ateş ediyorsa al. Dövüşçü rakibe karşı hız daha değerli.' },
  ],
  kadroKural: 'Killa Boss, 3 grot (Bomb, Gun, Knife) ve 4 patron. Boss Nob dışında her patrondan yalnızca 1 tane.',
  zorunlu: ['killa', 'bomb', 'gun', 'knife'],
  hazir: ['killa', 'bomb', 'gun', 'knife', 'dakka', 'hacka', 'klobber', 'nob'],
  kustom: { ad: 'Boss Nob\'ların Kustom choppa özelliği', sec: ['Brutal', 'Lethal 5+', 'Rending'] },
  modeller: [
    { id: 'killa', ad: 'Killa Boss', tr: 'Büyük patron', rol: 'Lider, her işi yapar', lider: 1, apl: 3, mv: 6, sv: 5, w: 16,
      grup: [{ ad: 'Ateşli silah', sec: [['rokkit', 'Kombi-rokkit'], ['shoota', 'Kustom shoota'], ['big', 'Kustom big shoota']] }, { ad: 'Yakın dövüş silahı', sec: [['choppa', 'Kustom choppa'], ['klaw', 'Power klaw'], ['gits', 'Gitstikka', 'big']] }], zorla: { big: 'gits' },
      silah: [...rokkit('rokkit'), W('rokkit', 'r', 'Kombi-rokkit (shoota)', 'tüfek kısmı', 5, 5, 3, 4, 'Balanced'), W('big', 'r', 'Kustom big shoota (focused)', 'odaklı atış', 5, 4, 4, 5, 'Ceaseless'), W('big', 'r', 'Kustom big shoota (sweeping)', 'tarayan atış', 4, 4, 4, 5, 'Ceaseless, Torrent 1"'), W('shoota', 'r', 'Kustom shoota', 'özel tüfek', 5, 5, 3, 4, 'Ceaseless'), W('gits', 'm', 'Gitstikka', 'mızrak', 4, 3, 4, 5), W('choppa', 'm', 'Kustom choppa', 'özel balta', 5, 3, 4, 5, 'Lethal 5+'), W('klaw', 'm', 'Power klaw', 'enerji pençesi', 4, 3, 5, 7, 'Brutal, Shock')],
      yet: [
        { id: 'mukkin', ad: 'Stop Mukkin\' About!', tr: 'Oyalanmayın', k: 'Tur başında bir Nob\'a bedava Riled token\'ı.', m: ['tur'], kez: { t: 'tur', n: 1 }, t: 'SUPPORT, STRATEGIC GAMBIT. Bu model sahadaysa, gördüğü ve 6" içindeki bir Nob (kendisi de olabilir, grot olamaz) Riled token\'ı alır.' },
        { id: 'menace', ad: 'Green Menace', tr: 'Yeşil tehlike', k: 'Savaşta bir kez: çift vuruş veya ek mermi.', m: ['dovus', 'ates'], kez: { t: 'savas', n: 1 }, t: 'Savaşta bir kez birini yap:\n- **Dövüşe girdiğinde:** İlk zarını oynadıktan hemen sonra, rakip oynamadan bir zar daha oyna. Bu iki zarda Riled harcayamazsın.\n- **Shoota ile ateş ederken:** İlk attığın her isabet için 1 zar daha at. Bu atışta zarlar yeniden atılamaz, ıskalar isabete çevrilemez.' }],
      ip: 'Dövüşte Green Menace ile ilk iki vuruşu üst üste yap: çoğu model karşılık veremeden düşer.' },
    { id: 'bomb', ad: 'Bomb Grot', tr: 'Bombacı grot', rol: 'Sınırsız bomba, patlayan kurban', grot: 1, apl: 2, mv: 6, sv: 5, w: 5, bomba: { frag: 4, krak: 4 },
      silah: [W('', 'r', 'Bag of bombs', 'bomba torbası', 6, 4, 4, 5, 'Range 2", Blast 2", Limited 1, Saturate'), W('', 'r', 'Slugga', 'tabanca', 4, 4, 3, 4, 'Range 8"'), W('', 'm', 'Fists', 'yumruk', 3, 5, 1, 2)],
      yet: [
        { id: 'sticks', ad: 'Explody Sticks', tr: 'Patlayan çubuklar', k: 'Frag ve krak bombasını sınırsız atar.', m: ['ates'], t: 'Frag ve krak bombalarını ekipman almadan, sayı sınırı olmadan kullanır (isabet 4+). Bag of bombs\'u kullandığı anda bu özelliği savaş boyunca kaybeder.' },
        { id: 'boom', ad: 'Boom!', tr: 'Güm!', k: 'Düşünce torbası patlayabilir.', m: ['hasar'], t: 'Bag of bombs\'u henüz kullanmadıysa ve saf dışı kalırsa 1 zar at (istersen 2). Herhangi biri 4+ gelirse kaldırılmadan önce Bag of bombs ile bedava Shoot yapar. Ana hedef kendisidir, siperde veya perdelenmiş sayılmaz; 2" çevresindeki herkes etkilenir.' }],
      ip: 'Her tur krak bombası at. Oyunun sonunda düşman grubunun ortasına gönder.' },
    { id: 'gun', ad: 'Gun Grot', tr: 'Silahlı grot', rol: 'Nob\'ların yedek tüfeği', grot: 1, apl: 2, mv: 6, sv: 5, w: 5,
      silah: [...rokkit('', 4), W('', 'r', 'Kombi-rokkit (shoota)', 'tüfek kısmı', 5, 4, 3, 4), W('', 'm', 'Fists', 'yumruk', 3, 5, 1, 2)],
      yet: [
        { id: 'mine', ad: 'Oi! Dat\'s Mine!', tr: 'Hey, o benim!', k: 'Bir Nob görürken ateş ederse dayak yer.', m: ['ates'], t: 'Bir Nob\'u (grot değil) görürken ve ona 6" içindeyken kendi silahıyla ateş ederse aksiyon sonunda 2D3 hasar alır. 5 canı olduğu için bu onu düşürebilir.' },
        { id: 'trydat', ad: 'Let Me Try Dat One!', tr: 'Bir de ben deneyeyim', k: 'Turda bir kez, boşa giden atışı tekrarla.', m: ['ates'], kez: { t: 'tur', n: 1 }, t: 'Turda bir kez, bu modelin gördüğü ve 3" içindeki bir Nob ateş edip **hiç hasar veremediyse** kullan. O atışı Boss Nob\'un Kombi-rokkit (shoota) profiliyle tekrarla (5 zar, 5+, hasar 3/4, Balanced). Ek bir Shoot sayılmaz.' }],
      ip: 'Nob\'ların arkasında, 3" içinde dursun. Kendisi ateş edecekse Nob\'lardan 6" uzaklaş veya aranızda duvar olsun.' },
    { id: 'knife', ad: 'Knife Grot', tr: 'Bıçaklı grot', rol: 'Sapla ve kaç', grot: 1, apl: 2, mv: 6, sv: 5, w: 5,
      silah: [W('', 'm', 'Knife (slash)', 'savurma', 3, 5, 1, 4), W('', 'm', 'Knife (stab)', 'saplama', 1, 2, 2, 4, 'Lethal 4+')],
      yet: [
        { id: 'sneaky', ad: 'Sneaky', tr: 'Sinsi', k: 'Düşmanların arasından geçer, Conceal ile hücum eder.', m: ['aktif'], t: 'Düşmanların içinden ve dibinden geçebilir. Conceal emrindeyken Charge yapabilir ve hücum sırasında düşmandan ayrılabilir. Hareketini yine bir düşmanın dibinde bitirmelidir.' },
        { id: 'devious', ad: 'Devious Fighter', tr: 'Hileci', k: 'Bir kez vurup hemen kaçabilir.', m: ['dovus', 'karsi'], t: 'Dövüşürken veya karşılık verirken bir vuruş yaptıktan sonra dövüşü bitirebilir ve hemen 3"e kadar bedava Dash veya Fall Back yapar. Kalan zarlar çöpe gider. Daha önce hareket etmiş olması engel değildir.' }],
      ip: 'Saplama 1 zar atar: 2+ isabet, 4+ kritik. Vur, 4 hasar ver, kaç.' },
    { id: 'nob', ad: 'Boss Nob', tr: 'Patron', rol: 'Silahını sen seçersin', cok: 4, apl: 3, mv: 6, sv: 5, w: 15,
      grup: [{ ad: 'Yakın dövüş silahı', sec: [['choppa', 'Kustom choppa'], ['klaw', 'Power klaw']] }, { ad: 'Ateşli silah', sec: [['rokkit', 'Kombi-rokkit'], ['shoota', 'Kustom shoota']] }],
      silah: [...rokkit('rokkit'), W('rokkit', 'r', 'Kombi-rokkit (shoota)', 'tüfek kısmı', 5, 5, 3, 4, 'Balanced'), W('shoota', 'r', 'Kustom shoota', 'özel tüfek', 5, 5, 3, 4, 'Ceaseless'), W('choppa', 'm', 'Kustom choppa', 'özel balta', 5, 3, 4, 5), W('klaw', 'm', 'Power klaw', 'enerji pençesi', 4, 3, 5, 7, 'Brutal, Shock')],
      yet: [{ id: 'kustom', ad: 'Kustom', tr: 'Özel yapım', k: 'Kustom choppa\'larına savaş boyu bir özellik.', m: [], t: 'Kadroyu seçince bütün Boss Nob\'ların Kustom choppa\'larına savaş boyunca geçerli tek bir özellik ver: Brutal, Lethal 5+ veya Rending. Seçim hepsi için aynıdır.' }],
      ip: 'Lethal 5+ her rakibe karşı iyi. Çok bloklayan rakibe karşı Brutal.' },
    { id: 'dakka', ad: 'Dakka Boss', tr: 'Tetikçi patron', rol: 'Takımın en iyi nişancısı', apl: 3, mv: 6, sv: 5, w: 15,
      silah: [W('', 'r', 'Kustom shootas (focused)', 'tek hedefe', 5, 4, 3, 4, 'Relentless'), W('', 'r', 'Kustom shootas (salvo)', 'iki hedefe', 5, 4, 3, 4, 'Salvo*'), W('', 'r', 'Kustom shootas (spray)', 'görünen herkese', 5, 5, 3, 4, 'Heavy (Reposition only), Spray*'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Yanında (3") bir grot olsun: iki kez ateş eder.' },
    { id: 'hacka', ad: 'Hacka Boss', tr: 'Baltacı patron', rol: 'Çevresini kesip biçer', apl: 3, mv: 6, sv: 5, w: 15,
      silah: [W('', 'r', 'Slugga', 'tabanca', 4, 5, 3, 4, 'Range 8"'), W('', 'm', '\'Uge choppa', 'dev balta', 5, 4, 6, 7)],
      yet: [{ id: 'armoured', ad: 'Armoured Up', tr: 'Zırha bürünmüş', k: 'Ona karşı yalnızca 6\'lar kritik.', m: ['hedef', 'dovus', 'karsi'], t: 'Bu modele ateş edilirken, dövüşürken ve karşılık verirken rakibin 6\'dan küçük zarları kritik sayılamaz (Lethal, Rending, Severe işlemez).' }],
      aks: [{ id: 'hack', ad: 'Hack', tr: 'Doğra', ap: 1, k: '2" çevresindeki herkese 2D3 hasar.', m: ['dovus', 'aktif'], t: 'Bu modelin gördüğü, 2" içindeki **diğer herkes** (kendi modellerin dâhil) 2D3 hasar alır, her biri için ayrı at. Fight aksiyonu sayılır; yani bir Fight ve bir Hack yapabilirsin. Conceal emrindeyken yapılamaz.' }],
      ip: 'İki düşmanın yanına hücum et, Hack yap. Rakip karşılık veremez.' },
    { id: 'klaw', ad: 'Klaw Boss', tr: 'Pençeli patron', rol: 'Tuttuğunu bırakmaz', apl: 3, mv: 6, sv: 5, w: 15, bombasiz: 1,
      silah: [W('', 'm', 'Power klaws', 'çift enerji pençesi', 4, 3, 5, 7, 'Brutal, Ceaseless, Shock, Squeeze*')],
      yet: [
        { id: 'grab', ad: 'Grab \'Em', tr: 'Yakala', k: 'Dibindeki düşmanın kaçmasını engelleyebilir.', m: ['rakip'], t: 'Dibindeki bir düşman Fall Back yapacağı zaman kullanabilirsin. 1 zar at. Düşmanın kartındaki canı 8 veya daha azsa +1, bu model pençeleriyle ona daha önce hasar verdiyse +1 ekle. **4+** gelirse o düşman kaçamaz ve harcadığı AP geri gelmez.' },
        { id: 'hands', ad: 'Klaw Hands', tr: 'Pençe eller', k: 'Ateş edemez, görev yapamaz.', m: ['aktif'], t: 'Yalnızca şu aksiyonları yapabilir: Charge, Dash, Fall Back, Fight, Reposition, Operate Hatch ve Breach. Kendi kartında olmayan silahları (el bombası dâhil) kullanamaz.' }],
      ip: 'Tek işi hücum. Conceal ile yaklaştır, sonra en güçlü düşmana dal.' },
    { id: 'klobber', ad: 'Klobber Boss', tr: 'Topuzlu patron', rol: 'Düşmanı sersemletir', apl: 3, mv: 6, sv: 5, w: 15,
      grup: [{ ad: 'Ateşli silah', sec: [['rokkit', 'Kombi-rokkit'], ['shoota', 'Kustom shoota']] }],
      silah: [...rokkit('rokkit'), W('rokkit', 'r', 'Kombi-rokkit (shoota)', 'tüfek kısmı', 5, 5, 3, 4, 'Balanced'), W('shoota', 'r', 'Kustom shoota', 'özel tüfek', 5, 5, 3, 4, 'Ceaseless'), W('', 'm', 'Gobsmakka', 'topuz', 5, 3, 4, 5, 'Shock')],
      yet: [{ id: 'ard', ad: '\'Ard Git', tr: 'Sert herif', k: 'Dövüşte 3+ hasar 1 azalır.', m: ['dovus', 'karsi', 'hasar'], t: 'Dövüşürken veya karşılık verirken aldığı 3 ve üstü her normal veya kritik hasar 1 azalır.' }],
      aks: [{ id: 'klobber', ad: 'Klobber', tr: 'Sersemlet', ap: 1, k: 'Dibindeki düşmana D3 hasar ve eksi 1 APL.', m: ['dovus', 'aktif'], t: 'Dibindeki bir düşman D3 hasar alır; bir sonraki aktivasyonunun sonuna kadar APL\'si 1 azalır ve sersemlemiş (klobbered) olur. Sersemlemiş düşmanın dibinden dostların serbestçe geçer ve ayrılır; yanında yalnızca sersemlemiş düşman varsa Charge, Dash ve Reposition yapabilirler. Fight aksiyonu sayılır; yani bir Fight ve bir Klobber yapabilirsin. Conceal emrindeyken yapılamaz.' }],
      ip: 'Önce Klobber ile sersemlet, sonra Fight ile vur.' },
    { id: 'skorcha', ad: 'Skorcha Boss', tr: 'Alevci patron', rol: 'Yakar, düşünce patlar', apl: 3, mv: 6, sv: 5, w: 15,
      silah: [W('', 'r', 'Big skorcha (burn)', 'alev koridoru', 5, 3, 3, 3, 'Range 6", Heavy (Dash only), Saturate, Torrent 0", Burn*'), W('', 'r', 'Big skorcha (focused)', 'tek hedefe yoğun alev', 5, 2, 4, 4, 'Range 8", Heavy (Reposition only), Saturate, Torrent 0"'), W('', 'r', 'Big skorcha (torrent)', 'gruba geniş alev', 5, 2, 3, 3, 'Range 12", Heavy (Reposition only), Saturate, Torrent 2"'), W('', 'r', 'Fuel tank', 'yakıt tankı, düşünce patlar', 4, 3, 4, 5, 'Blast 2", Saturate, Kaboom!*'), W('', 'r', 'Slugga', 'tabanca', 4, 5, 3, 4, 'Range 8"'), W('', 'm', 'Gitstikka', 'mızrak', 4, 3, 4, 5)],
      yet: [], ip: 'Takımın en isabetli ateşli silahı. Kendi modellerinden uzak dursun, düşünce patlayabilir.' },
  ],
});

/* =============== EXACTION SQUAD =============== */
const shotgun = (y = 3, u = 5) => [W('', 'r', 'Combat shotgun (close range)', 'pompalı, 6" içinde', 4, y, 4, 4, 'Range 6"'), W('', 'r', 'Combat shotgun (long range)', 'pompalı, uzaktan', 4, u, 2, 2)];
const cop = (h = 4) => W('', 'm', 'Repression baton', 'cop', 3, h, 2, 3);
KT.takimlar.push({
  id: 'exaction', ad: 'Exaction Squad', tr: 'Kalabalık, disiplinli uzay polisi', renk: '#7a5a0c', vurgu: '#f0d998', guncel: 'Ekim 2026',
  arketip: 'Security, Seek & Destroy', sayi: 11, savas: '11 model, zayıf ama kalabalık', imperium: 1,
  nasil: [
    'Modellerin zayıf ama çok. Görevlere yayıl, sonra tek bir düşmana hep birlikte yüklen.',
    'Her tur başında bir "suçlu" seç (Marked for Justice). Bütün takım ona karşı daha iyi vurur. Bedava, unutma.',
    'Pompalılar 6" içinde çok iyi, uzakta çok zayıf. Yaklaşmadan ateş etme.',
    'Dostların düşmanla dövüşürken bile o düşmana ateş edebilirsin. Bunu başka takım yapamaz.',
  ],
  karsi: [
    'Canları 8 civarı. Alan etkili silahlar (Blast, Torrent) kullan, dip dibe dururlar.',
    '6" dışında kal. Pompalıların hasarı uzakta yarıya iner.',
    'Chirurgant (doktor) turda bir kez düşen birini kurtarır. Önce onu düşür veya hedefinin 3" yakınından uzaklaştır.',
    'Kaçamayabilirsin: köpek ve Castigator Fall Back yapmanı engeller.',
  ],
  kural: [
    { id: 'marked', ad: 'Marked for Justice', tr: 'Aranan suçlu', k: 'Tur başında bir düşmanı işaretle, takım ona daha iyi vurur.', m: ['tur', 'ates', 'dovus', 'karsi'],
      t: 'STRATEGIC GAMBIT, bedava. Tur başında bir düşman seç. Modellerin ona ateş ederken, onunla dövüşürken veya ona karşılık verirken silahların **Punishing** kazanır (kritiğin varsa 1 ıskan isabet olur). Suçlu düşerse hemen yeni birini seçersin, tur boyunca tekrar tekrar.' },
    { id: 'ruthless', ad: 'Ruthless Efficiency', tr: 'Acımasız verimlilik', k: 'Dostların dövüştüğü düşmana da ateş edebilirsin.', m: ['ates'],
      t: 'Normalde dibinde senin modelin olan düşmana ateş edilemez. Bu takım edebilir. Frag ve krak bombaları hariç.', ip: 'Köpek veya kalkanlı biri düşmanı tutsun, kalanlar rahatça ateş etsin.' },
    { id: 'repress', ad: 'Repress', tr: 'Bastırma', k: 'Kalkanlıların blokları 2 zar durdurur, sana saldırılınca ilk sen oynarsın.', m: ['dovus', 'karsi'],
      t: 'Repress yazan silahı kullananlar için (Subductor ve kalkanlı Proctor):\n- Her blok rakibin bekleyen iki başarısını durdurabilir.\n- Karşılık verirken ilk zarı saldıran değil sen oynarsın.' },
  ],
  strateji: [
    { id: 'guilt', ad: 'Guilt Reveals Itself', tr: 'Suçlu kendini belli eder', k: '4" yakındaki düşman siperde saklanamaz.', m: ['ates'],
      t: 'Bu tur boyunca hedef seçerken 4" içindeki düşmanlar siperde sayılmaz (normalde 2"). Yani Conceal ile saklansa bile vurabilirsin. 2"ten uzaksa savunurken siper hakkı yine durur.' },
    { id: 'jurisdiction', ad: 'Inviolate Jurisdiction', tr: 'Dokunulmaz yetki', k: 'İşaretçi veya düşman yanındayken 1 savunma zarını yeniden at.', m: ['hedef'],
      t: 'Bu tur boyunca, bir görev işaretçisine veya bir düşmana 2" içindeki modeline ateş edilirse 1 savunma zarını yeniden atabilirsin.' },
    { id: 'dispense', ad: 'Dispense Justice', tr: 'Adalet dağıt', k: 'Dövüşte seçtiğin sayıdaki zarları yeniden at.', m: ['dovus', 'karsi'],
      t: 'Bu tur boyunca, dövüşen veya karşılık veren modelin o aktivasyonda Move değerinden fazla hareket etmediyse yakın dövüş silahı **Ceaseless** kazanır (seçtiğin bir sayıyı gösteren zarları yeniden at). Counteract\'ta hareket şartı aranmaz.' },
    { id: 'decree', ad: 'Terminal Decree', tr: 'İdam hükmü', k: 'Yakın atışlarda 1 zarını yeniden at.', m: ['ates'],
      t: 'Bu tur boyunca, 6" içindeki düşmana ateş eden modellerin silahı **Balanced** kazanır (1 zarı yeniden at). Gunner için mesafe şartı yoktur.', ip: 'Pompalılar yaklaştıktan sonra her tur kullanılacak ploy.' },
  ],
  catisma: [
    { id: 'longarm', ad: 'Long Arm of the Emperor\'s Law', tr: 'Kanunun uzun kolu', k: 'Bir atışın menzili 3" uzar.', m: ['ates'],
      t: 'Modelin Range yazan bir silahla (frag ve krak hariç) ateş ederken kullan: o aksiyonda menzile 3" ekle.', ip: 'Pompalının iyi profili 6" yerine 9" olur.' },
    { id: 'exact', ad: 'Exact Punishment', tr: 'Tam karşılığı', k: 'Saldırıdan sağ çıkan model hemen karşı saldırır.', m: ['hedef', 'karsi', 'hasar'],
      t: 'Bir düşman 6" içindeki bir modeline ateş etti veya onunla dövüştü ve modelin ayakta kaldıysa kullan. Modelin hemen bedava Shoot veya Fight yapar, yalnızca o düşmana karşı.' },
    { id: 'backup', ad: 'Brutal Backup', tr: 'Sert takviye', k: 'Dövüşte yanındaki dost da bedava dövüşür.', m: ['dovus', 'aktif'],
      t: 'Bir modelinin aktivasyonunda, bir aksiyondan önce veya sonra kullan. Onun dibindeki bir düşmanı seç. **Başka** bir modelin hemen o düşmanla bedava Fight yapar.' },
    { id: 'execution', ad: 'Execution Order', tr: 'İnfaz emri', k: 'Görev yapan düşmanın sırasını kes, önce sen vur.', m: ['rakip'],
      t: `Şu iki durumdan birinde kullan:
- Bir düşman görev aksiyonu yaptığında (Breach ve Operate Hatch hariç).
- Firefight aşaması biterken; bir görev işaretçisini kontrol eden bir düşman seç.

O düşman **bir sonraki** oynatılacağı sırada araya girip hazır bir modelini oynatabilirsin. Modelin önce o düşmana ateş etmeli veya onunla dövüşmeli; bu mümkün değilse aktivasyonu iptal olur. Sonra düşman devam eder. O düşman oynatılana veya düşene kadar bu ploy yeniden kullanılamaz.` },
  ],
  ekipman: [
    { id: 'visor', ad: 'Reinforced Mirror-Visor', tr: 'Aynalı vizör', k: 'APL düşmez, Shock işlemez.', m: ['rakip', 'dovus', 'karsi'],
      t: 'Modellerinin APL değişikliklerini yok sayabilirsin ve rakibin Shock kuralı onlara işlemez.', ip: 'Medic! kuralının verdiği eksi 1 APL\'yi de yok sayar.' },
    { id: 'manacles', ad: 'Manacles', tr: 'Kelepçe', k: 'Dibindeki düşmanın kaçmasını engelle.', m: ['rakip'], kez: { t: 'tur', n: 1 },
      t: 'Bir modelinin dibindeki düşman Fall Back yapacağı zaman, o modelin dibinde başka düşman yoksa kullanabilirsin. 2 zar at (düşmanın kartındaki canı seninkinden çoksa 1 zar). Biri 4+ gelirse o aktivasyonda kaçamaz (AP harcamaz) ve bu hakkın o tur biter. Tutmazsa hak bitmez.' },
    { id: 'lumen', ad: 'Strobing Phosphor-Lumen', tr: 'Çakarlı fener', k: '2" içindeki düşman, 1 gelen zarlarını yeniden atamaz.', m: ['hedef', 'dovus', 'karsi'],
      t: 'Modeline 2" içinden ateş eden, onunla dövüşen veya ona karşılık veren düşman, 1 gelen saldırı zarlarını yeniden atamaz.' },
    { id: 'shells', ad: 'Special Issue Shells', tr: 'Özel fişek', k: 'Turda 2 atışa bedava ek güç.', m: ['ates'], kez: { t: 'tur', n: 2 },
      t: 'Turda en fazla iki kez, combat shotgun, executioner shotgun, scoped shotpistol veya shotpistol ile ateş ederken kullan. O aksiyonda silaha birini ekle:\n- **Saturate**\n- **Piercing 1** (yalnızca hedefin zırhı 3+ veya daha iyiyse)\n- **Torrent 1"** (en fazla bir ek hedef)', ip: 'Mutlaka al. Space Marine takımlarına karşı Piercing 1 seç.' },
  ],
  kadroKural: '1 Proctor-Exactant ve 10 model. Gunner en fazla 2 (silahları farklı), Subductor en fazla 4, Vigilant istediğin kadar; diğerlerinden 1\'er tane.',
  hazir: ['proctor', 'castigator', 'chirurgant', 'leash', 'mastiff', 'malocator', 'marksman', 'vox', 'gunner', 'subductor', 'subductor'],
  modeller: [
    { id: 'proctor', ad: 'Arbites Proctor-Exactant', tr: 'Komutan', rol: 'Rakibin görevini zorlaştırır', lider: 1, apl: 2, mv: 6, sv: 4, w: 9, kalkan: 'shield',
      grup: [{ ad: 'Silah takımı', sec: [['shield', 'Shotpistol + Topuz ve kalkan'], ['shotgun', 'Combat shotgun + Cop']] }],
      silah: [W('shotgun', 'r', 'Combat shotgun (close range)', 'pompalı, 6" içinde', 4, 2, 4, 4, 'Range 6"'), W('shotgun', 'r', 'Combat shotgun (long range)', 'pompalı, uzaktan', 4, 4, 2, 2), W('shield', 'r', 'Shotpistol', 'saçmalı tabanca', 4, 3, 3, 3, 'Range 8"'), W('shield', 'm', 'Dominator maul & assault shield', 'topuz ve kalkan', 4, 3, 4, 4, 'Lethal 5+, Shock, Repress*'), W('shotgun', 'm', 'Repression baton', 'cop', 3, 3, 2, 3)],
      yet: [
        { id: 'shield', ad: 'Assault Shield', tr: 'Kalkan', k: 'Kalkanlı seçilirse zırhı 3+ olur.', m: ['hedef'], t: 'Topuz ve kalkan taşıyorsa Save değeri 4+ yerine 3+ olur.' },
        { id: 'aquila', ad: 'Nuncio-aquila', tr: 'Uçan hoparlör', k: '3" yakınındaki düşmana görev yapmak pahalıya gelir.', m: ['rakip', 'aktif'], t: 'Nuncio-aquila işaretçisinin (sahada değilse bu modelin) 3" yakınındaki düşmanlar için:\n- Pick Up Marker ve görev aksiyonları 1 AP fazla tutar.\n- İşaretçi kontrolünde düşmanların toplam APL\'si 1 eksik sayılır.' }],
      aks: [{ id: 'deploy', ad: 'Deploy Nuncio-aquila', tr: 'Hoparlörü gönder', ap: 0, k: 'İşaretçiyi 6" içine koy veya 6" taşı.', m: ['aktif'], t: 'İşaretçi sahada değilse 6" (yatay) içine koy, sahadaysa 6"e kadar taşı. Bedavadır. Dibinde düşman varken yapılamaz. Bu model düşerse işaretçi de kalkar.' }],
      ip: 'Her aktivasyonda hoparlörü rakibin istediği görev işaretçisine gönder, bedava.' },
    { id: 'castigator', ad: 'Arbites Castigator', tr: 'Cezacı', rol: 'En güçlü dövüşçün', apl: 2, mv: 6, sv: 4, w: 8, yarasiz: 'h',
      silah: [...shotgun(), W('', 'm', 'Excruciator maul', 'işkence topuzu', 4, 3, 5, 5, 'Rending, Shock')],
      yet: [
        { id: 'focus', ad: 'Engendered Focus', tr: 'Sarsılmaz odak', k: 'Değerleri hiçbir etkiyle bozulmaz.', m: ['hasar', 'rakip'], t: 'Bu modelin ve silahlarının değerlerindeki değişiklikleri yok sayabilirsin (Save hariç). Yaralıyken de aynı güçtedir.' },
        { id: 'arrest', ad: 'Castigator\'s Arrest', tr: 'Tutuklama', k: 'Dibindeki tek düşman kaçamaz.', m: ['rakip'], t: 'Dibinde yalnızca bir düşman varsa o düşman Fall Back yapamaz.' },
        { id: 'zeal', ad: 'Zealous Dedication', tr: 'Ateşli adanmışlık', k: '3+ hasarda zar at: 5+ gelirse 1 azalır.', m: ['hedef', 'dovus', 'karsi', 'hasar'], t: 'Bir saldırı zarı bu modele 3 veya daha fazla hasar verdiğinde 1 zar at: 5+ gelirse hasar 1 azalır.' }],
      ip: 'Güçlü bir düşmana yapıştır, kaçamasın; kalanlar üstüne ateş etsin.' },
    { id: 'chirurgant', ad: 'Arbites Chirurgant', tr: 'Doktor', rol: 'Düşeni kurtarır', apl: 2, mv: 6, sv: 4, w: 8,
      silah: [...shotgun(), cop()],
      yet: [{ id: 'medic', ad: 'Medic!', tr: 'Sıhhiye!', k: 'Turda bir kez, düşecek bir dostu 1 canla kurtar.', m: ['hasar'], kez: { t: 'tur', n: 1 }, t: `Turda ilk kez, bu modelin gördüğü ve 3" içindeki **başka** bir dostun düşeceği zaman kullan. İkisinin de dibinde düşman olmamalı.
- O dost düşmez, 1 canla kalır ve o aksiyon bitene kadar düşemez.
- Aksiyondan sonra hemen bedava Dash yapabilir; bu modelin dibinde bitirmelidir.
- İkisinin de APL\'si sonraki aktivasyonlarının sonuna kadar 1 azalır. Kurtarılan kendi aktivasyonundaysa aktivasyonu biter.

Bu model de düştüyse veya aynı ateşin hedefiyse kullanılamaz.` }],
      aks: [{ id: 'medikit', ad: 'Medikit', tr: 'İlk yardım', ap: 1, k: 'Dibindeki bir dosta 2D3 can.', m: ['aktif', 'hasar'], t: 'Dibindeki (1") bir dostun 2D3 can geri kazanır. Bu tur Medic! ile kurtardığın modele kullanılamaz. Dibinde düşman varken yapılamaz.' }],
      ip: 'Conceal ile siperde, dövüşenlerin 3" gerisinde dursun.' },
    { id: 'leash', ad: 'Arbites Leashmaster', tr: 'Köpek eğitmeni', rol: 'Köpekle aynı anda oynar', apl: 2, mv: 6, sv: 4, w: 8,
      silah: [...shotgun(), W('', 'r', 'Shotpistol', 'saçmalı tabanca', 4, 4, 3, 3, 'Range 8"'), cop()],
      yet: [
        { id: 'handler', ad: 'Handler', tr: 'Eğitmen', k: 'Köpekle aynı anda oynatılır.', m: ['aktif'], t: 'Bu modeli oynattığında, henüz oynamamış köpeği de aynı anda oynatabilirsin. İkisinin aksiyonlarını istediğin sırayla, karışık yaparsın.' },
        { id: 'pattern', ad: 'Attack Pattern', tr: 'Köpeğin eğitimi', k: '1. tur başında köpeğe 2 özellik seç.', m: ['tur'], kez: { t: 'savas', n: 1 }, t: 'STRATEGIC GAMBIT, yalnızca 1. turda. Köpek için savaş boyunca geçerli iki özellik seç:\n- **Aggressive:** Isırığı Relentless kazanır (istediğin zarları yeniden at).\n- **Swift:** Move 2" artar.\n- **Defensive:** Zırhı 1 iyileşir (3+).' }],
      aks: [{ id: 'rvr', ad: 'R-VR Command', tr: 'Köpeğe komut', ap: 0, k: 'Köpeğin bir özelliğini değiştir.', m: ['aktif'], t: 'Köpeğin iki özelliğinden birini bir diğeriyle değiştir. Bedavadır.' }],
      ip: 'Önce köpek hücum edip düşmanı tutsun, sonra eğitmen aynı düşmana ateş etsin.' },
    { id: 'mastiff', ad: 'R-VR Cyber-Mastiff', tr: 'Robot köpek', rol: 'Düşmanı yakalar', apl: 2, mv: 6, sv: 4, w: 8, bombasiz: 1,
      silah: [W('', 'm', 'Mechanical bite', 'mekanik ısırık', 4, 4, 3, 5, 'Lethal 5+')],
      yet: [{ id: 'beast', ad: 'Beast', tr: 'Hayvan', k: 'Görev yapamaz ama işaretçi taşıyabilir.', m: ['aktif'], t: 'Yalnızca şunları yapabilir: Apprehend, Charge, Dash, Fall Back, Fight, Guard, Reposition, Pick Up Marker, Place Marker. Kendi silahı dışında silah kullanamaz.' }],
      aks: [{ id: 'apprehend', ad: 'Apprehend', tr: 'Yakala', ap: 0, k: 'Dibindeki düşman kaçamaz, isabeti zorlaşır.', m: ['dovus', 'aktif', 'rakip'], t: 'Dibindeki bir düşmanı seç. Köpeğin dibinden ayrılana veya köpek bu aksiyonu yeniden yapana kadar silahlarının isabeti 1 zorlaşır (yaralılıkla üst üste binmez) ve Fall Back yapamaz. Bedavadır.' }],
      ip: 'Charge (1 AP), Apprehend (0 AP), Fight (1 AP): hepsini aynı aktivasyonda yap.' },
    { id: 'malocator', ad: 'Arbites Malocator', tr: 'Delil uzmanı', rol: 'Bir düşmanı bütün takıma açık hedef yapar', apl: 2, mv: 6, sv: 4, w: 8,
      silah: [...shotgun(), cop()],
      yet: [{ id: 'acute', ad: 'Acute Focus', tr: 'Keskin dikkat', k: 'Taramayı, işaretçiyi veya görev aksiyonunu 1 AP ucuza yapar.', m: ['aktif'], t: 'Her aktivasyonunda bir kez Pick Up Marker, Place Marker, Veriscant veya bir görev aksiyonunu 1 AP eksiğine yapar.' }],
      aks: [{ id: 'veriscant', ad: 'Veriscant', tr: 'Tara', ap: 1, k: 'Seçtiğin düşmana karşı takım Lethal 5+ ve Severe.', m: ['aktif', 'ates', 'dovus', 'karsi'], t: 'Gördüğün bir düşmanı seç. Bu modelin sonraki aktivasyonuna, düşmesine veya aksiyonu yeniden yapmasına kadar bütün takım o düşmana karşı **Lethal 5+** (5 de kritik) ve **Severe** kazanır. Dibinde düşman varken yapılamaz.' }],
      ip: 'Turun ilk oynatacağın modellerinden biri olsun. Acute Focus sayesinde Veriscant bedavaya gelir.' },
    { id: 'marksman', ad: 'Arbites Marksman', tr: 'Keskin nişancı', rol: 'Uzak menzil', apl: 2, mv: 6, sv: 4, w: 8,
      silah: [W('', 'r', 'Executioner shotgun (concealed)', 'gizli ilk atış', 4, 2, 4, 0, 'Devastating 4, Heavy, Silent, Concealed Position*'), W('', 'r', 'Executioner shotgun (mobile)', 'yürüyerek atış', 4, 3, 4, 4), W('', 'r', 'Executioner shotgun (stationary)', 'durarak atış', 4, 2, 4, 0, 'Devastating 4, Heavy'), cop()],
      yet: [], aks: [{ id: 'optics', ad: 'Optics', tr: 'Dürbün', ap: 1, k: 'Durarak atışında 5 de kritik, düşman perdelenmez.', m: ['aktif', 'ates'], t: 'Bir sonraki aktivasyonunun başına kadar:\n- concealed ve stationary profilleri **Lethal 5+** kazanır.\n- Bu silahla ateş ederken düşmanlar perdelenmiş sayılmaz.\n\nDibinde düşman varken yapılamaz.' }],
      ip: 'Optics, sonra durarak ateş: her 5 ve 6, bloklansa bile 4 hasar. Kritik hasarı 0 yazıyor çünkü hasarı Devastating veriyor.' },
    { id: 'revelatum', ad: 'Arbites Revelatum', tr: 'Gözcü', rol: 'Önden gider, hedef gösterir', apl: 2, mv: 6, sv: 4, w: 8,
      silah: [W('', 'r', 'Scoped shotpistol (short range)', 'dürbünlü tabanca, yakın', 4, 3, 3, 3, 'Range 8", Lethal 5+'), W('', 'r', 'Scoped shotpistol (long range)', 'dürbünlü tabanca, uzak', 4, 3, 3, 3), cop()],
      yet: [{ id: 'first', ad: 'First in the Field', tr: 'İlk sahaya çıkan', k: '1. tur başında bedava yürüyüş.', m: ['tur'], kez: { t: 'savas', n: 1 }, t: 'STRATEGIC GAMBIT, yalnızca 1. turda. Tamamen drop zone\'undaysa hemen bedava Reposition yapar.' }],
      aks: [{ id: 'spot', ad: 'Spot', tr: 'Hedef göster', ap: 1, k: 'Takım o düşmanı hafif siper arkasında bile vurur.', m: ['aktif', 'ates'], t: '8" içinde gördüğün bir düşmanı seç. Tur sonuna kadar takımın ona ateş ederken silahlar **Seek Light** kazanır (hafif arazinin arkasına saklanamaz) ve o düşman perdelenemez. Dibinde düşman varken yapılamaz.' }],
      ip: 'Rakip hafif siper arkasında Conceal ile bekliyorsa önce Spot, sonra bütün takım ateş.' },
    { id: 'gunner', ad: 'Arbites Gunner', tr: 'Ağır silahçı', rol: 'Takımın ateş gücü', cok: 2, farkli: 1, apl: 2, mv: 6, sv: 4, w: 8,
      grup: [{ ad: 'Ağır silah', sec: [['launcher', 'Grenade launcher'], ['stubber', 'Heavy stubber'], ['webber', 'Webber']] }],
      silah: [W('launcher', 'r', 'Grenade launcher', 'bomba atar', 5, 4, 4, 5, 'Piercing 1'), W('stubber', 'r', 'Heavy stubber (focused)', 'makineli, tek hedef', 5, 4, 4, 5, 'Heavy (Dash only)'), W('stubber', 'r', 'Heavy stubber (sweeping)', 'makineli, tarama', 4, 4, 4, 5, 'Heavy (Dash only), Torrent 1"'), W('webber', 'r', 'Webber', 'ağ atar', 4, 3, 4, 5, 'Range 12", Severe, Stun'), cop()],
      yet: [], ip: 'Zırhlıya grenade launcher. Webber neredeyse her atışta 1 APL düşürür (Severe + Stun).' },
    { id: 'subductor', ad: 'Arbites Subductor', tr: 'Kalkanlı polis', rol: 'Ön safta duvar', cok: 4, apl: 2, mv: 6, sv: 3, w: 8, yarasiz: 'm',
      silah: [W('', 'r', 'Shotpistol', 'saçmalı tabanca', 4, 4, 3, 3, 'Range 8"'), W('', 'm', 'Shock maul & assault shield', 'şok topuzu ve kalkan', 4, 4, 4, 4, 'Shock, Repress*')],
      yet: [{ id: 'stubborn', ad: 'Stubborn Subjugator', tr: 'İnatçı', k: 'Yakın dövüş isabeti hiç bozulmaz.', m: ['dovus', 'karsi'], t: 'Yakın dövüş silahlarının isabetindeki değişiklikleri yok sayabilirsin, yaralı olsa bile 4+ kalır.' }],
      ip: 'Görev işaretçisine ikisini yan yana dik. Karşılık verirken ilk zarı sen oynarsın: önce 2 zar birden blokla.' },
    { id: 'vigilant', ad: 'Arbites Vigilant', tr: 'Pompalı polis', rol: 'Dip dibe bile ateş eder', cok: 10, apl: 2, mv: 6, sv: 4, w: 8,
      silah: [...shotgun(), cop()],
      yet: [{ id: 'cqv', ad: 'Close Quarters Vigilance', tr: 'Yakın mesafe tetiği', k: 'Dibinde düşman varken ateş edebilir.', m: ['ates'], t: 'Dibinde düşman varken Shoot yapabilir (Guard hariç). Şart: o aktivasyonda Charge yapmamış olmalı. Counteract\'ta da yapabilir. Ateş ettikten sonra Charge yapması serbesttir.' }],
      ip: 'Biri sana hücum ettiyse coplaşma, yüzüne ateş et: karşılık veremez.' },
    { id: 'vox', ad: 'Arbites Vox-Signifier', tr: 'Telsizci', rol: 'Bir dosta ek aksiyon verir', apl: 2, mv: 6, sv: 4, w: 8,
      silah: [...shotgun(), cop()],
      yet: [], aks: [{ id: 'signal', ad: 'Signal', tr: 'Emir ilet', ap: 1, k: 'Gördüğün bir dostun 3 aksiyonu olur.', m: ['aktif'], t: 'SUPPORT. Gördüğün başka bir dostun APL\'si, onun sonraki aktivasyonunun sonuna kadar 1 artar. Dibinde düşman varken yapılamaz.' }],
      ip: 'Marksman, Gunner veya Castigator\'dan önce oynat; ek aksiyonu onlara ver.' },
  ],
});

// Ana ekrandaki sıra
const sira = ['deathwatch', 'angels', 'exaction', 'legion', 'nobz', 'plague'];
KT.takimlar.sort((a, b) => sira.indexOf(a.id) - sira.indexOf(b.id));
}
