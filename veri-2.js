// Plague Marines ve Legion of the Damned
{
const W = KT.W;

/* =============== PLAGUE MARINES =============== */
KT.takimlar.push({
  id: 'plague', ad: 'Plague Marines', tr: 'Zehir saçan, yavaş ve çok dayanıklı', renk: '#6a3a66', vurgu: '#d6b3d2', guncel: 'Ekim 2026',
  arketip: 'Security, Seek & Destroy', sayi: 6, savas: '6 model, yavaş, ölmez, zehirler', chaos: 1,
  nasil: [
    'Yavaşsın (Move 5") ama zor ölürsün. İlk turdan itibaren görev işaretçilerine doğru yürü ve orada dur.',
    'Oyunun kalbi zehir: önce Poison token\'ı bulaştır, sonra o düşmana yüklen. Zehirli düşmana birçok silahın +1 hasar verir.',
    'Ploy\'ların çoğu 3" ve 7" ile çalışır. Düşmana yakın durmak senin lehine.',
    'Rakip zehirli bir modelini oynatmaya başladığında zehir hasarını hatırlat: 1 can (Poison Vents ile D3).',
  ],
  karsi: [
    'Uzak dur ve uzaktan vur. En güçlü oldukları yer 3" ile 7" arası.',
    'Yavaşlar: görevlerde onlardan hızlı davran, uzak köşelere koş.',
    'Az ama yüksek hasar veren silah kullan. 3 ve üstü hasarları zar atıp 1 azaltabiliyorlar.',
    'Zehirli modelini oynatmaya başlayınca hasar alır. Canı 1 kalan zehirli modelin oynatıldığı an düşer!',
  ],
  kural: [
    { id: 'astartes', ad: 'Astartes', tr: 'Space Marine', k: 'Bir aktivasyonda 2 kez ateş et veya 2 kez dövüş. Conceal\'dayken de Counteract yap.', m: ['ates', 'dovus', 'counter'],
      t: `Her modelin aktivasyonunda iki Shoot **veya** iki Fight yapabilir.
- İki Shoot yapacaksan en az biri bolt pistol, boltgun veya PSYCHIC silahla olmalı.
- Aynı PSYCHIC ateşli silah bir aktivasyonda bir kez seçilir.

Emri ne olursa olsun Counteract yapabilir.` },
    { id: 'poison', ad: 'Poison', tr: 'Zehir', k: 'Zehirli düşman her oynatıldığında 1 hasar alır.', m: ['rakip', 'ates', 'dovus', 'karsi'],
      t: 'Poison yazan bir silah zarlarıyla hasar verirse hedef 1 Poison token\'ı alır. Bir modelde en fazla 1 token olur. Token savaş boyunca kalır ve o model **her oynatıldığında 1 hasar** alır. Kendi Plague Marine\'lerin zehirlenmez.',
      ip: 'Rakip bir modelini eline aldığında "zehir!" de. En kolay unutulan kural budur.' },
    { id: 'resilient', ad: 'Disgustingly Resilient', tr: 'İğrenç dayanıklılık', k: '3+ hasar veren her zar için zar at: 4+ gelirse 1 az hasar.', m: ['hedef', 'karsi', 'dovus', 'hasar'],
      t: 'Bir saldırı zarı modeline 3 veya daha fazla hasar verdiğinde 1 zar at. **4+** gelirse o hasar 1 azalır. Her zar için ayrı atılır.',
      ip: 'Bu bedavadır ve her seferinde geçerlidir. Hasarı candan düşmeden önce mutlaka at.' },
  ],
  strateji: [
    { id: 'contagion', ad: 'Contagion', tr: 'Bulaşıcı hastalık', k: 'Yakındaki zehirli düşmanlar yavaşlar, isabet etmeleri zorlaşır.', m: ['rakip', 'hedef', 'karsi', 'dovus'],
      t: `Bu tur boyunca şu düşmanların Move değeri 2" azalır, silah isabeti 1 zorlaşır (yaralılıkla üst üste binmez):
- Zehirli olan ve bir Plague Marine\'ine 3" içinde, birbirini gören düşmanlar.
- Zehirli olmasa da Icon Bearer\'a 3" içinde, birbirini gören düşmanlar.`,
      ip: 'Icon Bearer rakip sahadaysa bu ploy bedavadır.' },
    { id: 'lumbering', ad: 'Lumbering Death', tr: 'Ağır adımlar', k: 'Az hareket edersen seçtiğin sayıdaki zarları yeniden at.', m: ['ates', 'dovus', 'karsi'],
      t: 'Bu tur boyunca, o aktivasyonda 3"ten fazla hareket etmemiş modellerin ateş ederken ve dövüşürken **Ceaseless** kazanır (seçtiğin bir sayıyı gösteren zarları yeniden at). Karşılık verirken hareket şartı aranmaz.',
      ip: 'Yerine yerleştikten sonra her tur kullanılacak en sağlam ploy. Dash (3") yapıp yine yararlanabilirsin.' },
    { id: 'flies', ad: 'Cloud of Flies', tr: 'Sinek bulutu', k: 'İşaretçinin yanındaki modellerin uzaktan perdelenir.', m: ['hedef'],
      t: 'Sahaya 1 Cloud of Flies işaretçisi koy. Tamamen işaretçinin 1" içinde olan modellerine **3"ten uzaktan** ateş edildiğinde perdelenmiş sayılırlar (rakip 1 isabet kaybeder, kritikleri normale döner). Sonraki turun başında işaretçi kalkar.',
      ip: 'Açık alandaki görev işaretçisinin üstüne koy.' },
    { id: 'nurglings', ad: 'Nurglings', tr: 'Küçük yaratıklar', k: 'Bir düşmanın aksiyon puanını 1 düşür.', m: ['tur'],
      t: 'Bir Plague Marine\'ine 3" içindeki bir düşmanı, ya da 7" içindeki **zehirli** bir düşmanı seç. O düşmanın APL\'si bir sonraki aktivasyonunun sonuna kadar 1 azalır.',
      ip: 'Rakibin 3 APL\'li en güçlü modelini seç. Artık iki kez ateş edip yürüyemez.' },
  ],
  catisma: [
    { id: 'virulent', ad: 'Virulent Poison', tr: 'Azgın zehir', k: 'Yakındaki bir düşmanı bedava zehirle.', m: ['aktif', 'counter', 'ates', 'dovus'],
      t: 'Bir modelinin aktivasyonunda veya Counteract\'ında, bir aksiyondan önce veya sonra kullan. O modele 3" içindeki (görmesi gerekmez) ya da 7" içinde olup gördüğü bir düşman Poison token\'ı alır.',
      ip: 'Ateş etmeden önce kullan: Toxic silahların o düşmana hemen +1 hasar verir.' },
    { id: 'demise', ad: 'Poisonous Demise', tr: 'Zehirli son', k: 'Düşen modelin çevresini zehirler.', m: ['hasar'],
      t: 'Bir modelin saf dışı kaldığında, sahadan kaldırılmadan önce kullan. Onu gören ve 3" içindeki her düşman Poison token\'ı alır. Zaten zehirli olanlar (bu aksiyonda zehirlenmiş olsa bile) token yerine 1 hasar alır.' },
    { id: 'sickening', ad: 'Sickening Resilience', tr: 'Mide bulandıran direnç', k: 'Zar atmadan her hasarı 1 azalt.', m: ['hedef', 'karsi', 'dovus', 'hasar'],
      t: 'Bir saldırı zarı modeline hasar verdiğinde kullan. Aktivasyonun (veya Counteract\'ın) sonuna kadar o model için Disgustingly Resilient zarı atmazsın, hasar **her seferinde** 1 azalır (en az 2 hasar kalır).',
      ip: 'Rakip aynı modele iki kez saldıracaksa ilk hasarda kullan, ikisinde de işler.' },
    { id: 'rot', ad: 'Curse of Rot', tr: 'Çürüme laneti', k: 'Rakibin attığı her 3 ona 1 hasar verir ve boşa gider.', m: ['ates', 'dovus'],
      t: '3" içindeki bir düşmana (zehirliyse 7" içindeki) ateş ederken veya onunla dövüşürken, rakip zarlarını attıktan sonra kullan. Attığı her **3** için o düşman 1 hasar alır; o zar başarı sayılmaz ve yeniden atılamaz.',
      ip: 'Zırhı veya isabeti 3+ olan rakiplerde çok etkili: 3\'leri başarı olmaktan çıkar. Önce rakibin zarına bak, sonra karar ver.' },
  ],
  ekipman: [
    { id: 'bells', ad: 'Plague Bells', tr: 'Veba çanları', k: 'Yaralı modellerin güç kaybetmez.', m: ['hasar', 'ates', 'dovus', 'karsi', 'aktif'], yarasiz: 1,
      t: 'Bütün savaş boyunca yaralı olmanın cezalarını yok say: Move azalmaz, silah isabetin zorlaşmaz.' },
    { id: 'blight', ad: 'Blight Grenades', tr: 'Veba bombaları', k: 'Takım toplam 2 zehirli bomba atabilir.', m: ['ates'], kez: { t: 'savas', n: 2 },
      t: 'Modellerin savaş boyunca toplam 2 kez blight grenade kullanabilir: 4 zar at, 4 ve üstü isabet. Normal 2, kritik 4 hasar. En fazla 6" uzağa. Hedefin 2" çevresini de vurur (Blast), siper işe yaramaz (Saturate), kritiğin yoksa 1 isabetin kritik olur (Severe), hasar alanı zehirler (Poison). Bombardier zaten sınırsız atar, bu hakkı harcamaz.' },
    { id: 'rounds', ad: 'Plague Rounds', tr: 'Vebalı mermiler', k: 'Boltgun ve bolt pistol\'lar Poison ve Severe kazanır.', m: ['ates'],
      t: 'Bütün boltgun ve bolt pistol\'ların **Poison** (hasar verirse zehirler) ve **Severe** (kritiğin yoksa 1 normal isabet kritik olur) kazanır.', ip: 'Uzaktan zehir bulaştırmanın en kolay yolu. İlk alacağın ekipman olsun.' },
    { id: 'vents', ad: 'Poison Vents', tr: 'Zehir bacaları', k: 'Yakınında oynatılan düşman daha çok zarar görür.', m: ['rakip'],
      t: 'Bir düşman, Plague Marine\'lerinden birine 3" içindeyken oynatılırsa:\n- Zehirli değilse D3 at: 3 gelirse zehirlenir.\n- Zehirliyse zehirden 1 yerine **D3 hasar** alır.' },
  ],
  kadroKural: '1 Champion ve 5 farklı model. Her modelden yalnızca 1 tane.',
  hazir: ['champion', 'bombardier', 'fighter', 'heavy', 'icon', 'caster'],
  modeller: [
    { id: 'champion', ad: 'Plague Marine Champion', tr: 'Komutan', rol: 'Kendini iyileştiren dövüşçü lider', lider: 1, apl: 3, mv: 5, sv: 3, w: 15,
      silah: [W('', 'r', 'Plasma pistol (standard)', 'plazma tabanca, güvenli atış', 4, 3, 3, 5, 'Range 8", Piercing 1'), W('', 'r', 'Plasma pistol (supercharge)', 'plazma tabanca, aşırı yükleme', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'), W('', 'm', 'Plague sword', 'veba kılıcı', 5, 3, 4, 5, 'Severe, Poison*, Toxic*')],
      yet: [{ id: 'blessing', ad: 'Grandfather\'s Blessing', tr: 'Büyükbabanın lütfu', k: 'Yakındaki zehirli düşman can kaybettikçe iyileşir.', m: ['rakip', 'ates', 'dovus', 'hasar'], t: 'Zehirli bir düşman bu modele 7" içindeyken can kaybederse bu model de o kadar can geri kazanır. Turda en fazla 3 can ve yalnızca ayaktaysa.' }],
      ip: 'İki plazma atışı yapamaz (en az biri bolt veya psişik olmalı). Bir plazma, sonra hücum daha iyidir.' },
    { id: 'bombardier', ad: 'Plague Marine Bombardier', tr: 'Bombacı', rol: 'Sınırsız zehirli bomba', apl: 3, mv: 5, sv: 3, w: 14, bomba: { blight: 3, krak: 3 },
      silah: [W('', 'r', 'Boltgun', 'tüfek', 4, 3, 3, 4), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [{ id: 'grenadier', ad: 'Grenadier', tr: 'Bomba uzmanı', k: 'Blight ve krak bombasını sınırsız ve daha isabetli atar.', m: ['ates'], t: 'Blight ve krak bombalarını ekipman almadan, sayı sınırı olmadan kullanır; isabeti 3+ olur. Attığı blight bombaları **Toxic** kazanır: hedef zaten zehirliyse +1 hasar.' }],
      ip: 'Aynı sırada bir blight bombası at, bir de boltgun ile ateş et. Bomba, dip dibe duran grubu tek atışta zehirler.' },
    { id: 'fighter', ad: 'Plague Marine Fighter', tr: 'Dövüşçü', rol: 'Gürzle çevresini biçer', apl: 3, mv: 5, sv: 3, w: 14,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'm', 'Flail of Corruption', 'zincirli gürz', 5, 3, 4, 5, 'Brutal, Severe, Shock, Poison*')],
      yet: [], aks: [{ id: 'flail', ad: 'Flail', tr: 'Savur', ap: 1, k: '2" çevresindeki herkese D3+2 hasar.', m: ['dovus', 'aktif'], t: 'Bu modelin gördüğü, 2" içindeki **diğer herkes** (kendi modellerin dâhil) D3+2 hasar alır. Her biri için ayrı zar at; D3 sonucu 3 ise o düşman zehirlenir. Fight aksiyonu sayılır, yani bir Fight ve bir Flail yapabilirsin. Conceal emrindeyken yapılamaz.' }],
      ip: 'İki veya daha fazla düşmanın arasına girince Flail kullan: zar kapışması ve karşılık yok, hasar garanti.' },
    { id: 'heavy', ad: 'Plague Marine Heavy Gunner', tr: 'Veba püskürtücü', rol: 'Yakındaki grubu zehirler', apl: 3, mv: 5, sv: 3, w: 14,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'r', 'Plague spewer', 'veba püskürtücü', 5, 2, 3, 3, 'Range 7", Saturate, Severe, Torrent 2", Poison*'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Önce plague spewer ile grubu zehirle, sonra bolt pistol ile bitir.' },
    { id: 'icon', ad: 'Plague Marine Icon Bearer', tr: 'Sancaktar', rol: 'İşaretçi kapma uzmanı', apl: 3, mv: 5, sv: 3, w: 14,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'm', 'Plague knife', 'veba bıçağı', 5, 3, 3, 4, 'Severe, Poison*')],
      yet: [
        { id: 'iconb', ad: 'Icon Bearer', tr: 'Sancak', k: 'İşaretçi kontrolünde APL\'si 1 fazla sayılır.', m: ['aktif'], t: 'Bir işaretçiyi kimin kontrol ettiğine bakarken bu modelin APL\'si 1 fazla sayılır (3 yerine 4). Aksiyon sayısı değişmez.' },
        { id: 'iconc', ad: 'Icon of Contagion', tr: 'Bulaşma sancağı', k: 'Rakip sahadaysa Contagion bedava.', m: ['tur'], t: 'Bu model rakip sahadayken Contagion ploy\'u 0 CP\'dir.' }],
      ip: 'Orta işaretçiye yürüt ve orada tut.' },
    { id: 'caster', ad: 'Malignant Plaguecaster', tr: 'Büyücü', rol: 'Uzaktan zehir ve iyileştirme', apl: 3, mv: 5, sv: 3, w: 14,
      silah: [W('', 'r', 'Entropy', 'çürütme büyüsü', 4, 3, 3, 7, 'PSYCHIC, Range 7", Saturate, Severe, Poison*'), W('', 'r', 'Plague wind', 'veba rüzgârı', 6, 3, 2, 3, 'PSYCHIC, Saturate, Severe, Torrent 1", Poison*'), W('', 'm', 'Corrupted staff', 'çürük asa', 4, 3, 3, 4, 'PSYCHIC, Severe, Shock, Stun, Poison*')],
      yet: [], aks: [
        { id: 'miasma', ad: 'Poisonous Miasma', tr: 'Zehirli sis', ap: 1, k: 'Bir düşmanı zar atmadan zehirle.', m: ['aktif'], t: 'PSYCHIC. 7" içinde gördüğün bir düşman veya geçerli hedefin olan bir düşman Poison token\'ı alır. Zaten zehirliyse 3 hasar alır. Dibinde düşman varken yapılamaz.' },
        { id: 'vitality', ad: 'Putrescent Vitality', tr: 'Çürük can', ap: 1, k: 'Yakındaki bir dostu iyileştir.', m: ['aktif', 'hasar'], kez: { t: 'tur', n: 1 }, t: 'PSYCHIC. 3" içinde gördüğün bir dostunu seç ve 2 zar at. Toplam 7 ise 7 can, değilse yüksek olan zar kadar can geri kazanır. Turda bir kez, dibinde düşman yokken.' }],
      ip: 'Entropy\'nin kritiği 7 hasar ve Severe ile bir kritik neredeyse garanti. Zehirli hedefe Miasma, zar atmadan 3 hasar.' },
    { id: 'warrior', ad: 'Plague Marine Warrior', tr: 'Er', rol: 'Ateşe karşı en dayanıklısı', apl: 3, mv: 5, sv: 3, w: 14,
      silah: [W('', 'r', 'Boltgun', 'tüfek', 4, 3, 3, 4, 'Toxic*'), W('', 'm', 'Plague knife', 'veba bıçağı', 4, 3, 3, 4, 'Severe, Poison*')],
      yet: [{ id: 'repulsive', ad: 'Repulsive Fortitude', tr: 'İğrenç metanet', k: 'Savunma zarlarında 5 de kritik.', m: ['hedef'], t: 'Bu modele ateş edilirken savunma zarlarında 5 ve 6 kritik başarı sayılır.' }],
      ip: 'Zehirli hedefe iki boltgun atışı: her isabet 4, her kritik 5 hasar.' },
  ],
});

/* =============== LEGION OF THE DAMNED =============== */
KT.takimlar.push({
  id: 'legion', ad: 'Legion of the Damned', tr: 'Sahaya sonradan beliren alevli hayaletler', renk: '#b23a0e', vurgu: '#ffc9a3', guncel: 'Aralık 2026',
  arketip: 'Seek & Destroy, Security', sayi: 8, savas: '8 model, her tur güçlenir', imperium: 1,
  nasil: [
    'Oyuna 2 modelle başlarsın, her tur 2 model daha belirir. 3. turda herkes sahadadır.',
    'Her tur güçlenirsin (Pyromortis). 1. turda sakin ol, 3. ve 4. turda bastır.',
    'Yedektekiler ancak sahadaki bütün modellerin oynadıktan sonra belirir. Yani rakibin çoğu hamlesini görmüş olursun.',
    'Belirme işaretçilerini rakibi şaşırtmak için değil, oyun boyu baskı kurmak istediğin yere koy.',
  ],
  karsi: [
    'İlk iki turda azlar ve zayıflar. O sırada öne geç: puan topla, sahadakileri düşür.',
    'Belirme işaretçilerinin yanına sokul. İşaretçinin çevresini kalabalık tutarsan belirecek yer bulmaları zorlaşır.',
    '4. turda düşman düşürürlerse kendileri de yok olabilir. Zayıf modellerini önden sür.',
    'Hepsi Imperium: Deathwatch\'un Suffer Not the Alien ploy\'u işlemez.',
  ],
  kural: [
    { id: 'arrive', ad: 'Arrive in Time of Need', tr: 'Darda belirmek', k: 'Sahaya 2 modelle başla, 1., 2. ve 3. turda 2\'şer model belirsin.', m: ['tur', 'aktif'],
      t: `**Kurulumda:** Sergeant ve bir model daha normal dizilir. Kalan herkes yedekte, sahanın kenarında bekler.

**1., 2. ve 3. turun başında (STRATEGIC GAMBIT):** 2 Manifestation işaretçisi koy. İşaretçiler drop zone\'undan en fazla şu kadar uzakta olabilir: 1. tur 2", 2. tur 4", 3. tur 6".

**Belirme:** Sahada oynatabileceğin model kalmayınca yedekten birini oynat ve şuralardan birine koy:
- İşaretçinin dibine (1") ve tamamen yukarıdaki mesafenin içine. Kullandığın işaretçi kalkar.
- Ya da tamamen drop zone\'una. Bu durumda da işaretçilerden birini kaldır.

Drop zone dışına veya düşmanın dibine geldiyse emri **Engage** olmak zorunda, yoksa sen seçersin. Belirmek Reposition sayılır ve AP harcar, sonra kalan aksiyonlarına devam eder.

Turda en fazla 2 model belirir. Sonra yedekte kalanlar o tur oynamış sayılır.` },
    { id: 'pyro', ad: 'Pyromortis', tr: 'Alev seviyesi', k: 'Seviyen tur sayısına eşit. Her seviye yeni güç verir.', m: ['tur', 'ates', 'dovus', 'karsi', 'counter', 'aktif'],
      t: `Her modelin seviyesi tur sayısına eşittir (en fazla 4). Sergeant hep 1 seviye öndedir. Bir model tur sayısının en fazla 1 üstünde olabilir. Güçler birikir:
- **Seviye 1:** Ek güç yok, APL 2.
- **Seviye 2:** APL 3 olur. Conceal emrindeyken de Counteract yapar.
- **Seviye 3:** Bir aktivasyonda iki Shoot veya iki Fight yapar. İki Shoot\'ta en az biri bolt pistol veya boltgun olmalı.
- **Seviye 4:** Bütün silahları +1 normal ve +1 kritik hasar verir. **Ama** bir aktivasyonda veya Counteract\'ta düşman düşürdüyse, düşürdüğü her düşman için D3 atar. Biri bile 1 gelirse: gördüğü, 2" içindeki her düşmana D3 psişik hasar verir ve **kendisi yok olur**.`,
      ip: 'Uygulama seviyeyi ve silah hasarını tura göre kendisi hesaplar.' },
  ],
  strateji: [
    { id: 'bolts', ad: 'Damnation Bolts', tr: 'Lanetli mermiler', k: 'Bolt pistol ve boltgun\'ların Lethal 5+ kazanır.', m: ['ates'],
      t: 'Bu tur boyunca bolt pistol veya boltgun ile ateş eden modelinin Pyromortis seviyesi, hedefin APL\'sine eşit veya ondan yüksekse silahı **Lethal 5+** kazanır.',
      ip: '2. turda APL\'si 2 olanlara, 3. turda herkese karşı işler.' },
    { id: 'malice', ad: 'Burning Malice', tr: 'Yakan kin', k: 'Az isabet ettiysen 1 zarını yeniden at. Hakkın tur sayısı kadar.', m: ['ates', 'dovus'],
      t: 'Tur sayısı kadar Malice puanı al (en fazla 4). Bu tur ateş ederken veya dövüşürken, isabet sayın o modelin Pyromortis seviyesinden **azsa** 1 Malice puanı harcayıp 1 saldırı zarını yeniden atabilirsin. Kalan puanlar tur sonunda silinir.' },
    { id: 'undying', ad: 'Undying Revenants', tr: 'Ölümsüz hayaletler', k: 'Bir modelin Pyromortis seviyesi kadar can kazanır.', m: ['tur', 'hasar'],
      t: 'Bir modelini seç: hemen Pyromortis seviyesi kadar (en fazla 4) kaybettiği canı geri kazanır.' },
    { id: 'might', ad: 'Supernatural Might', tr: 'Doğaüstü güç', k: 'Dövüşe girince 1 zar fazla at.', m: ['dovus'],
      t: 'Bu tur boyunca sen dövüşe girdiğinde yakın dövüş silahların 1 zar fazla atar (en fazla 5). Karşılık verirken işlemez.', ip: 'Blazing blade ve Chainsword zaten 5 zar atar, onlara faydası yok. Spectral weapons kullananlar için.' },
  ],
  catisma: [
    { id: 'fear', ad: 'Strike Fear', tr: 'Korku sal', k: 'Düşman düşürünce yanındaki 1 AP kaybeder.', m: ['ates', 'dovus', 'karsi'],
      t: 'Bir modelin düşman düşürdüğünde kullan. Düşen düşmanın gördüğü (veya onu gören), 3" içindeki başka bir düşmanın APL\'si sonraki aktivasyonunun sonuna kadar 1 azalır.' },
    { id: 'martyrs', ad: 'Eternal Martyrs', tr: 'Ebedî şehitler', k: 'Kendine D3, çevrendeki düşmanlara D3 hasar.', m: ['aktif'],
      t: 'Engage emrindeki bir modelinin aktivasyonu biterken kullan (yok olma testinden kaldıysa olmaz, önce o test yapılır). Hem o model hem de onun gördüğü, 2" içindeki her düşman D3 psişik hasar alır; her biri için ayrı at.' },
    { id: 'forms', ad: 'Spectral Forms', tr: 'Hayalet beden', k: 'Bir hareketlik duvarların içinden geç.', m: ['aktif'],
      t: 'Modelin kendi aktivasyonunda hareket ederken kullan. O aksiyon boyunca Move değeri 2" azalır ama arazinin içinden yokmuş gibi geçer. Yerleştirilebileceği bir yerde bitirmelidir.',
      ip: 'Duvarın arkasındaki düşmana hücum: Charge 6 + 2 eksi 2, yani 6" ve duvar yok.' },
    { id: 'wrath', ad: 'The Emperor\'s Wrath', tr: 'İmparator\'un gazabı', k: 'Kendi sahandaki düşmana karşı zarları yeniden at.', m: ['ates', 'dovus', 'karsi'],
      t: 'Saldırı zarlarını attıktan sonra kullan; hedef **senin sahanda** olmalı. O saldırı boyunca silahların **Ceaseless** kazanır (seçtiğin bir sayıyı gösteren zarları yeniden at). Modelin bu aktivasyonda belirdiyse onun yerine **Relentless** kazanır (istediğin bütün zarları yeniden at).' },
  ],
  ekipman: [
    { id: 'gheist', ad: 'Gheist Shells', tr: 'Hayalet mermiler', k: 'Turda bir kez, bir bolt atışı güçlenir.', m: ['ates'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, bolt pistol veya boltgun ile ateş ederken kullan. O aksiyon boyunca silah **Saturate** (siper hakkı yok) ve **1" Devastating 1** (her kritik, hedefe ve 1" çevresindekilere 1 hasar) kazanır.' },
    { id: 'tarot', ad: 'Imperial Tarot Scryer', tr: 'Kehanet kartları', k: 'Tur başında zar at, şansın varsa 1 CP kazan.', m: ['tur'], kez: { t: 'tur', n: 1 },
      t: 'Her turun başında 3 zar at. En az ikisi aynıysa 1 CP kazan. Üçü de aynı geldiyse veya bu yolla toplam 2 CP kazandıysan ekipman savaşın kalanında çalışmaz.' },
    { id: 'seals', ad: 'Seals of Execration', tr: 'Lanet mühürleri', k: 'Turda bir kez, 2 ıskan varsa 1\'i isabet olur.', m: ['ates', 'dovus', 'karsi'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, ateş ederken, dövüşürken veya karşılık verirken 2 veya daha fazla ıskan varsa birini çöpe atıp bir diğerini normal isabet sayabilirsin.' },
    { id: 'ghostly', ad: 'Ghostly Flames', tr: 'Hayalet alevler', k: 'Turda bir kez, sana hücum eden D3 hasar alır.', m: ['rakip', 'karsi'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, bir düşman Charge aksiyonunu senin modelinin dibinde bitirdiğinde kullan: o düşman D3 hasar alır.' },
  ],
  kadroKural: '1 Sergeant ve 7 model. Spectral Legionnaire dışında her modelden yalnızca 1 tane.',
  hazir: ['sergeant', 'gunner', 'ancient', 'incinerator', 'spectral', 'spectral', 'spectral', 'spectral'],
  isaret: [{ id: 'yedek', ad: 'Yedekte' }],
  modeller: [
    { id: 'sergeant', ad: 'Legionnaire Sergeant', tr: 'Komutan', rol: 'Hep 1 seviye önde', lider: 1, apl: 2, mv: 6, sv: 3, w: 13, piro: 1,
      grup: [{ ad: 'Silah takımı', sec: [['blade', 'Bolt pistol + Blazing blade'], ['plasma', 'Plasma pistol + Chainsword']] }],
      silah: [W('blade', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('plasma', 'r', 'Plasma pistol (standard)', 'plazma tabanca, güvenli atış', 4, 3, 3, 5, 'Range 8", Piercing 1'), W('plasma', 'r', 'Plasma pistol (supercharge)', 'plazma tabanca, aşırı yükleme', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'), W('blade', 'm', 'Blazing blade', 'alevli kılıç', 5, 3, 4, 6, 'Lethal 5+'), W('plasma', 'm', 'Chainsword', 'zincirli kılıç', 5, 3, 4, 5)],
      yet: [
        { id: 'grasp', ad: 'Grasp of Reality', tr: 'Gerçekliğe tutunan', k: 'Pyromortis seviyesi 1 fazla. Counteract\'ta emir değiştirir.', m: ['counter'], t: 'Pyromortis seviyesi her zaman 1 fazladır (en fazla 4). Counteract yaparken önce emrini değiştirebilir.' },
        { id: 'halo', ad: 'Iron Halo', tr: 'Demir hale', k: 'Savaşta bir kez, bir normal hasarı tamamen yok say.', m: ['hedef', 'karsi', 'dovus', 'hasar'], kez: { t: 'savas', n: 1 }, t: 'Savaşta bir kez, bir saldırı zarı bu modele **normal** hasar verdiğinde o hasarı yok say. Kritik hasarda kullanılamaz.' }],
      ip: '1. turda bile APL 3. Erken turların yükünü o taşır.' },
    { id: 'gunner', ad: 'Legionnaire Gunner', tr: 'Ağır silahçı', rol: 'Zırhlı hedef avcısı', apl: 2, mv: 6, sv: 3, w: 12,
      grup: [{ ad: 'Ağır silah', sec: [['melta', 'Meltagun'], ['plasma', 'Plasma gun']] }],
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('melta', 'r', 'Meltagun', 'melta tüfeği, yakın mesafe', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2'), W('plasma', 'r', 'Plasma gun (standard)', 'plazma tüfeği, güvenli atış', 4, 3, 4, 6, 'Piercing 1'), W('plasma', 'r', 'Plasma gun (supercharge)', 'plazma tüfeği, aşırı yükleme', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'), W('', 'm', 'Spectral weapons', 'hayalet silahlar', 4, 3, 3, 4, 'Brutal')],
      yet: [], ip: 'Meltagun kritiği: anında 4, bloklanmazsa 3 daha, toplam 7 hasar.' },
    { id: 'ancient', ad: 'Legionnaire Ancient', tr: 'Sancaktar', rol: 'Bir dostu erken güçlendirir', apl: 2, mv: 6, sv: 3, w: 12,
      silah: [W('', 'r', 'Boltgun', 'tüfek', 4, 3, 3, 4), W('', 'm', 'Spectral weapons', 'hayalet silahlar', 4, 3, 3, 4, 'Brutal')],
      yet: [
        { id: 'vexilla', ad: 'Vexilla Mortis', tr: 'Ölüm sancağı', k: 'Turda bir kez, bir dostunun seviyesini 1 artır.', m: ['aktif'], kez: { t: 'tur', n: 1 }, t: 'Turda bir kez, bu modelin gördüğü, 6" içindeki bir dostunu oynatmaya başlarken (yedekten belirse bile) kullan. O modelin Pyromortis seviyesi tur sonuna kadar 1 artar (tur sayısının en fazla 1 üstü).' },
        { id: 'iconb', ad: 'Icon Bearer', tr: 'Sancak', k: 'İşaretçi kontrolünde APL\'si 1 fazla sayılır.', m: ['aktif'], t: 'Bir işaretçiyi kimin kontrol ettiğine bakarken bu modelin APL\'si 1 fazla sayılır. Aksiyon sayısı değişmez.' }],
      ip: '2. turda bir silahçını 3. seviyeye çıkar: hemen iki kez ateş eder.' },
    { id: 'incinerator', ad: 'Legionnaire Incinerator', tr: 'Alevci', rol: 'Belirip yakar', apl: 2, mv: 6, sv: 3, w: 12,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'r', 'Heavy flamer (standard)', 'geniş alev', 5, 2, 3, 3, 'Range 8", Heavy (Reposition only), Saturate, Torrent 2"'), W('', 'r', 'Heavy flamer (deluge)', 'yakın, siper arkasını yakan alev', 4, 2, 3, 3, 'Range 4", Heavy (Reposition only), Saturate, Seek Light, Torrent 0"'), W('', 'm', 'Spectral weapons', 'hayalet silahlar', 4, 3, 3, 4, 'Brutal')],
      yet: [{ id: 'vanguard', ad: 'Burning Vanguard', tr: 'Yanan öncü', k: 'Belirdiği tur alev silahında hareket kısıtı yok.', m: ['aktif', 'ates'], t: 'Bu model belirdiği aktivasyonda silahlarının Heavy kuralını yok sayar. Yani belirip Dash da yapsa ateş edebilir.' }],
      ip: 'İlk belirecekler arasına koyma; düşman yaklaştığında, 2. veya 3. turda belirsin.' },
    { id: 'spectral', ad: 'Spectral Legionnaire', tr: 'Hayalet er', rol: 'Takımın omurgası', cok: 7, apl: 2, mv: 6, sv: 3, w: 12,
      silah: [W('', 'r', 'Boltgun', 'tüfek', 4, 3, 3, 4), W('', 'm', 'Spectral weapons', 'hayalet silahlar', 4, 3, 3, 4, 'Brutal')],
      yet: [{ id: 'vengeance', ad: 'Flaming Vengeance', tr: 'Alevli intikam', k: 'Belirirken ek hareket veya +1 seviye.', m: ['aktif'], t: 'Bu model belirirken birini seç:\n- Belirmek Reposition değil Dash sayılır; yani ardından Reposition yapabilir.\n- Pyromortis seviyesi o aktivasyonun sonuna kadar 1 artar.' }],
      ip: 'Uzağa gitmesi gerekiyorsa Dash seçeneği, hemen ateş edecekse +1 seviye.' },
  ],
});
}
