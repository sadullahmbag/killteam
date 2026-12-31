// Deathwatch ve Angels of Death
{
/* W(s, g, ad, tr, atış, isabet, normal, kritik, kurallar): s = silah seçeneği anahtarı (boşsa hep var), g = r ateşli / m yakın */
const W = (s, g, ad, tr, a, h, n, c, k = '') => ({ s, g, ad, tr, a, h, n, c, k: k ? k.split(', ') : [] });
KT.W = W;

/* =============== DEATHWATCH =============== */
KT.takimlar.push({
  id: 'deathwatch', ad: 'Deathwatch', tr: 'Uzaylı avcısı seçkin Space Marine\'ler', renk: '#23272e', vurgu: '#8d99a6', guncel: 'Kasım 2026',
  arketip: 'Seek & Destroy, Security', sayi: 5, savas: '5 model, çok güçlü, çok esnek', imperium: 1,
  nasil: [
    'Sadece 5 modelin var. Her kayıp çok ağırdır; her modelin birkaç düşman düşürmesi gerekir.',
    'İlk iki turda sabırlı ol: Conceal ile güvenli yerlere yerleş, 3. ve 4. turda bastır.',
    'Counteract senin gizli silahın: her modelin bedava 2 aksiyon yapabilir, Conceal emrindeyken bile.',
    'Special Issue Ammunition\'ı her tur kullanmayı unutma. Bedava ve çok güçlü.',
  ],
  karsi: [
    'Az modelleri var. İki üç modelle tek hedefe yüklen, birini erken düşür.',
    'Modelleri oynamış olsa bile tehlikelidir: Counteract ile 2 aksiyon yaparlar. 2" yürüyüp ateş edebilecekleri yerden uzak dur.',
    'Grup hâlinde durma. Özel mermileriyle her silaha 1" Blast ekleyebilirler.',
    'Görevlerde kalabalıklığını kullan: beş model her yere yetişemez.',
  ],
  kural: [
    { id: 'veteran', ad: 'Veteran Astartes', tr: 'Kıdemli Space Marine', k: 'Bir aktivasyonda 2 kez ateş et veya 2 kez dövüş. Counteract\'ta bedava 2 aksiyon.', m: ['ates', 'dovus', 'counter'],
      t: `**Aktivasyonda:** Her modelin iki Shoot **veya** iki Fight yapabilir.
- Şu silahlardan biri iki atışta da kullanılıyorsa ikinci atış 1 AP fazla tutar: auxiliary grenade launcher, frag cannon, heavy plasma incinerator, infernus heavy bolter, plasma pistol, stalker bolt rifle.
- Melta bomb atışlardan birinde bile kullanıldıysa ikinci atış yine 1 AP fazla tutar.

**Counteract\'ta:** Emri ne olursa olsun yapabilirsin ve bir yerine **iki** farklı 1 AP\'lik aksiyon yaparsın. Aynı Counteract\'ta hem Shoot hem Fight olmaz.`,
      ip: 'Counteract\'ta en sık iş gören ikili: 2" yürü, ateş et. Unutma: Conceal emrindeki model Counteract\'ta da ateş edemez, önce Auspicator Tracking ile emrini değiştir.' },
    { id: 'sia', ad: 'Special Issue Ammunition', tr: 'Özel mermiler', k: 'Turda bir kez, bir atışa bedava ek güç kat.', m: ['ates'], kez: { t: 'tur', n: 1 },
      t: `Turda bir kez, bir modelin ateş ederken silahını seçtiğin anda kullan. O aksiyon boyunca silaha şunlardan birini ekle:
- **Blast 1"** (silahta Torrent varsa seçilemez)
- **Devastating 1**
- **Lethal 5+**
- **Piercing Crits 1**
- **Saturate**
- **Severe**

El bombalarında ve melta bomb\'da kullanılamaz.`,
      ip: 'Kısa rehber: düşmanlar dip dibeyse Blast, hedef siperdeyse Saturate, çok zar atan silahta Lethal 5+, tek bir kritiğe ihtiyacın varsa Severe.' },
  ],
  strateji: [
    { id: 'mission', ad: 'Mission Tactics', tr: 'Görev taktiği', k: 'Seçtiğin emirdeki düşmanlara karşı 1 zarını yeniden at.', m: ['ates', 'dovus', 'karsi'],
      t: 'Conceal veya Engage seç. Bu tur boyunca, o emirdeki bir düşmana ateş ederken, dövüşürken veya karşılık verirken silahların **Balanced** kazanır (1 zarı yeniden at).',
      ip: 'Çoğu zaman Engage seç: ateş edeceğin düşmanların çoğu o emirdedir.' },
    { id: 'vigil', ad: 'The Long Vigil', tr: 'Uzun nöbet', k: 'Kendi sahandayken 1 savunma zarını yeniden at.', m: ['hedef'],
      t: 'Bu tur boyunca, tamamen kendi sahanda (territory) olan bir modeline ateş edildiğinde savunma zarlarından 1 tanesini yeniden atabilirsin.',
      ip: '1. ve 2. turda, daha kendi yarındayken işe yarar.' },
    { id: 'shield', ad: 'The Shield that Slays', tr: 'Öldüren kalkan', k: 'Rakip sahadayken normal hasar 1 azalır.', m: ['hedef', 'karsi', 'dovus', 'hasar'],
      t: 'Bu tur boyunca, tamamen rakip sahada olan modellerine gelen **4 veya daha yüksek normal hasar** 1 azalır. Kritik hasara etkisi yoktur.',
      ip: '3. ve 4. turda, saldırıya geçtiğinde kullan. Demolisher\'ın Aggressive Force yeteneğiyle üst üste binmez.' },
    { id: 'nofear', ad: 'And They Shall Know No Fear', tr: 'Korku nedir bilmezler', k: 'Yaralı modellerin güç kaybetmez.', m: ['hasar', 'ates', 'dovus', 'karsi', 'aktif'], yarasiz: 1,
      t: 'Bu tur boyunca yaralı olmanın getirdiği cezaları yok say: Move azalmaz, silah isabetin zorlaşmaz.',
      ip: 'En az bir modelin canı yarının altındaysa kullan, yoksa boşa gider.' },
  ],
  catisma: [
    { id: 'suffer', ad: 'Suffer Not the Alien', tr: 'Uzaylıya aman verme', k: 'Uzaylıya karşı istediğin kadar zarını yeniden at.', m: ['ates', 'dovus', 'karsi'],
      t: `Saldırı zarlarını attıktan sonra kullan (ateş, dövüş veya karşılık). O saldırı boyunca:
- Rakip **Imperium** takımıysa: etkisi yok.
- Rakip **Chaos** takımıysa (Plague Marines): **Ceaseless**, seçtiğin bir sayıyı gösteren zarları yeniden at.
- Rakip ikisi de değilse (Nobz Mob): **Relentless**, istediğin bütün zarları yeniden at.`,
      ip: 'Bu altı takım içinde en çok Nobz Mob\'a karşı parlar. Angels of Death, Exaction Squad ve Legion of the Damned Imperium\'dur, onlara karşı işe yaramaz.' },
    { id: 'auspicator', ad: 'Auspicator Tracking', tr: 'Emir değiştir', k: 'Counteract yaparken modelin emrini değiştir.', m: ['counter'],
      t: 'Bir modelin Counteract yaparken, hiçbir aksiyon yapmadan önce kullan. Emrini Engage\'den Conceal\'a veya tersine çevirebilirsin.',
      ip: 'İki güzel kullanım: Conceal ile sokul, sonra Engage\'e geçip ateş et. Ya da ateş etmiş modeli Conceal\'a alıp siperde sakla.' },
    { id: 'auspex', ad: 'Advanced Auspex Scan', tr: 'Gelişmiş tarama', k: 'Bu atışta siper hakkı ve perde yok.', m: ['ates'],
      t: 'Modelin Shoot yaparken kullan. Aktivasyonun (veya Counteract\'ın) sonuna kadar ateşli silahları **Saturate** kazanır (rakip siper hakkını kullanamaz) ve düşmanlar perdelenmiş sayılmaz.',
      ip: 'İki kez ateş edecek modelle kullan: ikisinde de geçerlidir. Disruptor sahadaysa çoğu zaman bedavadır.' },
    { id: 'transhuman', ad: 'Transhuman Physiology', tr: 'İnsanüstü beden', k: '1 normal savunma zarını kritik say.', m: ['hedef'],
      t: 'Modeline ateş edilirken, savunma zarlarını attığın adımda kullan. Normal başarılarından 1 tanesini kritik başarı sayarsın. Kritik savunma, rakibin kritiğini tek başına durdurur.',
      ip: 'Rakip kritik attıysa ve sende sadece normal başarı varsa kullan.' },
  ],
  ekipman: [
    { id: 'digital', ad: 'Digital Weapons', tr: 'Gizli parmak silahları', k: 'Turda bir kez, dövüşün başında bedava 1 hasar.', m: ['dovus'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, bir modelin Fight yaparken zarlar atılmadan önce kullan: karşındaki düşman 1 hasar alır.',
      ip: 'Düşman 1 hasarla düşüyor veya yaralanıyorsa altın değerinde.' },
    { id: 'thrall', ad: 'Scrutavore Servo-Thrall', tr: 'Yardımcı kafatası', k: 'Turda bir kez, görev aksiyonu 1 AP ucuz.', m: ['aktif'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, bir modelin aktivasyonunda kullan: o aktivasyonda bir görev aksiyonunu 1 AP eksiğine yapar. Dibinde düşman olması bu görev aksiyonuna engel değildir.\n\nDibinde düşman varken yaptıysan, sonra ikiniz de zar atın: rakip kazanırsa bu ekipmanı savaşın geri kalanında kullanamazsın.',
      ip: 'Sadece 5 modelin olduğu için neredeyse her oyunda al. Bedava görev puanı demek.' },
    { id: 'cuffs', ad: 'Sanctus-V Bioscryer Cuffs', tr: 'Tıbbi bileklik', k: 'Her modelin, kendi sırasında bir kez can kazanır veya kötü bir etkiyi siler.', m: ['aktif', 'hasar'],
      t: 'Her modelin, kendi aktivasyonunda bir kez, bir aksiyondan önce veya sonra, dibinde düşman yoksa birini seçer:\n- D3 can geri kazan.\n- APL değişikliklerini kaldır.\n- Üstündeki şu token\'lardan birini kaldır: Neutron Fragment, Poison, Terrorchem. Hasarı daha işlemeden kaldırabilirsin.',
      ip: 'Plague Marines\'e karşı şart: zehri daha hasar vermeden silersin.' },
    { id: 'reserve', ad: 'Ammunition Reserve', tr: 'Yedek özel mermi', k: 'Savaşta bir kez, bir turda 2 atışa özel mermi.', m: ['ates'], kez: { t: 'savas', n: 1 },
      t: 'Savaşta bir kez, bir turda Special Issue Ammunition kuralını en fazla **iki** Shoot aksiyonunda kullanabilirsin. İkisinde farklı kural seçmelisin.',
      ip: '3. turdaki büyük saldırıya sakla.' },
  ],
  kadroKural: 'Listeden 5 farklı model seç. En fazla 1 Gravis zırhlı olabilir (Bombard, Breacher veya Horde-Slayer).',
  hazir: ['sergeant', 'aegis', 'gunner', 'headtaker', 'horde'],
  // Silik OP işareti: en az iki kaynağın önerdikleri (oyunun kendi tasarımcı notu, Goonhammer, Squad Games, Warhammer Guild)
  op: {
    cuffs: 'Rehberler bunu her oyunda alıyor. Beş modelin de kendi sırasında can toplar, aksiyon puanı kaybını siler.',
    thrall: 'Az modelli takımda ucuz görev aksiyonu oyun kazandırır.',
    'u-yardimci': 'Oyunun tasarımcıları Deathwatch\'u hayatta tutmak için özellikle sis bombasını öneriyor.',
    sergeant: 'Fazladan bir ekipman ve iki bedava ploy getirir. Boşa giden bir seçim değildir.',
    aegis: 'Takımın en zor düşen modeli. Neredeyse her kadroda önerilir.',
    gunner: 'Zırh delen plazması çoğu rakibe karşı iş görür.',
    mission: 'Rehberler neredeyse her tur kullanıyor.',
    transhuman: 'Her rakibe karşı işe yarar, model kurtarır.',
  },
  modeller: [
    { id: 'sergeant', ad: 'Watch Sergeant', tr: 'Komutan', rol: 'Dengeli lider, bedava ploy', apl: 3, mv: 6, sv: 3, w: 15,
      silah: [W('', 'r', 'Plasma pistol (standard)', 'plazma tabanca, güvenli atış', 4, 3, 3, 5, 'Range 8", Piercing 1'), W('', 'r', 'Plasma pistol (supercharge)', 'plazma tabanca, aşırı yükleme', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'), W('', 'm', 'Power weapon', 'enerji kılıcı', 5, 3, 4, 6, 'Lethal 5+')],
      yet: [
        { id: 'command1', ad: 'Strategic Command: Strategy ploy', tr: 'Bedava strateji ploy\'u', k: 'Savaşta bir kez, bir Strategy ploy 0 CP.', m: ['tur'], kez: { t: 'savas', n: 1 }, t: 'Bu model sahadaysa savaşta bir kez bir Deathwatch Strategy ploy\'unu 0 CP\'ye kullan.', ip: 'Ploy kartındaki "Bedava (0 CP)" düğmesine bas.' },
        { id: 'command2', ad: 'Strategic Command: Firefight ploy', tr: 'Bedava çatışma ploy\'u', k: 'Savaşta bir kez, bir Firefight ploy 0 CP.', m: ['ates', 'hedef', 'dovus', 'karsi', 'counter'], kez: { t: 'savas', n: 1 }, t: 'Bu model sahadaysa savaşta bir kez bir Deathwatch Firefight ploy\'unu 0 CP\'ye kullan. Command Re-roll buna dâhil değildir.' },
        { id: 'armoury', ad: 'Adaptable Armoury', tr: 'Ek ekipman', k: 'Kadrodaysa 4 yerine 5 ekipman alırsın.', m: [], t: 'Bu model kadrodaysa fazladan 1 ekipman seçebilirsin.' }],
      ip: 'Aşırı yüklemeyi can 15 iken rahat kullan. 1 veya 2 gelirse 2 ya da 4 hasar yersin, canın azken güvenli atışa dön.' },
    { id: 'aegis', ad: 'Aegis Veteran', tr: 'Kalkancı', rol: 'Yakın dövüşte duvar', apl: 3, mv: 6, sv: 2, w: 15,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'm', 'Power maul & storm shield', 'enerji topuzu ve kalkan', 5, 3, 4, 6, 'Shock, Shield*')],
      yet: [{ id: 'storm', ad: 'Storm Shield', tr: 'Fırtına kalkanı', k: 'Zırh delen silahlar (Piercing) ona karşı zayıflar.', m: ['hedef'], t: 'Bu modele ateş edilirken silahtaki Piercing değeri 1 azalır. Yani Piercing 1 hiç işlemez, Piercing 2 ise Piercing 1 sayılır.' }],
      ip: 'Zırhı 2+ olan tek modelin. Görev işaretçisinin üstüne dik, düşürmesi çok zordur.' },
    { id: 'blademaster', ad: 'Blademaster Veteran', tr: 'Kılıç ustası', rol: 'En iyi düellocu, kalabalık biçer', apl: 3, mv: 6, sv: 3, w: 15, yarasiz: 'm',
      silah: [W('', 'r', 'Special issue bolt pistol', 'özel tabanca', 4, 3, 3, 4, 'Range 8", Piercing 1'), W('', 'm', 'Xenophase blade (duel)', 'düello, tek rakibe', 5, 3, 4, 6, 'Brutal, Lethal 5+'), W('', 'm', 'Xenophase blade (phase sweep)', 'savurma, birden çok rakibe', 4, 3, 4, 6, 'Brutal, Lethal 5+, Phase Sweep*')],
      yet: [{ id: 'adaptive', ad: 'Adaptive Swordsmanship', tr: 'Uyarlanan kılıç', k: 'Dövüş başlarken, sıra beklemeden 1 blok yap.', m: ['dovus', 'karsi'], t: 'Kılıcının isabeti hiçbir etkiyle değişmez (yaralı olsa bile 3+ kalır). Dövüşürken veya karşılık verirken, sıra başlamadan önce 1 zarını kullanabilirsin; o zarla yalnızca **blok** yapılır.' }],
      ip: 'Tek düşman varsa düello, iki ve daha fazla düşman varsa savurma. Bedava ön blok ile rakibin kritiğini en baştan sil.' },
    { id: 'bombard', ad: 'Bombard Veteran', tr: 'Topçu', rol: 'Zırhlı hedef avcısı', apl: 3, mv: 5, sv: 3, w: 18, gravis: 1,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'r', 'Frag cannon (shell)', 'tek dolu mermi', 4, 3, 5, 7, 'Piercing 1, Rending'), W('', 'r', 'Frag cannon (shrapnel)', 'saçma, birkaç hedefe', 5, 3, 4, 5, 'Torrent 2"'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Tek mermiyle normal isabet bile 5 hasar. Canı 15 civarı elit modellere karşı en iyi seçimin.' },
    { id: 'breacher', ad: 'Breacher Veteran', tr: 'Gedik açıcı', rol: 'Her işe bir silah', apl: 3, mv: 5, sv: 3, w: 18, gravis: 1,
      silah: [W('', 'r', 'Auxiliary grenade launcher (frag)', 'bomba atar, patlama', 4, 3, 2, 4, 'Blast 2"'), W('', 'r', 'Auxiliary grenade launcher (krak)', 'bomba atar, zırh delici', 4, 3, 4, 5, 'Piercing 1'), W('', 'r', 'Hellstorm bolt rifle', 'ağır tüfek', 4, 3, 4, 5, 'Torrent 1"'), W('', 'r', 'Melta bomb', 'melta bombası', 4, 3, 5, 3, 'Range 3", Devastating 3, Heavy (Reposition only), Limited 1, Piercing 2'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Melta bomb\'da her kritik, bloklansa bile 3 hasar garanti; bloklanmazsa 3 daha. Menzili 3" olduğu için Reposition ile sokulup at.' },
    { id: 'demolisher', ad: 'Demolisher Veteran', tr: 'Çekiççi', rol: 'Tek vuruşta ezer', apl: 3, mv: 6, sv: 3, w: 15,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'm', 'Heavy thunder hammer', 'yıldırım çekici', 5, 4, 6, 7, 'Shock, Stun')],
      yet: [
        { id: 'assault', ad: 'Brutal Assault', tr: 'Vahşi saldırı', k: 'Kendi saldırdığında rakip sadece kritikle bloklar.', m: ['dovus'], t: 'Sen dövüşe girdiğinde (karşılık verirken değil) çekicin **Brutal** kazanır. Aynı aktivasyonda Charge yaptıysan **Ceaseless** da kazanır: seçtiğin bir sayıyı gösteren zarları yeniden at.' },
        { id: 'force', ad: 'Aggressive Force', tr: 'Hasarı savuştur', k: 'Dövüşte 3+ hasar 1 azalır.', m: ['dovus', 'karsi', 'hasar'], t: 'Dövüşürken veya karşılık verirken aldığı 3 ve üstü her normal veya kritik hasar 1 azalır. The Shield that Slays ile üst üste binmez.' }],
      ip: 'Hep hücumla gir. Hücumsuz dövüşte isabeti 4+ ve yeniden atması yok.' },
    { id: 'disruptor', ad: 'Disruptor Veteran', tr: 'Sinyal bozucu', rol: 'Rakibin sırasını bozar', apl: 3, mv: 7, sv: 3, w: 13,
      silah: [W('', 'r', 'Marksman bolt carbine', 'nişancı karabinası', 4, 3, 3, 4, 'Lethal 5+'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [
        { id: 'scrambler', ad: 'Advanced Omni-Scrambler', tr: 'Sinyal karıştırıcı', k: 'Tur başında bir düşmanı bekletirsin.', m: ['tur'], kez: { t: 'tur', n: 1 }, t: 'STRATEGIC GAMBIT. Bu modelin gördüğü veya 6" içindeki bir düşmanı seç ve 1 zar at. Rakip, zarda gelen **sayı kadar** başka modelini oynatmadan o düşmanı oynatamaz. Geriye yalnızca o kaldıysa oynatabilir.', ip: 'Rakibin en tehlikeli modeline kullan. O beklerken sen onu vur.' },
        { id: 'triangulation', ad: 'Auspex Triangulation', tr: 'Bedava tarama', k: 'Bu model hedefi görüyorsa Advanced Auspex Scan 0 CP.', m: ['ates'], t: 'Şu ikisi doğruysa Advanced Auspex Scan ploy\'u 0 CP\'dir:\n- Disruptor\'ın dibinde düşman yok.\n- Ateş edilen (ana) hedefi Disruptor görüyor.\n\nAteş edenin Disruptor olması gerekmez. Aynı aktivasyondaki ikinci atışın hedefini de görmüyorsa ploy o atışta işlemez.' }],
      ip: 'Her tur iki bedava şey yapar: bir düşmanı bekletir, bir atışı güçlendirir.' },
    { id: 'gunner', ad: 'Gunner Veteran', tr: 'Plazmacı', rol: 'Yüksek hasarlı atış', apl: 3, mv: 6, sv: 3, w: 15,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'r', 'Heavy plasma incinerator (standard)', 'ağır plazma, güvenli atış', 5, 3, 4, 6, 'Piercing 1'), W('', 'r', 'Heavy plasma incinerator (supercharge)', 'ağır plazma, aşırı yükleme', 5, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'İki kez plazma 3 AP tutar (1 + 2), yani o tur yürüyemezsin. Bir plazma, bir tabanca daha ucuzdur ve yürümeye yer bırakır.' },
    { id: 'headtaker', ad: 'Headtaker Veteran', tr: 'Suikastçı', rol: 'Gizlice sokulup biçer', apl: 3, mv: 7, sv: 3, w: 13,
      silah: [W('', 'r', 'Special issue bolt pistol', 'özel tabanca', 4, 3, 3, 4, 'Range 8", Piercing 1'), W('', 'm', 'Combat knives', 'çift bıçak', 5, 3, 4, 5)],
      yet: [
        { id: 'clandestine', ad: 'Clandestine Headtaker', tr: 'Pusucu', k: 'Conceal ile hücum eder; görülmeden geldiyse üst üste 2 vurur.', m: ['aktif', 'dovus'], t: 'Conceal emrindeyken Charge yapabilir. Aktivasyonun (veya Counteract\'ın) başında hedefi onu görmüyorduysa, o dövüşte ilk vuruşundan hemen sonra rakip oynamadan bir vuruş daha yapar.' },
        { id: 'grapnel', ad: 'Grav-chute and Grapnel Launcher', tr: 'Kanca ve paraşüt', k: 'Her tırmanış 2", iniş bedava.', m: ['aktif'], t: 'Tırmanırken yükseklik ne olursa olsun 2" harcar. İnerken dikey mesafe hiç sayılmaz.' }],
      ip: 'Duvar arkasında bekle, sonra görülmeden hücum et. Dövüşten sonra hâlâ Conceal\'dasın: siperdeysen kimse ateş edemez.' },
    { id: 'horde', ad: 'Horde-Slayer Veteran', tr: 'Kalabalık biçen', rol: 'Çok modelli takımlara karşı', apl: 3, mv: 5, sv: 3, w: 18, gravis: 1,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'r', 'Infernus heavy bolter (flame)', 'alev, siper dinlemez', 5, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'), W('', 'r', 'Infernus heavy bolter (focused bolt)', 'odaklı atış, tek hedef', 5, 3, 4, 5, 'Piercing Crits 1'), W('', 'r', 'Infernus heavy bolter (sweeping bolt)', 'tarayan atış', 4, 3, 4, 5, 'Piercing Crits 1, Torrent 1"'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Exaction Squad ve Nobz Mob\'un grot\'larına karşı al. Yakındaki gruba alev, uzaktaki tek hedefe odaklı atış.' },
    { id: 'marksman', ad: 'Marksman Veteran', tr: 'Keskin nişancı', rol: 'Uzun menzil', apl: 3, mv: 6, sv: 3, w: 15,
      silah: [W('', 'r', 'Stalker bolt rifle (mobile)', 'yürüyerek atış', 4, 3, 3, 4), W('', 'r', 'Stalker bolt rifle (heavy)', 'nişan alarak atış', 4, 2, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [{ id: 'vigilant', ad: 'Vigilant Marksman', tr: 'Tetikte', k: 'Her sahada Guard (nöbet) aksiyonu yapabilir.', m: ['aktif', 'rakip'], t: 'Kendi aktivasyonunda, hangi saha olursa olsun Guard aksiyonu yapabilir: nöbete geçer, bir düşman aksiyon bitirince araya girip bedava ateş eder veya dövüşür.\n\nKapalı alan (close quarters) kurallarıyla oynuyorsanız: turda bir kez, nöbette ateş ettikten sonra hemen bedava bir Guard daha yapabilir. Bunu yaparsa o tur Counteract yapamaz.' }],
      ip: 'Yüksek bir yere çıkar, nişan alarak ateş et. İki atış da stalker bolt rifle ise ikincisi 1 AP fazla tutar.' },
  ],
});

/* =============== ANGELS OF DEATH =============== */
KT.takimlar.push({
  id: 'angels', ad: 'Angels of Death', tr: 'Klasik Space Marine ekibi', renk: '#1d4793', vurgu: '#9db8e8', guncel: 'Ağustos 2026',
  arketip: 'Security, Seek & Destroy', sayi: 6, savas: '6 model, dayanıklı, kolay öğrenilir', imperium: 1,
  nasil: [
    'Öğrenmesi en kolay takım. İki Chapter Tactic seçersin, bütün takım o özellikleri kazanır.',
    'Tur başında Combat Doctrine kullan: ne yapacaksan (uzaktan ateş, yakından ateş, dövüş) onu seç.',
    'Her modelin iki kez ateş edebilir ama atışlardan en az biri adında "bolt" geçen silahla olmalı.',
    'Conceal emrindeki modellerin de Counteract yapabilir, unutma.',
  ],
  karsi: [
    'Zırhları 3+. Piercing\'li silahlar, krak bombası ve çok hasar veren dövüşçüler kullan.',
    'Sadece 6 modelleri var: tek modele yüklenip düşürmek, hepsini biraz yaralamaktan iyidir.',
    'Eliminator Sniper gizliyken ateş eder. Ona dibine kadar sokul veya arada duvar bırak.',
    'Oyun başında hangi iki Chapter Tactic\'i seçtiklerini sor, planını ona göre yap.',
  ],
  kural: [
    { id: 'astartes', ad: 'Astartes', tr: 'Space Marine', k: 'Bir aktivasyonda 2 kez ateş et veya 2 kez dövüş. Conceal\'dayken de Counteract yap.', m: ['ates', 'dovus', 'counter'],
      t: `Her modelin aktivasyonunda iki Shoot **veya** iki Fight yapabilir.
- İki Shoot yapacaksan en az biri **bolt silahı** olmalı (adında "bolt" geçen ateşli silah: bolt rifle, heavy bolt pistol, bolt sniper rifle...).
- İki atış da bolt sniper rifle ise veya ikisi de heavy bolter ise ikinci atış 1 AP fazla tutar.

Emri ne olursa olsun Counteract yapabilir.` },
    { id: 'tactics', ad: 'Chapter Tactics', tr: 'Birlik öğretisi', k: 'Seçtiğin iki özellik bütün takımda, bütün savaş boyunca geçerli.', m: [],
      t: 'Kadronu seçerken bir ana (primary), bir ikincil (secondary) Chapter Tactic seçersin. Bütün modellerin ikisini de kazanır. Aynı özellik iki kez işlemez. İkincili Adaptive Tactics ploy\'uyla bir turluğuna değiştirebilirsin.' },
  ],
  taktikler: [
    { id: 'aggressive', ad: 'Aggressive', tr: 'Saldırgan', k: 'Yakın dövüş silahların Rending kazanır.', m: ['dovus', 'karsi'], t: 'Yakın dövüş silahların **Rending** kazanır: kritiğin varsa 1 normal isabetin de kritik olur.' },
    { id: 'dueller', ad: 'Dueller', tr: 'Düellocu', k: 'Normal zarların rakibin kritiğini bloklar.', m: ['dovus', 'karsi'], t: 'Dövüşürken veya karşılık verirken her normal başarın rakibin bir **kritik** başarısını bloklayabilir. Rakibin silahında Brutal varsa olmaz.' },
    { id: 'resolute', ad: 'Resolute', tr: 'Kararlı', k: 'APL\'n düşürülemez, Shock işlemez.', m: ['rakip', 'karsi', 'dovus'], t: 'APL değişikliklerini yok sayabilirsin ve rakibin Shock kuralı sana işlemez.', ip: 'Plague Marines ve Nobz Mob\'a karşı iyi: ikisi de APL düşürür.' },
    { id: 'stealthy', ad: 'Stealthy', tr: 'Sinsi', k: 'Siperdeyken savunman daha güçlü.', m: ['hedef'], t: 'Sana ateş edilirken siper hakkın varsa ya 1 siper hakkı daha alırsın ya da siper hakkını kritik başarı sayarsın. Vantage arazisinin verdiği benzer bonusla üst üste binmez.' },
    { id: 'mobile', ad: 'Mobile', tr: 'Çevik', k: 'Fall Back 1 AP; düşman dibindeyken de hücum edebilirsin.', m: ['aktif', 'counter'], t: '- Fall Back 1 AP eksiğine yapılır (2 yerine 1).\n- Dibinde düşman varken de Charge yapabilir ve bunun için o düşmandan ayrılabilirsin.' },
    { id: 'hardy', ad: 'Hardy', tr: 'Dayanıklı', k: 'Ateşe karşı savunma zarlarında 5 de kritik.', m: ['hedef'], t: 'Sana ateş edilirken savunma zarlarında 5 ve 6 kritik başarı sayılır.', ip: 'İlk oyunun için güvenli seçim.' },
    { id: 'sharpshooter', ad: 'Sharpshooter', tr: 'Keskin göz', k: 'Yürümeden ateş edersen bolt silahların güçlenir.', m: ['ates'], t: 'Reposition, Charge veya Fall Back yapmadığın bir aktivasyonda ateş ederken bolt silahların **Accurate 1** (1 garanti isabet) ve **Severe** (kritiğin yoksa 1 normal isabet kritik olur) kazanır. Dash yapabilirsin.' },
    { id: 'siege', ad: 'Siege Specialist', tr: 'Kuşatma uzmanı', k: 'Ateşin siper dinlemez, dövüşte rakip destek alamaz.', m: ['ates', 'dovus', 'karsi'], t: 'Bütün ateşli silahların **Saturate** kazanır: rakip siper hakkını kullanamaz. Dövüşürken veya karşılık verirken düşmanlar birbirine destek (assist) veremez.' },
  ],
  strateji: [
    { id: 'doctrine', ad: 'Combat Doctrine', tr: 'Savaş doktrini', k: 'Seçtiğin durumda 1 zarını yeniden at.', m: ['ates', 'dovus', 'karsi'],
      t: `Bu tur için birini seç. O durumda silahların **Balanced** kazanır (1 zarı yeniden at):
- **Devastator:** 6"ten uzaktaki hedefe ateş ederken.
- **Tactical:** 6" içindeki hedefe ateş ederken.
- **Assault:** dövüşürken veya karşılık verirken.`,
      ip: 'Hemen hemen her tur kullan. 1. tur genelde Devastator, sonra Tactical veya Assault.' },
    { id: 'nofear', ad: 'And They Shall Know No Fear', tr: 'Korku nedir bilmezler', k: 'Yaralı modellerin güç kaybetmez.', m: ['hasar', 'ates', 'dovus', 'karsi', 'aktif'], yarasiz: 1,
      t: 'Bu tur boyunca yaralı olmanın cezalarını yok say: Move azalmaz, silah isabetin zorlaşmaz.', ip: 'En az bir modelin canı yarının altındaysa kullan.' },
    { id: 'adaptive', ad: 'Adaptive Tactics', tr: 'Taktik değiştir', k: 'İkincil Chapter Tactic\'ini bu turluk değiştir.', m: ['tur'],
      t: 'İkincil Chapter Tactic\'ini başka biriyle değiştir. Tur bitince eskisine döner.', ip: 'Tur uzaktan ateşle geçecekse Siege Specialist veya Sharpshooter, dövüşle geçecekse Dueller veya Aggressive seç.' },
    { id: 'indomitus', ad: 'Indomitus', tr: 'Yılmaz', k: 'Savunmada 2 ıskan varsa 1\'i başarı olur.', m: ['hedef'],
      t: 'Bu tur boyunca, bir modeline ateş edildiğinde savunma zarlarında 2 veya daha fazla başarısız varsa birini çöpe atıp bir diğerini normal başarı sayabilirsin.', ip: 'Rakip çok ateş edecekse her modelinde ayrı ayrı işler.' },
  ],
  catisma: [
    { id: 'adjust', ad: 'Adjust Doctrine', tr: 'Doktrini değiştir', k: 'Tur ortasında Combat Doctrine seçimini değiştir.', m: ['aktif', 'ates', 'dovus'],
      t: 'Bir modelinin aktivasyonunda, bir aksiyondan önce veya sonra kullan. Bu tur Combat Doctrine kullandıysan seçimini değiştirirsin.' },
    { id: 'transhuman', ad: 'Transhuman Physiology', tr: 'İnsanüstü beden', k: '1 normal savunma zarını kritik say.', m: ['hedef'],
      t: 'Modeline ateş edilirken, savunma zarlarını attığın adımda kullan. Normal başarılarından 1 tanesini kritik başarı sayarsın.', ip: 'Rakip kritik attıysa ve sende sadece normal başarı varsa kullan.' },
    { id: 'shock', ad: 'Shock Assault', tr: 'Şok hücumu', k: 'Hücumla girdiğin dövüşte Shock ve +1 hasar.', m: ['dovus'],
      t: 'Aynı aktivasyonda Charge yapmış modelin dövüşürken, zarlar atıldıktan sonra, sıra oynamaya geldiğinde kullan. O dövüş boyunca:\n- Silahın **Shock** kazanır: ilk kritik vuruşun rakibin 1 zarını çöpe atar.\n- İlk vuruşun 1 fazla hasar verir (en fazla 7).' },
    { id: 'wrath', ad: 'Wrath of Vengeance', tr: 'İntikam öfkesi', k: 'Counteract\'ta 1 yerine 2 aksiyon.', m: ['counter'],
      t: 'Bir modelin Counteract yaparken kullan: bedava 1 AP\'lik bir aksiyon daha yapar. İki aksiyon farklı olmalı.', ip: '2" yürü ve ateş et, ya da ateş et ve 2" siperine dön.' },
  ],
  ekipman: [
    { id: 'purity', ad: 'Purity Seals', tr: 'Kutsal mühürler', k: 'Turda bir kez, 2 ıskan varsa 1\'i isabet olur.', m: ['ates', 'dovus', 'karsi'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, ateş ederken, dövüşürken veya karşılık verirken 2 veya daha fazla ıskan varsa birini çöpe atıp bir diğerini normal isabet sayabilirsin.' },
    { id: 'reliquary', ad: 'Chapter Reliquaries', tr: 'Kutsal emanetler', k: 'Engage\'deki modelin için Wrath of Vengeance bedava.', m: ['counter'],
      t: 'Counteract yapan modelin Engage emrindeyse Wrath of Vengeance ploy\'u 0 CP\'dir. Yine turda bir kez kullanılır.', ip: 'Her tur bedava bir aksiyon demek. İlk alacağın ekipmanlardan biri olsun.' },
    { id: 'tilting', ad: 'Tilting Shields', tr: 'Omuz kalkanı', k: 'Turda bir kez, dövüşte rakibin yalnızca 6\'ları kritik.', m: ['dovus', 'karsi'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, dövüşürken veya karşılık verirken, rakip zarlarını attıktan sonra ama yeniden atmadan önce kullan. O dövüşte rakibin 6\'dan küçük zarları kritik sayılamaz (Lethal, Rending, Severe işlemez).', ip: 'Lethal 5+ silahlı düşmanlara karşı.' },
    { id: 'auspex', ad: 'Auspex', tr: 'Tarayıcı', k: 'Turda bir kez, 8" içindeki düşmanlar perdelenemez.', m: ['ates'], kez: { t: 'tur', n: 1 },
      t: 'Turda bir kez, modelin ateş ederken hedef seçtiği anda kullan. Aktivasyonun sonuna kadar ona 8" içindeki düşmanlar perdelenmiş sayılmaz.' },
  ],
  kadroKural: '1 lider (Captain veya iki Sergeant\'tan biri) ve 5 model seç. Warrior\'lar dışında her modelden yalnızca 1 tane.',
  hazir: ['captain', 'grenadier', 'sniper', 'heavygunner', 'intgunner', 'awarrior'],
  hazirTaktik: ['hardy', 'aggressive'],
  modeller: [
    { id: 'captain', ad: 'Space Marine Captain', tr: 'Yüzbaşı', rol: 'Güçlü lider, bedava ploy', lider: 1, apl: 3, mv: 6, sv: 3, w: 15,
      silah: [W('', 'r', 'Plasma pistol (standard)', 'plazma tabanca, güvenli atış', 4, 3, 3, 5, 'Range 8", Piercing 1'), W('', 'r', 'Plasma pistol (supercharge)', 'plazma tabanca, aşırı yükleme', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'), W('', 'm', 'Power fist', 'enerji yumruğu', 5, 3, 5, 7, 'Brutal')],
      yet: [
        { id: 'heroic', ad: 'Heroic Leader', tr: 'Kahraman lider', k: 'Turda bir kez bedava bir ploy hakkı.', m: ['ates', 'hedef', 'dovus', 'karsi', 'aktif', 'counter'], kez: { t: 'tur', n: 1 },
          t: `Turda bir kez şunlardan **birini** yap:
- Yalnızca bu modelle ilgili bir Firefight ploy\'u 0 CP\'ye kullan (Command Re-roll hariç).
- Bir modelini oynatmaya başlarken Combat Doctrine\'i tur ortasında kullan (CP\'sini ödersin). Bu tur zaten kullandıysan olmaz. Captain\'in dibinde düşman olmamalı.
- Adjust Doctrine\'i 0 CP\'ye kullan. Captain\'in dibinde düşman olmamalı.`, ip: 'En kolayı: Captain hücum ettiğinde Shock Assault\'u bedavaya kullan.' },
        { id: 'halo', ad: 'Iron Halo', tr: 'Demir hale', k: 'Savaşta bir kez, bir normal hasarı tamamen yok say.', m: ['hedef', 'karsi', 'dovus', 'hasar'], kez: { t: 'savas', n: 1 }, t: 'Savaşta bir kez, bir saldırı zarı bu modele **normal** hasar verdiğinde o hasarı yok say. Kritik hasarda kullanılamaz.' }],
      ip: 'Kadrodaki en iyi dövüşçün. Yüksek canlı düşmana Power fist ile gir.' },
    { id: 'asergeant', ad: 'Assault Intercessor Sergeant', tr: 'Hücum çavuşu', rol: 'Dövüşçü lider', lider: 1, apl: 3, mv: 6, sv: 3, w: 15, ektaktik: 1,
      grup: [{ ad: 'Ateşli silah', sec: [['flamer', 'Hand flamer'], ['hbp', 'Heavy bolt pistol'], ['plasma', 'Plasma pistol']] }, { ad: 'Yakın dövüş silahı', sec: [['chain', 'Chainsword'], ['fist', 'Power fist'], ['pw', 'Power weapon'], ['th', 'Thunder hammer']] }], zorla: { plasma: 'chain' },
      silah: [W('flamer', 'r', 'Hand flamer', 'el alev makinesi', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1"'), W('hbp', 'r', 'Heavy bolt pistol', 'ağır tabanca', 4, 3, 3, 4, 'Range 8", Piercing Crits 1'), W('plasma', 'r', 'Plasma pistol (standard)', 'plazma tabanca, güvenli atış', 4, 3, 3, 5, 'Range 8", Piercing 1'), W('plasma', 'r', 'Plasma pistol (supercharge)', 'plazma tabanca, aşırı yükleme', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'), W('chain', 'm', 'Chainsword', 'zincirli kılıç', 5, 3, 4, 5), W('fist', 'm', 'Power fist', 'enerji yumruğu', 5, 4, 5, 7, 'Brutal'), W('pw', 'm', 'Power weapon', 'enerji kılıcı', 5, 3, 4, 6, 'Lethal 5+'), W('th', 'm', 'Thunder hammer', 'yıldırım çekici', 5, 4, 5, 6, 'Shock, Stun')],
      yet: [
        { id: 'warfare1', ad: 'Doctrine Warfare: Assault', tr: 'Bedava Assault doktrini', k: 'Savaşta bir kez, Combat Doctrine (Assault) 0 CP.', m: ['tur'], kez: { t: 'savas', n: 1 }, t: 'Bu model sahadaysa savaşta bir kez, Combat Doctrine kullanıp Assault seçtiğinde 0 CP ödersin.' },
        { id: 'warfare2', ad: 'Doctrine Warfare: Tactical', tr: 'Bedava Tactical doktrini', k: 'Savaşta bir kez, Combat Doctrine (Tactical) 0 CP.', m: ['tur'], kez: { t: 'savas', n: 1 }, t: 'Bu model sahadaysa savaşta bir kez, Combat Doctrine kullanıp Tactical seçtiğinde 0 CP ödersin.' },
        { id: 'chapterv', ad: 'Chapter Veteran', tr: 'Ek öğreti', k: 'Kendisi için üçüncü bir Chapter Tactic seçer.', m: [], t: 'Kadroya alındığında yalnızca kendisi için fazladan bir Chapter Tactic seçer.' }],
      ip: 'Power weapon en dengeli seçim. Kendine Dueller seçersen rakibin kritiklerini normal zarlarla bloklarsın.' },
    { id: 'isergeant', ad: 'Intercessor Sergeant', tr: 'Tüfekli çavuş', rol: 'Nişancı lider', lider: 1, apl: 3, mv: 6, sv: 3, w: 15, ektaktik: 1,
      grup: [{ ad: 'Ateşli silah', sec: [['auto', 'Auto bolt rifle'], ['bolt', 'Bolt rifle'], ['stalker', 'Stalker bolt rifle']] }, { ad: 'Yakın dövüş silahı', sec: [['chain', 'Chainsword'], ['fists', 'Fists'], ['fist', 'Power fist'], ['pw', 'Power weapon'], ['th', 'Thunder hammer']] }],
      silah: [W('auto', 'r', 'Auto bolt rifle', 'seri tüfek', 4, 3, 3, 4, 'Torrent 1"'), W('bolt', 'r', 'Bolt rifle', 'standart tüfek', 4, 3, 3, 4, 'Piercing Crits 1'), W('stalker', 'r', 'Stalker bolt rifle (heavy)', 'nişan alarak atış', 4, 3, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'), W('stalker', 'r', 'Stalker bolt rifle (mobile)', 'yürüyerek atış', 4, 3, 3, 4), W('chain', 'm', 'Chainsword', 'zincirli kılıç', 4, 3, 4, 5), W('fists', 'm', 'Fists', 'yumruk', 4, 3, 3, 4), W('fist', 'm', 'Power fist', 'enerji yumruğu', 4, 4, 5, 7, 'Brutal'), W('pw', 'm', 'Power weapon', 'enerji kılıcı', 4, 3, 4, 6, 'Lethal 5+'), W('th', 'm', 'Thunder hammer', 'yıldırım çekici', 4, 4, 5, 6, 'Shock, Stun')],
      yet: [
        { id: 'warfare1', ad: 'Doctrine Warfare: Devastator', tr: 'Bedava Devastator doktrini', k: 'Savaşta bir kez, Combat Doctrine (Devastator) 0 CP.', m: ['tur'], kez: { t: 'savas', n: 1 }, t: 'Bu model sahadaysa savaşta bir kez, Combat Doctrine kullanıp Devastator seçtiğinde 0 CP ödersin.' },
        { id: 'warfare2', ad: 'Doctrine Warfare: Tactical', tr: 'Bedava Tactical doktrini', k: 'Savaşta bir kez, Combat Doctrine (Tactical) 0 CP.', m: ['tur'], kez: { t: 'savas', n: 1 }, t: 'Bu model sahadaysa savaşta bir kez, Combat Doctrine kullanıp Tactical seçtiğinde 0 CP ödersin.' },
        { id: 'chapterv', ad: 'Chapter Veteran', tr: 'Ek öğreti', k: 'Kendisi için üçüncü bir Chapter Tactic seçer.', m: [], t: 'Kadroya alındığında yalnızca kendisi için fazladan bir Chapter Tactic seçer.' }],
      ip: 'Stalker bolt rifle ve Sharpshooter birlikte çok iyi çalışır.' },
    { id: 'grenadier', ad: 'Assault Intercessor Grenadier', tr: 'Bombacı', rol: 'Sınırsız el bombası', apl: 3, mv: 6, sv: 3, w: 14, bomba: { frag: 3, krak: 3 },
      silah: [W('', 'r', 'Heavy bolt pistol', 'ağır tabanca', 4, 3, 3, 4, 'Range 8", Piercing Crits 1'), W('', 'm', 'Chainsword', 'zincirli kılıç', 5, 3, 4, 5)],
      yet: [{ id: 'grenadier', ad: 'Grenadier', tr: 'Bomba uzmanı', k: 'Frag ve krak bombasını sınırsız ve daha isabetli atar.', m: ['ates'], t: 'Frag ve krak bombalarını ekipman almadan, sayı sınırı olmadan kullanır. İsabeti de 1 iyidir (4+ yerine 3+). Takımın ekipmandan gelen bomba hakkından düşmez.' }],
      ip: 'Aynı sırada bir bomba at, bir de heavy bolt pistol ile ateş et. İki atıştan biri bolt silahı olduğu için kurala uyar.' },
    { id: 'awarrior', ad: 'Assault Intercessor Warrior', tr: 'Hücum eri', rol: 'Ucuz, sağlam dövüşçü', cok: 5, apl: 3, mv: 6, sv: 3, w: 14,
      silah: [W('', 'r', 'Heavy bolt pistol', 'ağır tabanca', 4, 3, 3, 4, 'Range 8", Piercing Crits 1'), W('', 'm', 'Chainsword', 'zincirli kılıç', 5, 3, 4, 5)],
      yet: [], ip: '3 AP\'nin en iyi kullanımı: hücum et ve iki kez dövüş. Düşman uzaksa tabancayla ateş et.' },
    { id: 'sniper', ad: 'Eliminator Sniper', tr: 'Keskin nişancı', rol: 'Gizliyken ateş eder', apl: 3, mv: 7, sv: 3, w: 12,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'r', 'Bolt sniper rifle (executioner)', 'siper arkasını vuran mermi', 4, 2, 3, 4, 'Heavy (Dash only), Saturate, Seek Light, Silent'), W('', 'r', 'Bolt sniper rifle (hyperfrag)', 'parça tesirli mermi', 4, 2, 2, 4, 'Blast 1", Heavy (Dash only), Silent'), W('', 'r', 'Bolt sniper rifle (mortis)', 'zırh delen mermi', 4, 2, 3, 3, 'Devastating 3, Heavy (Dash only), Piercing 1, Silent'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [{ id: 'camo', ad: 'Camo Cloak', tr: 'Kamuflaj', k: 'Saturate ona işlemez, siperde çok zor vurulur.', m: ['hedef'], t: 'Bu modele ateş edilirken Saturate kuralı yok sayılır. Model ayrıca Stealthy özelliğine sahiptir: siper hakkına ek olarak 1 siper hakkı daha alır veya siper hakkını kritik sayar. Takım için Stealthy\'yi de seçtiysen **ikisi birden** olur: biri normal, biri kritik 2 siper hakkı.' }],
      aks: [{ id: 'optics', ad: 'Optics', tr: 'Dürbün', ap: 1, k: 'Atışlarında düşman perdelenmiş sayılmaz.', m: ['aktif', 'ates'], t: 'Bir sonraki aktivasyonunun başına kadar, bu model ateş ederken düşmanlar perdelenmiş sayılmaz. Dibinde düşman varken yapılamaz.' }],
      ip: 'Yüksek bir yere çık, Conceal\'da kal, her tur ateş et. Zırhlıya mortis, siperdekine executioner, gruba hyperfrag.' },
    { id: 'heavygunner', ad: 'Heavy Intercessor Gunner', tr: 'Ağır makineli', rol: '18 canlı ateş kulesi', apl: 3, mv: 5, sv: 3, w: 18,
      silah: [W('', 'r', 'Bolt pistol', 'tabanca', 4, 3, 3, 4, 'Range 8"'), W('', 'r', 'Heavy bolter (focused)', 'odaklı atış, tek hedef', 5, 3, 4, 5, 'Piercing Crits 1'), W('', 'r', 'Heavy bolter (sweeping)', 'tarayan atış', 4, 3, 4, 5, 'Piercing Crits 1, Torrent 1"'), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Takımın en çok canı olan modeli. Hem yürüyüp hem heavy bolter ile ateş edebilir.' },
    { id: 'intgunner', ad: 'Intercessor Gunner', tr: 'Bomba atarlı tüfekçi', rol: 'Uzaktan bomba', apl: 3, mv: 6, sv: 3, w: 14,
      grup: [{ ad: 'Tüfek', sec: [['auto', 'Auto bolt rifle'], ['bolt', 'Bolt rifle'], ['stalker', 'Stalker bolt rifle']] }],
      silah: [W('auto', 'r', 'Auto bolt rifle', 'seri tüfek', 4, 3, 3, 4, 'Torrent 1"'), W('', 'r', 'Auxiliary grenade launcher (frag)', 'bomba atar, patlama', 4, 3, 2, 4, 'Blast 2"'), W('', 'r', 'Auxiliary grenade launcher (krak)', 'bomba atar, zırh delici', 4, 3, 4, 5, 'Piercing 1'), W('bolt', 'r', 'Bolt rifle', 'standart tüfek', 4, 3, 3, 4, 'Piercing Crits 1'), W('stalker', 'r', 'Stalker bolt rifle (heavy)', 'nişan alarak atış', 4, 3, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'), W('stalker', 'r', 'Stalker bolt rifle (mobile)', 'yürüyerek atış', 4, 3, 3, 4), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Bomba atarın menzil sınırı yok. Aynı sırada önce krak bomba, sonra bolt tüfekle ateş et.' },
    { id: 'intwarrior', ad: 'Intercessor Warrior', tr: 'Tüfekli er', rol: 'Uzak menzil desteği', cok: 5, apl: 3, mv: 6, sv: 3, w: 14,
      grup: [{ ad: 'Tüfek', sec: [['auto', 'Auto bolt rifle'], ['bolt', 'Bolt rifle'], ['stalker', 'Stalker bolt rifle']] }],
      silah: [W('auto', 'r', 'Auto bolt rifle', 'seri tüfek', 4, 3, 3, 4, 'Torrent 1"'), W('bolt', 'r', 'Bolt rifle', 'standart tüfek', 4, 3, 3, 4, 'Piercing Crits 1'), W('stalker', 'r', 'Stalker bolt rifle (heavy)', 'nişan alarak atış', 4, 3, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'), W('stalker', 'r', 'Stalker bolt rifle (mobile)', 'yürüyerek atış', 4, 3, 3, 4), W('', 'm', 'Fists', 'yumruk', 4, 3, 3, 4)],
      yet: [], ip: 'Yürü ve iki kez ateş et: 3 AP\'nin en basit kullanımı.' },
  ],
});
}
