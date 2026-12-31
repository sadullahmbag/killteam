// Kill Team masa rehberi: arayüz ve oyun takibi. Veriler veri-*.js dosyalarında.
{
const KT = window.KT;
const $ = (s, k = document) => k.querySelector(s);
const kac = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = Object.fromEntries(KT.takimlar.map(t => [t.id, t]));
const M = (t, id) => t.modeller.find(m => m.id === id);
const HAZIR_EKIP = { deathwatch: ['reserve', 'cuffs', 'thrall', 'u-yardimci', 'u-hafif'], angels: ['reliquary', 'purity', 'u-patlayici', 'u-hafif'], plague: ['rounds', 'blight', 'bells', 'u-hafif'], legion: ['gheist', 'seals', 'tarot', 'u-hafif'], nobz: ['bosspoles', 'mek', 'u-patlayici', 'u-hafif'], exaction: ['shells', 'manacles', 'visor', 'u-hafif'] };

/* ---------- AMBLEMLER (bu uygulama için çizildi) ---------- */
const amb = {
  deathwatch: '<path d="M6 48C20 26 76 26 90 48 76 70 20 70 6 48Z" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="48" cy="48" r="14" fill="currentColor"/><path d="M48 6v16M48 74v16M20 14l8 13M76 14l-8 13M20 82l8-13M76 82l-8-13" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
  angels: '<path d="M48 6l7 18 19 1-15 12 5 19-16-11-16 11 5-19L22 25l19-1z" fill="currentColor"/><path d="M14 58l34 14 34-14M14 74l34 14 34-14" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/>',
  exaction: '<circle cx="26" cy="60" r="19" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="70" cy="60" r="19" fill="none" stroke="currentColor" stroke-width="8"/><rect x="18" y="32" width="16" height="12" rx="2" fill="currentColor"/><rect x="62" y="32" width="16" height="12" rx="2" fill="currentColor"/><path d="M26 32c0-14 12-14 14-6s14 8 16 0 14-8 14 6" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-dasharray="7 9"/>',
  legion: '<path d="M50 4c4 18 26 26 26 54a28 30 0 0 1-56 2c0-14 9-19 11-32 7 5 10 11 11 17 7-11 10-24 8-41z" fill="currentColor"/><path d="M49 52c2 9 12 12 12 23a13 13 0 0 1-26 0c0-9 10-12 14-23z" fill="var(--t)"/>',
  nobz: '<path d="M30 90L58 22" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M46 12c18-10 38-2 44 14l-10 2 6 9-12 1 3 11-12-3-3 11C48 52 38 34 40 26z" fill="currentColor"/><path d="M22 74l22 9M27 63l20 8" stroke="var(--t)" stroke-width="3"/>',
  plague: '<ellipse cx="48" cy="58" rx="13" ry="24" fill="currentColor"/><circle cx="48" cy="26" r="12" fill="currentColor"/><circle cx="41" cy="22" r="5" fill="var(--t)"/><circle cx="55" cy="22" r="5" fill="var(--t)"/><path d="M38 44C10 30 2 52 10 62c10 8 24-2 28-12zM58 44c28-14 36 8 28 18-10 8-24-2-28-12z" fill="none" stroke="currentColor" stroke-width="5"/><path d="M37 66L20 80M59 66l17 14M39 74l-8 16M57 74l8 16M36 56h24M36 66h24" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M37 56h22M37 67h22" stroke="var(--t)" stroke-width="3"/>',
};
const amblem = (id) => `<svg viewBox="0 0 96 96" aria-hidden="true">${amb[id]}</svg>`;
const ik = {
  kadro: '<circle cx="12" cy="7" r="4"/><path d="M4 21c0-6 3-9 8-9s8 3 8 9"/>', an: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.9M12 17v.2"/>',
  ploy: '<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>', takim: '<path d="M12 3l8 3v6c0 5-3 8-8 10-5-2-8-5-8-10V6z"/>', kural: '<path d="M5 4h10a4 4 0 0 1 4 4v12H8a3 3 0 0 1-3-3zM9 9h6M9 13h6"/>',
};
const ikon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ik[n]}</svg>`;

/* ---------- DURUM ---------- */
const ANAHTAR = 'killteam-masa-1';
const bosSkor = () => ({ mod: '1v1', o: [{ ad: 'Ben', crit: 0, kill: 0, elim: 0, boy: '6' }, { ad: 'Rakip', crit: 0, kill: 0, elim: 0, boy: '6' }], son: false });
let S = { oyun: null, taslak: null, skor: bosSkor(), an: 'tur' };
try { const e = JSON.parse(localStorage.getItem(ANAHTAR)); if (e && e.skor) S = { ...S, ...e }; if (S.oyun && !T[S.oyun.takim]) S.oyun = null; if (S.taslak && !(S.taslaklar || {})[S.taslak.takim]) S.taslaklar = { ...S.taslaklar, [S.taslak.takim]: S.taslak }; } catch (e) { /* ilk açılış veya depolama kapalı */ }
const sakla = () => { yay(); try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { /* depolama kapalıysa yalnızca bellekte durur */ } };
S.taslaklar = S.taslaklar || {};
const taslakAc = (id) => { S.taslak = S.taslaklar[id] = S.taslaklar[id] || yeniTaslak(id); };
let geriAl = null; const acik = new Set();
let uid = Date.now() % 1e6;

/* ---------- METİN ---------- */
// Metinlerde geçen kural ve terimleri dokunulabilir yapar
const sozluk = [];
const HRF = '[a-zçğıöşü]*';
KT.silahKurallari.forEach((r, i) => { if (!['Range', 'PSYCHIC', 'Shield', 'Heavy', 'Shock'].includes(r.ad)) sozluk.push({ r: r.ad, tip: 's', i }); });
sozluk.push({ r: 'Shock(?! Assault)', tip: 's', i: KT.silahKurallari.findIndex(r => r.ad === 'Shock') }, { r: 'Heavy(?= kural| \\([DR])', tip: 's', i: KT.silahKurallari.findIndex(r => r.ad === 'Heavy') });
KT.aksiyonlar.forEach((a, i) => sozluk.push({ r: a.ad, tip: 'a', i }));
[['Engage'], ['Conceal'], ['Counteract'], ['APL'], ['Accessible'], ['Vantage'], ['SUPPORT'], ['STRATEGIC GAMBIT'], ['Riled'], ['drop zone'], ['saf dışı'], ['(?:Heavy|Light)(?= arazi| \\([a-zçğıöşü]| parça| seç| ise)', 'arazi türü'], ['aktivasyon' + HRF, 'aktivasyon'], ['ploy', 'ploy'], ['[Ff]rag(?! cannon)', 'frag'], ['[Kk]rak', 'krak'], ['Breach|Operate Hatch', 'Breach'], ['token', 'token'], ['2?D3(?:\\+\\d)?|D6', 'D3'], ['Nob', 'Nob'],
  ['kontrol menzil' + HRF, 'kontrol menzili'], ['siper hakk' + HRF, 'siper hakkı'], ['perdelen' + HRF, 'perdelenmiş'], ['görev aksiyon' + HRF, 'görev aksiyonu'], ['görev işaretçi' + HRF, 'görev işaretçisi'], ['geçerli hede' + HRF, 'geçerli hedef'], ['karşılık ver' + HRF, 'karşılık']].forEach(([r, ad]) => sozluk.push({ r, tip: 't', ad: ad || r }));
const tekler = []; const gor = new Set();
sozluk.sort((a, b) => b.r.length - a.r.length).forEach(s => { if (!gor.has(s.r)) { gor.add(s.r); tekler.push(s); } });
// her kelime kendi yakalama grubunda: hangisinin eşleştiği sırasından anlaşılır
const tarayici = new RegExp('(?<![A-Za-zçğıöşüÇĞİÖŞÜ0-9])(?:' + tekler.map(s => '(' + s.r + ')').join('|') + ')(?![A-Za-zçğıöşü])', 'g');
function bagla(html, haric) {
  const kul = new Set();
  return html.split(/(<[^>]+>)/).map(p => p[0] === '<' ? p : p.replace(tarayici, (m, ...g) => {
    const s = tekler[g.findIndex(x => typeof x === 'string')]; if (!s || kul.has(s) || m === haric || s.ad === haric) return m; kul.add(s);
    return `<button class="terim" data-a="terim" data-tip="${s.tip}" data-i="${s.tip === 't' ? kac(s.ad) : s.i}">${m}</button>`;
  })).join('');
}
function yaz(t, haric) {
  const k = kac(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^`|`$/g, '');
  let c = '', l = false;
  for (const s of k.split('\n')) {
    if (s.startsWith('- ')) { if (!l) { c += '<ul>'; l = true; } c += `<li>${s.slice(2)}</li>`; }
    else { if (l) { c += '</ul>'; l = false; } if (s.trim()) c += `<p>${s}</p>`; }
  }
  return bagla(c + (l ? '</ul>' : ''), haric);
}
const kisa = (t) => kac(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/* ---------- KADRO VE DEĞERLER ---------- */
const ekSay = (t, k) => 4 + (t.id === 'deathwatch' && k.some(x => x.op === 'sergeant') ? 1 : 0);
const lider = (t) => t.modeller.filter(m => m.lider);
function yeniKayit(t, op) {
  const m = M(t, op), sec = {};
  (m.grup || []).forEach((g, i) => { sec[i] = g.sec[0][0]; });
  return { u: ++uid, op, sec, w: m.w, emir: 'C', bitti: false, is: {} };
}
function yeniTaslak(tid) {
  const t = T[tid], k = [];
  (t.zorunlu || (lider(t).length === 1 ? [lider(t)[0].id] : [])).forEach(o => k.push(yeniKayit(t, o)));
  return { takim: tid, kadro: k, ekip: [], tac: ['', '', ''], kustom: 'Lethal 5+' };
}
function kadroSorunu(d) {
  const t = T[d.takim], n = d.kadro.length, L = lider(t);
  if (L.length && !d.kadro.some(x => M(t, x.op).lider)) return 'Bir lider seç';
  if (n < t.sayi) return `${t.sayi - n} model daha seç`;
  if (n > t.sayi) return `${n - t.sayi} model fazla`;
  if (d.kadro.filter(x => M(t, x.op).gravis).length > 1) return 'En fazla 1 Gravis zırhlı';
  const f = d.kadro.filter(x => M(t, x.op).farkli);
  if (f.length > 1 && new Set(f.map(x => x.sec[0])).size < f.length) return 'Gunner silahları farklı olmalı';
  if (t.taktikler) {
    if (!d.tac[0] || !d.tac[1]) return 'İki Chapter Tactic seç';
    if (d.kadro.some(x => M(t, x.op).ektaktik) && !d.tac[2]) return 'Çavuşun ek özelliğini seç';
  }
  if (d.ekip.length > ekSay(t, d.kadro)) return `En fazla ${ekSay(t, d.kadro)} ekipman`;
  return '';
}
// Oyun durumuna göre güncel değerler. x: kadro kaydı (yoksa çıplak model), o: oyun
function degerler(t, m, x, o) {
  let { apl, mv, sv, w } = m; const not = [];
  const e = o ? o.ekip : [];
  if (m.kalkan && (!x || x.sec[0] === m.kalkan)) sv = 3;
  if (t.id === 'nobz' && !m.grot && e.includes('eavy')) { sv = 4; mv = 5; }
  let piro = 0;
  if (t.id === 'legion' && o) { piro = Math.min(4, o.tp + (m.piro ? 1 : 0) + (x && x.is.vex && !m.piro ? 1 : 0)); if (piro >= 2) apl = 3; }
  const yarali = !!x && x.w > 0 && x.w < w / 2;
  const yok = yarali && (m.yarasiz === 'h' || (o && (t.ekipman.some(q => q.yarasiz && e.includes(q.id)) || t.strateji.some(q => q.yarasiz && o.kul[`${t.id}.${q.id}`]))));
  if (yarali && !yok) mv = Math.max(4, mv - 2);
  return { apl, mv, sv, w, yarali, ceza: yarali && !yok, piro, not };
}
function silahlar(t, m, x, o, d) {
  const src = o || d, e = src ? src.ekip : [];
  let l = m.silah.filter(s => !s.s || !x || Object.values(x.sec).includes(s.s)).map(s => ({ ...s, k: [...s.k] }));
  const bomba = (id, h, n, sinir) => { const b = id === 'blight' ? { id, g: 'r', ad: 'Blight grenade', tr: 'veba bombası', a: 4, h: 4, n: 2, c: 4, k: ['Range 6"', 'Blast 2"', 'Saturate', 'Severe', 'Poison*'] } : KT.bombalar[id]; const c = { ...b, k: [...b.k], h, sinir }; if (id === 'blight' && m.id === 'bombardier') c.k.push('Toxic*'); return c; };
  if (m.bomba) for (const [id, h] of Object.entries(m.bomba)) l.push(bomba(id, h, 0, 'Sınırsız'));
  if (x && !m.bombasiz) {
    if (e.includes('u-patlayici')) for (const id of ['frag', 'krak']) if (!(m.bomba && m.bomba[id])) l.push(bomba(id, 4, 0, 'Ekipmandan, takımca toplam 2'));
    if (t.id === 'plague' && e.includes('blight') && !(m.bomba && m.bomba.blight)) l.push(bomba('blight', 4, 0, 'Ekipmandan, takımca toplam 2'));
  }
  const ekle = (s, k) => { if (!s.k.some(q => q.replace('*', '') === k.replace('*', ''))) { s.k.push(k); (s.yeni = s.yeni || []).push(k); } };
  const V = o ? degerler(t, m, x, o) : null;
  l.forEach(s => {
    if (src && t.taktikler && x) {
      const tc = [src.tac[0], src.tac[1], m.ektaktik ? src.tac[2] : ''];
      if (tc.includes('aggressive') && s.g === 'm') ekle(s, 'Rending');
      if (tc.includes('siege') && s.g === 'r') ekle(s, 'Saturate');
    }
    if (src && t.id === 'nobz' && m.id === 'nob' && s.ad === 'Kustom choppa' && x) ekle(s, src.kustom);
    if (src && t.id === 'plague' && e.includes('rounds') && /^(Boltgun|Bolt pistol)$/.test(s.ad)) { ekle(s, 'Severe'); ekle(s, 'Poison*'); }
    if (V && V.piro >= 4) { s.n++; s.c++; s.guclu = 1; }
    s.h0 = s.h;
    if (V && V.ceza && !(m.yarasiz === 'm' && s.g === 'm')) { s.h = Math.min(6, s.h + 1); if (t.id === 'nobz' && !m.grot && e.includes('bosspoles')) s.h = Math.min(s.h, Math.max(5, s.h0)); }
  });
  return l;
}
const modelAdi = (t, x, k) => { const m = M(t, x.op); const es = k.filter(q => q.op === x.op); return m.ad + (es.length > 1 ? ' ' + (es.indexOf(x) + 1) : ''); };

/* ---------- PARÇALAR ---------- */
let cizTakim = null; // sayfası çizilen takım; OP işareti yalnızca kendi takımının sayfasında çıkar
const opNeden = (id) => cizTakim && cizTakim.op && cizTakim.op[id];
const opIz = (id) => opNeden(id) ? '<span class="opiz"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.800 9.400 9 8.600z"/></svg><span class="gizli">Topluluğun favorisi</span></span>' : '';
const kuralBul = (k) => { const i = KT.silahKurallari.findIndex(r => r.d.test(k)); return i < 0 ? null : { i, r: KT.silahKurallari[i], x: (k.match(KT.silahKurallari[i].d) || []) }; };
const hareketTr = { 'Dash': 'Dash (3")', 'Reposition': 'Reposition (yürüyüş)' };
function kuralOz(k, alan = 'k') {
  const b = kuralBul(k); if (!b) return '';
  let v = b.r.ad === 'Devastating' ? b.x[2] : b.x[1]; if (hareketTr[v]) v = hareketTr[v];
  let s = b.r[alan].replace(/\$x/g, v ?? 'x');
  if (alan === 'k' && b.r.ad === 'Devastating' && b.x[1]) s = `Her kritik, hedefe ve ${b.x[1]}" çevresindekilere anında ${v} hasar verir.`;
  if (alan === 'k' && b.r.ad === 'Lethal' && v === '4') s = '4, 5 ve 6 kritik sayılır.';
  if (alan === 'k' && b.r.ad === 'Lethal' && v === '5') s = '5 ve 6 kritik sayılır.';
  return s;
}
function esik(s) { let c = 6; s.k.forEach(k => { const m = k.match(/^Lethal (\d)/); if (m) c = Math.min(c, +m[1]); }); return Math.max(c, s.h); }
function zarSeridi(h, c = 6) {
  return `<div class="zarlar" role="img" aria-label="${h} ve üstü başarılı, ${c < 6 ? c + ' ve üstü' : '6'} kritik">${[1, 2, 3, 4, 5, 6].map(z => { const k = z === 6 || z >= c, i = z >= h && z > 1; return `<span class="zar ${k ? 'krit' : i ? 'isabet' : ''}"><i>${z}</i>${k ? 'kritik' : i ? 'isabet' : 'ıska'}</span>`; }).join('')}</div>`;
}
function silahKarti(s, dugme = '') {
  const men = s.k.find(k => /^Range/.test(k)), c = esik(s);
  const nerede = s.g === 'm' ? 'Dibindeki (1") düşmana.' : men ? `En fazla ${men.match(/\d+/)[0]}" uzağa.` : /Burn|Kaboom/.test(s.k.join()) ? '' : 'Gördüğün her yere, menzil sınırı yok.';
  return `<div class="kart silah"><h3>${kac(s.ad)}<small>${s.g === 'm' ? 'Yakın dövüş' : 'Ateşli'}, ${kac(s.tr)}${s.sinir ? '. ' + s.sinir : ''}</small></h3>
  ${zarSeridi(s.h, c)}
  <p style="margin:0"><b>${s.a} zar at.</b> Her isabet <b>${s.n}</b> hasar, her kritik <b>${s.c}</b> hasar. ${nerede}</p>
  ${s.h !== s.h0 && s.h0 ? `<p class="yarali kucuk" style="margin:4px 0 0">Yaralı olduğu için isabet ${s.h0}+ yerine ${s.h}+.</p>` : ''}${s.guclu ? '<p class="kucuk" style="margin:4px 0 0">Alev seviyesi 4: +1 hasar eklendi.</p>' : ''}
  ${s.k.filter(k => !/^Range/.test(k)).length ? `<ul class="skural">${s.k.filter(k => !/^Range/.test(k)).map(k => { const b = kuralBul(k); return `<li><button class="terim" data-a="terim" data-tip="s" data-i="${b ? b.i : ''}" data-k="${kac(k)}"><b>${kac(k.replace('*', ''))}</b></button> ${kac(b ? b.r.tr : '')}: ${kac(kuralOz(k))}${s.yeni && s.yeni.includes(k) ? ' <span class="etiket">takımdan geliyor</span>' : ''}</li>`; }).join('')}</ul>` : ''}
  ${dugme}</div>`;
}
// Kural kartı. a: {anahtar, cp, kaynak, oyunda, ap}
function kart(r, a = {}) {
  const opk = !/^m\.|^b\.[a-z]+\.[a-z]+\./.test(a.anahtar || '') && opNeden(r.id);
  const key = a.anahtar || r.id, ac = acik.has(key), o = S.oyun, kul = a.oyunda && o ? (o.kul[key] || 0) : 0;
  const strat = a.cp !== undefined && T[(S.oyun || {}).takim] && T[S.oyun.takim].strateji.includes(r);
  const max = a.cp !== undefined ? (r.id === 'reroll' ? 99 : 1) : r.kez ? r.kez.n : 0, bitti = max && kul >= max;
  const kez = r.kez ? (r.kez.t === 'tur' ? (r.kez.n > 1 ? `Turda ${r.kez.n} kez` : 'Turda bir kez') : (r.kez.n > 1 ? `Savaşta ${r.kez.n} kez` : 'Savaşta bir kez')) : '';
  let ey = '';
  const kezli = a.oyunda && o && r.kez && a.cp === undefined;
  if (a.oyunda && o) {
    if (a.cp !== undefined) ey = bitti
      ? `<span${strat ? ' class="acikploy"' : ''}>${strat ? 'Açık, tur sonuna kadar geçerli' : 'Bu tur kullanıldı'}</span><button class="dugme az" data-a="ployiptal" data-k="${key}">Geri al</button>`
      : `<button class="dugme az ana" data-a="ploy" data-k="${key}" data-cp="1" ${o.cp < 1 ? 'disabled' : ''}>Kullan, 1 CP</button><button class="dugme az" data-a="ploy" data-k="${key}" data-cp="0">Bedava (0 CP)</button>`;
    else if (r.kez) ey = bitti ? `<span>${r.kez.t === 'tur' ? 'Bu tur' : 'Bu savaşta'} kullanıldı</span><button class="dugme az" data-a="kezgeri" data-k="${key}">Geri al</button>`
      : `<button class="dugme az" data-a="kez" data-k="${key}">Kullandım${max > 1 ? ` (${kul}/${max})` : ''}</button><span class="soluk kucuk">${kez}</span>`;
  }
  return `<div class="kart ${bitti ? (strat ? 'secili' : 'kullanildi') : ''}" ${ac ? 'data-acik' : ''}><details data-k="${key}" ${ac ? 'open' : ''}><summary>${opk ? opIz(r.id) : ''}<h3>${kac(r.ad)}<small>${kac(r.tr)}</small></h3><p class="oz">${kisa(r.k)}</p>
  ${a.kaynak || (kez && !kezli) || a.ap !== undefined ? `<div style="margin-top:7px">${a.kaynak ? `<span class="etiket ${a.cp !== undefined ? 'cp' : ''}">${kac(a.kaynak)}</span>` : ''}${a.ap !== undefined ? `<span class="etiket">${a.ap} AP</span>` : ''}${kez && !kezli ? `<span class="etiket">${kez}</span>` : ''}</div>` : ''}</summary>
  <div class="ayrinti">${yaz(r.t, r.ad)}${r.ip ? `<div class="ipucu"><b>İpucu:</b> ${bagla(kisa(r.ip), r.ad)}</div>` : ''}${opk ? `<p class="kucuk soluk" style="margin:10px 0 0"><b>Neden yıldızlı?</b> ${kac(opk)}</p>` : ''}</div></details>${ey ? `<div class="eylem">${ey}</div>` : ''}</div>`;
}
const ipucu = (t) => t ? `<div class="ipucu"><b>İpucu:</b> ${bagla(kisa(t))}</div>` : '';
const serit = (t, ic, geri = '', gyaz = 'Takımlar') => `<header class="serit"><div><a class="geri" href="#${geri}" style="text-decoration:none">${gyaz}</a><div class="kimlik">${amblem(t.id)}<div><h1 style="font-size:clamp(26px,7vw,38px)">${kac(t.ad)}</h1><p style="margin:4px 0 0;line-height:1.35">${ic}</p></div></div></div></header>`;
const say = (a, v, etiket, o = {}) => `<span class="say"><button data-a="${a}" data-d="-1" ${o.v || ''} aria-label="${etiket} azalt" ${o.min ? 'disabled' : ''}>−</button><output>${v}</output><button data-a="${a}" data-d="1" ${o.v || ''} aria-label="${etiket} artır" ${o.max ? 'disabled' : ''}>+</button></span>`;

/* ---------- SAYFALAR ---------- */
const sayfa = {};
sayfa.ana = () => {
  const o = S.oyun, t = o && T[o.takim];
  return `<div class="ust"><h1>Hangi takımla oynuyorsun?</h1><p>Takımına dokun, kadronu seç, oyna. Rakibin neler yapabildiğini merak edersen onun takımına dokun.</p></div>
  ${o ? `<div style="max-width:980px;margin:0 auto;padding:0 16px"><a class="devam" style="--t:${t.renk};--v:${t.vurgu};text-decoration:none" href="#oyna-kadro">${amblem(t.id)}<span><b>Oyuna dön</b>${kac(t.ad)}, ${o.tp}. tur, ${o.cp} CP</span></a></div>` : ''}
  <div class="takimlar">${KT.takimlar.map(t => `<a class="takim" style="--t:${t.renk};--v:${t.vurgu};text-decoration:none" href="#ekip-${t.id}">${amblem(t.id)}<b>${kac(t.ad)}</b><span>${kac(t.savas)}</span></a>`).join('')}</div>
  <div class="ic">${AG ? `<a class="yol" style="text-decoration:none" href="#masa"><span><b>${S.oda ? `Masa ${kac(S.oda.kod)}` : 'Birlikte oyna'}</b>${S.oda ? `${Object.keys(OY).length + 1} kişi, ${bagliMi ? 'bağlı' : 'bağlanıyor'}` : 'Kodla aynı masaya katılın, birbirinizi canlı görün'}</span></a>` : ''}<a class="yol" style="text-decoration:none" href="#kural"><span><b>Oyun kuralları</b>İlk kez oynayanlar için, kısa ve sade</span></a>
  <a class="yol" style="text-decoration:none" href="#kural-hedef"><span><b>Onu vurabilir miyim?</b>Birkaç soruyla hedef kontrolü</span></a>
  <a class="yol" style="text-decoration:none" href="#skor"><span><b>Skor tablosu</b>2, 3 veya 4 kişi, 2'ye 2</span></a>
  <a class="yol" style="text-decoration:none" href="#kural-coklu"><span><b>3-4 kişi aynı sahada</b>Herkes herkese karşı, deathmatch veya 2'ye 2</span></a>
  <p class="not">Kurallar takım belgelerinin Ağustos-Aralık 2026 sürümlerinden kısaltılarak Türkçe yazıldı. Tartışmalı bir durumda orijinal kart geçerlidir. Bu, hayranların kendi masası için yaptığı bir yardımcıdır; Games Workshop ile bağlantısı yoktur. Amblemler bu uygulama için çizilmiştir.</p></div>`;
};
sayfa.ekip = (id) => {
  const t = T[id]; if (!t) return sayfa.ana(); const o = S.oyun;
  if (!(o && o.takim === id)) { taslakAc(id); return sayfa.kur(); }
  return serit(t, `${kac(t.tr)}. ${kac(t.savas)}.`) + `<div class="ic"><p>Bu takımla devam eden bir oyunun var (${o.tp}. tur).</p><div class="liste"><a class="dugme ana" style="text-decoration:none" href="#oyna-kadro">Oyuna dön</a><button class="dugme" data-a="kur" data-t="${id}">Yeni kadro seç</button><a class="dugme" style="text-decoration:none" href="#bak-${id}-modeller">Takımın bütün modelleri</a></div></div>`;
};

/* takım inceleme (rakibe bakma) */
sayfa.bak = (id, sek = 'karsi') => {
  const t = T[id]; if (!t) return sayfa.ana();
  const sk = [['karsi', 'Ona karşı'], ['modeller', 'Modeller'], ['kurallar', 'Takım kuralları'], ['ploy', 'Ploy\'lar'], ['ekipman', 'Ekipman']];
  let ic = '';
  if (sek === 'karsi') ic = `<h2 style="margin-bottom:10px">Bu takıma karşı oynarken</h2><div class="kutu2" style="margin-top:0"><ol class="adimlar">${t.karsi.map(s => `<li>${bagla(kisa(s))}</li>`).join('')}</ol></div><div class="bolum"><h2>En çok başını ağrıtacak kurallar</h2></div><div class="liste iki">${t.kural.map(r => kart(r, { anahtar: `b.${id}.${r.id}` })).join('')}</div>`;
  if (sek === 'modeller') ic = `<div class="liste iki">${t.modeller.map(m => { const v = degerler(t, m); return `<a class="kart sec ok" style="text-decoration:none" href="#bakop-${id}-${m.id}">${opIz(m.id)}<span class="metin"><b>${kac(m.ad)}</b><small>${kac(m.rol)}<br>${v.w} can, zırh ${v.sv}+, hareket ${v.mv}", ${v.apl} aksiyon</small></span></a>`; }).join('')}</div>`;
  if (sek === 'kurallar') ic = `<div class="liste iki">${[...t.kural, ...(t.taktikler || [])].map(r => kart(r, { anahtar: `b.${id}.${r.id}`, kaynak: (t.taktikler || []).includes(r) ? 'Chapter Tactic' : '' })).join('')}</div>`;
  if (sek === 'ploy') ic = `<h2>Tur başında (Strategy)</h2><p class="soluk">Etkisi tur boyunca sürer.</p><div class="liste iki">${t.strateji.map(r => kart(r, { anahtar: `b.${id}.${r.id}`, kaynak: '1 CP' })).join('')}</div><div class="bolum"><h2>Oyun sırasında (Firefight)</h2></div><div class="liste iki">${t.catisma.map(r => kart(r, { anahtar: `b.${id}.${r.id}`, kaynak: '1 CP' })).join('')}</div>`;
  if (sek === 'ekipman') ic = `<h2 style="margin-bottom:10px">Takıma özel</h2><div class="liste iki">${t.ekipman.map(r => kart(r, { anahtar: `b.${id}.${r.id}` })).join('')}</div><div class="bolum"><h2>Her takımın alabildikleri</h2></div><div class="liste iki">${KT.ekipman.map(r => kart(r, { anahtar: `b.${r.id}` })).join('')}</div>`;
  return serit(t, `Görev tipi: ${kac(t.arketip)}. Kurallar: ${t.guncel}.`, S.oyun ? 'oyna-kadro' : 'ekip-' + id, S.oyun ? 'Oyunuma dön' : 'Geri') + `<div class="ic"><nav class="sekmeler" aria-label="Takım bölümleri">${sk.map(([k, a]) => `<a href="#bak-${id}-${k}" ${k === sek ? 'aria-current="page"' : ''}>${a}</a>`).join('')}</nav>${ic}</div>`;
};
function modelIcerik(t, m, x, o, salt) {
  const v = degerler(t, m, x, o), l = silahlar(t, m, x, o);
  const d = (s, i) => { if (!o || salt || s.k.some(k => /Kaboom/.test(k))) return ''; const tek = s.k.some(k => /^Limited/.test(k)), k = `m.${x.u}.sil-${s.ad.replace(/\W+/g, '')}`, bit = tek && o.kul[k];
    return `<div class="sira" style="margin-top:10px">${bit ? '<b class="yarali">Bu silah kullanıldı</b>' : `<button class="dugme az" style="flex:1" data-a="${s.g === 'm' ? 'dovus' : 'ates'}" data-u="${x.u}" data-i="${i}">${s.g === 'm' ? 'Adım adım dövüş' : 'Adım adım ateş et'}</button>`}${tek ? `<button class="dugme az" data-a="${bit ? 'kezgeri' : 'kez'}" data-k="${k}">${bit ? 'Geri al' : 'Kullandım'}</button>` : ''}</div>`; };
  const key = (r) => x ? `m.${x.u}.${r.id}` : `b.${t.id}.${m.id}.${r.id}`;
  const g = (tur) => l.map((s, i) => s.g === tur ? silahKarti(s, d(s, i)) : '').join('');
  return `<div class="dort"><div><b>${v.apl}</b>aksiyon<br>(APL)</div><div><b>${v.mv}"</b>hareket<br>(Move)</div><div><b>${v.sv}+</b>zırh<br>(Save)</div><div><b>${x ? Math.max(0, x.w) + '/' : ''}${v.w}</b>can<br>(Wounds)</div></div>
  ${v.piro ? `<p><b>Pyromortis seviyesi ${v.piro}.</b> ${['', 'Henüz ek güç yok.', 'APL 3, Conceal emrindeyken de Counteract.', 'İki kez ateş veya iki kez dövüş.', '+1 hasar. Düşman düşürürse yok olma testi yapar.'][v.piro]}</p>` : ''}
  ${v.yarali ? `<p class="yarali">${v.ceza ? 'Yaralı: hareket 2" az, isabet 1 zor.' : 'Yaralı ama ceza işlemiyor.'}</p>` : ''}
  ${m.ip ? `<div class="ipucu" style="margin:0 0 14px"><b>Nasıl kullanılır:</b> ${bagla(kisa(m.ip))}</div>` : ''}
  ${(m.aks || []).length || m.yet.length ? `<h2 style="margin:18px 0 10px">Özel yetenekleri</h2><div class="liste iki">${(m.aks || []).map(r => kart(r, { anahtar: key(r), ap: r.ap, kaynak: 'Aksiyon', oyunda: !!o && !salt })).join('')}${m.yet.map(r => kart(r, { anahtar: key(r), oyunda: !!o && !salt })).join('')}</div>` : ''}
  ${g('r') ? `<h2 style="margin:22px 0 10px">Ateşli silahları</h2><div class="liste iki">${g('r')}</div>` : ''}
  <h2 style="margin:22px 0 10px">Yakın dövüş silahları</h2><div class="liste iki">${g('m')}</div>`;
}
sayfa.bakop = (id, op) => {
  const t = T[id], m = t && M(t, op); if (!m) return sayfa.ana();
  return serit(t, '', `bak-${id}-modeller`, 'Modeller').replace(/<div class="kimlik">.*?<\/div><\/div><\/div>/s, '</div>') + `<div class="ic"><h1 style="font-size:28px">${kac(m.ad)}</h1><p class="soluk" style="margin:4px 0 0">${kac(m.tr)}. ${kac(m.rol)}.</p>${modelIcerik(t, m)}</div>`;
};

/* kadro kurma */
sayfa.kur = () => {
  const d = S.taslak; if (!d) return sayfa.ana();
  const t = T[d.takim], sorun = kadroSorunu(d), mx = ekSay(t, d.kadro);
  const kilit = (id) => (t.zorunlu || (lider(t).length === 1 ? [lider(t)[0].id] : [])).includes(id);
  const secenek = (x) => {
    const m = M(t, x.op); if (!m.grup) return '';
    return m.grup.map((g, gi) => { const z = m.zorla && gi === 1 ? m.zorla[x.sec[0]] : null; const l = g.sec.filter(q => z ? q[0] === z : !q[2]); return `<p>${g.ad}</p><div class="sira">${l.map(([k, a]) => `<button class="tus" data-a="silahsec" data-u="${x.u}" data-g="${gi}" data-s="${k}" aria-pressed="${x.sec[gi] === k}">${a}</button>`).join('')}</div>`; }).join('');
  };
  const satir = (m) => {
    const es = d.kadro.filter(x => x.op === m.id), n = es.length;
    const bas = m.cok
      ? `<div class="sec"><span class="metin"><b>${kac(m.ad)}</b><small>${kac(m.tr)}. ${kac(m.rol)}</small></span>${say('modelsay', n, m.ad, { v: `data-m="${m.id}"`, min: !n, max: n >= m.cok })}</div>`
      : `<button class="sec" role="checkbox" aria-checked="${!!n}" data-a="modelsec" data-m="${m.id}" ${kilit(m.id) ? 'disabled style="opacity:1"' : ''}><span class="kutu"></span><span class="metin"><b>${kac(m.ad)}</b><small>${kac(m.tr)}. ${kac(m.rol)}${m.gravis ? '. Gravis' : ''}${kilit(m.id) ? '. Her kadroda var' : ''}</small></span></button>`;
    return `<div class="kart ${n ? 'secili' : ''}"><div class="satir">${opIz(m.id)}${bas}<button class="bakdugme" data-a="modelbak" data-t="${t.id}" data-m="${m.id}" aria-label="${kac(m.ad)} kartına bak">Bak</button></div>${es.map((x, i) => { const s = secenek(x); return s ? `<div class="secenek">${n > 1 ? `<p style="color:var(--murekkep)"><b>${i + 1}. ${kac(m.ad)}</b></p>` : ''}${s}</div>` : ''; }).join('')}</div>`;
  };
  const L = lider(t).length ? t.modeller.filter(m => m.lider) : [], D = t.modeller.filter(m => !m.lider);
  const tacSec = (i, ad, ac) => `<div class="kutu2"><h3>${ad}</h3><p class="soluk kucuk">${ac}</p><div class="liste iki">${t.taktikler.map(q => `<button class="kart sec ${d.tac[i] === q.id ? 'secili' : ''}" data-a="tac" data-i="${i}" data-s="${q.id}" aria-pressed="${d.tac[i] === q.id}" ${d.tac.some((z, j) => j !== i && z === q.id && (j < 2)) ? 'disabled' : ''}><span class="kutu"></span><span class="metin"><b>${q.ad}</b><small>${kac(q.k)}</small></span></button>`).join('')}</div></div>`;
  const eks = (r) => `<div class="kart ${d.ekip.includes(r.id) ? 'secili' : ''}"><div class="satir">${opIz(r.id)}<button class="sec" role="checkbox" aria-checked="${d.ekip.includes(r.id)}" data-a="ekip" data-m="${r.id}" ${!d.ekip.includes(r.id) && d.ekip.length >= mx ? 'disabled' : ''}><span class="kutu"></span><span class="metin"><b>${kac(r.ad)}</b><small>${kac(r.tr)}. ${kac(r.k)}</small></span></button><button class="bakdugme" data-a="ekipbak" data-m="${r.id}" aria-label="${kac(r.ad)} ne işe yarar">Bak</button></div></div>`;
  const ipk = 'ip.' + t.id, ipa = acik.has(ipk);
  return serit(t, `${kac(t.tr)}. ${kac(t.savas)}.`) + `<div class="ic">
  <div class="ikili"><button class="dugme" data-a="hazir">Hazır kadro kur</button><a class="dugme ${S.oyun ? 'ana' : ''}" style="text-decoration:none" href="#bak-${t.id}-karsi">Rakibim bu takım</a></div>
  <div class="kart" style="margin-top:12px" ${ipa ? 'data-acik' : ''}><details data-k="${ipk}" ${ipa ? 'open' : ''}><summary><h3>Bu takım nasıl oynanır?</h3><p class="oz">${t.nasil.length} kısa ipucu</p></summary><div class="ayrinti" style="padding-block:2px"><ol class="adimlar">${t.nasil.map(q => `<li>${bagla(kisa(q))}</li>`).join('')}</ol></div></details></div>
  <div class="bolum"><h2>Hangi modellerle oynayacaksın?</h2><b>${d.kadro.length}/${t.sayi}</b></div>
  <p>${kac(t.kadroKural)} Oyunda yalnızca seçtiklerinin silahlarını ve kurallarını görürsün.</p>${t.op ? '<p class="soluk kucuk">Köşesinde minik yıldız olanlar, rehberlerin en çok önerdiği güçlü seçenekler. Zorunlu değil. Nedenini "Bak" ile görebilirsin.</p>' : ''}
  ${L.length ? `<div class="liste iki">${L.map(satir).join('')}</div><div style="height:14px"></div>` : ''}<div class="liste iki">${D.map(satir).join('')}</div>
  ${t.taktikler ? `<div class="bolum"><h2>Chapter Tactics</h2></div>${tacSec(0, 'Ana özellik', 'Bütün takımda, bütün savaş geçerli.')}${tacSec(1, 'İkincil özellik', 'Bu da bütün takımda. Adaptive Tactics ploy\'uyla değiştirilebilir.')}${d.kadro.some(x => M(t, x.op).ektaktik) ? tacSec(2, 'Çavuşun ek özelliği', 'Yalnızca çavuşun kazanır.') : ''}` : ''}
  ${t.kustom && d.kadro.some(x => x.op === 'nob') ? `<div class="kutu2"><h3>${t.kustom.ad}</h3><div class="sira">${t.kustom.sec.map(k => `<button class="tus" data-a="kustom" data-s="${k}" aria-pressed="${d.kustom === k}">${k}</button>`).join('')}</div></div>` : ''}
  <div class="bolum"><h2>Ekipman</h2><b>${d.ekip.length}/${mx}</b></div><div class="liste iki">${t.ekipman.map(eks).join('')}</div>
  <div class="bolum"><h2>Her takımın alabildikleri</h2></div><div class="liste iki">${KT.ekipman.map(eks).join('')}</div></div>
  <div class="altcubuk" style="--t:${t.renk}"><div><span>${sorun ? `<b>${sorun}</b>` : `<b>Kadro hazır</b><br><span class="kucuk">${d.ekip.length}/${mx} ekipman</span>`}</span><button class="dugme ana" data-a="basla" ${sorun ? 'disabled' : ''}>Oyuna başla</button></div></div>`;
};

/* oyun kabuğu */
const kabuk = (sek, ic) => {
  const o = S.oyun, t = T[o.takim];
  const n = [['kadro', 'Kadrom'], ['an', 'Ne oluyor?'], ['ploy', 'Ploy'], ['takim', 'Takımım'], ['kural', 'Kurallar']];
  return `<header class="serit oyunust"><div><div class="sira1"><a class="geri" href="#" data-a="git" data-h="" style="text-decoration:none">Menü</a><h2>${kac(t.ad)}</h2><a style="min-height:44px;display:inline-flex;align-items:center;font-weight:700" href="#${S.oda ? 'masa' : 'skor'}">${S.oda ? 'Masa' : 'Skor'}</a></div>
  <div class="sira2"><button class="beyaz" data-a="turbitir">${o.tp >= 4 ? 'Oyunu bitir' : 'Turu bitir'}</button><b style="font-family:var(--dak);font-size:17px;white-space:nowrap">Tur ${o.tp}/4</b>${say('cp', `${o.cp}<small>CP</small>`, 'CP', { min: o.cp < 1 })}</div></div></header>
  <div class="ic">${ic}</div><nav class="alt" aria-label="Oyun bölümleri"><div>${n.map(([k, a]) => `<a href="#${k === 'kural' ? 'kural' : 'oyna-' + k}" ${k === sek ? 'aria-current="page"' : ''}>${ikon(k)}${a}</a>`).join('')}</div></nav>`;
};
sayfa.oyna = (sek = 'kadro') => {
  const o = S.oyun; if (!o) return sayfa.ana(); const t = T[o.takim];
  if (sek === 'kadro') {
    const haz = o.kadro.filter(x => x.w > 0 && !x.bitti && !x.is.yedek).length, bit = !haz, yed = o.kadro.filter(x => x.is.yedek).length;
    const sirali = [...o.kadro].sort((a, b) => (a.w <= 0) - (b.w <= 0));
    return kabuk('kadro', `<div class="bolum" style="margin-top:0"><h2>${bit ? 'Hepsi oynadı' : `${haz} hazır model`}</h2><button class="dugme az" data-a="rakip">Rakibe bak</button></div>${bit && yed ? '<p><b>Şimdi yedekten belirtebilirsin.</b> Turda en fazla 2 model. Koyduktan sonra "Belirdi" düğmesine bas.</p>' : ''}${bit ? '<p>Rakibin hâlâ hazır modeli varsa <a href="#oyna-an" data-a="an" data-s="counter">Counteract</a> yapabilirsin.</p>' : ''}
    <div class="liste iki">${sirali.map(x => {
      const m = M(t, x.op), v = degerler(t, m, x, o), olu = x.w <= 0;
      const isr = (t.isaret || []).filter(q => !(q.haric && m[q.haric]) && !(q.id === 'yedek' && !x.is.yedek)).map(q => `<button class="tus" data-a="isaret" data-u="${x.u}" data-s="${q.id}" ${q.id === 'yedek' ? '' : `aria-pressed="${!!x.is[q.id]}"`}>${q.id === 'yedek' ? 'Belirdi' : q.ad}</button>`).join('');
      if (olu) return `<div class="model oynadi"><div class="alt2" style="margin:0"><span><b style="font:700 17px var(--dak)">${kac(modelAdi(t, x, o.kadro))}</b><br><span class="soluk">Saf dışı</span></span><button class="tus" data-a="can" data-u="${x.u}" data-d="1">Geri al</button></div></div>`;
      const yedek = x.is.yedek;
      return `<div class="model ${x.bitti ? 'oynadi' : ''}"><a class="adi ok" style="text-decoration:none" href="#model-${x.u}"><span><b style="color:var(--murekkep)">${kac(modelAdi(t, x, o.kadro))}</b>${v.apl} aksiyon, ${v.mv}" yürür, zırh ${v.sv}+${yedek ? ', <b style="display:inline;font:inherit;font-weight:700">yedekte bekliyor</b>' : ''}${v.yarali ? ', <span class="yarali" style="display:inline">yaralı</span>' : ''}</span></a>
      <div class="alt2">${yedek ? '' : say('can', `${x.w}<small>/${v.w} can</small>`, 'Can', { v: `data-u="${x.u}"`, max: x.w >= v.w })}<span class="sira" style="gap:6px">${isr}${yedek ? '</span></div></div>' : `<button class="tus" data-a="emir" data-u="${x.u}" aria-label="Emir: ${x.emir === 'C' ? 'Conceal, gizli' : 'Engage, açıkta'}. Değiştirmek için dokun" ${x.emir === 'E' ? 'style="border-color:var(--kritik);color:var(--kritik)"' : ''}>${x.emir === 'C' ? 'Conceal' : 'Engage'}</button><button class="tus" data-a="bitti" data-u="${x.u}" aria-pressed="${x.bitti}">Oynadı</button></span></div></div>`}`;
    }).join('')}</div><p class="soluk kucuk" style="margin-top:14px">Conceal: gizli, siperdeyken vurulamaz. Engage: açıkta, ateş edip hücum edebilir. Değiştirmek için düğmeye dokun.</p>`);
  }
  if (sek === 'an') {
    const an = KT.anlar.find(a => a.id === S.an) || KT.anlar[0], uy = (r) => (r.m || []).includes(an.id);
    const bed = [], cp = [];
    t.kural.filter(r => uy(r) && (r.id !== 'repress' || o.kadro.some(x => x.op === 'subductor' || (x.op === 'proctor' && x.sec[0] === 'shield')))).forEach(r => bed.push(kart(r, { anahtar: `${t.id}.${r.id}`, kaynak: 'Takım kuralı', oyunda: true })));
    if (t.taktikler) o.tac.forEach((id, i) => { const r = t.taktikler.find(q => q.id === id); if (r && uy(r) && !(i === 2 && !o.kadro.some(x => M(t, x.op).ektaktik && x.w > 0))) bed.push(kart(r, { anahtar: `${t.id}.${r.id}.${i}`, kaynak: i === 2 ? 'Yalnızca çavuşun' : 'Chapter Tactic' })); });
    const gorulen = new Set();
    o.kadro.filter(x => x.w > 0).forEach(x => { const m = M(t, x.op);
      [...(m.aks || []), ...m.yet].filter(uy).forEach(r => { const g = m.id + r.id; if (gorulen.has(g)) return; gorulen.add(g); bed.push(kart(r, { anahtar: `m.${x.u}.${r.id}`, kaynak: m.ad, ap: r.ap, oyunda: true })); }); });
    const eks = [...t.ekipman, ...KT.ekipman].filter(r => o.ekip.includes(r.id) && uy(r)).map(r => kart(r, { anahtar: `e.${r.id}`, kaynak: 'Ekipman', oyunda: true }));
    const stratejiMi = an.id === 'tur';
    t.strateji.forEach(r => { const kul = o.kul[`${t.id}.${r.id}`]; if (stratejiMi) cp.push(kart(r, { anahtar: `${t.id}.${r.id}`, cp: 1, kaynak: 'Strategy ploy', oyunda: true })); else if (kul && uy(r)) bed.unshift(kart(r, { anahtar: `${t.id}.${r.id}`, kaynak: 'Bu tur açık' })); });
    t.catisma.filter(uy).forEach(r => cp.push(kart(r, { anahtar: `${t.id}.${r.id}`, cp: 1, kaynak: 'Firefight ploy', oyunda: true })));
    if (uy(KT.reroll)) cp.push(kart(KT.reroll, { anahtar: 'reroll', cp: 1, kaynak: 'Firefight ploy', oyunda: true }));
    return kabuk('an', `<h2 style="margin-bottom:10px">Şu an ne oluyor?</h2><div class="anlar">${KT.anlar.map(a => `<button class="an" data-a="an" data-s="${a.id}" aria-pressed="${a.id === an.id}">${a.ad}</button>`).join('')}</div>
    <div class="kart" id="anbas" style="margin-top:14px" ${S.adimAcik ? 'data-acik' : ''}><details data-adim ${S.adimAcik ? 'open' : ''}><summary><h3>Nasıl yapılır? <small>${an.ad}, ${an.alt}</small></h3></summary><div class="ayrinti" style="padding-block:2px"><ol class="adimlar">${an.adim.map(s => `<li>${bagla(kisa(s))}</li>`).join('')}</ol></div></details></div>
    ${bed.length + eks.length ? `<div class="bolum"><h2>Bedava kozların</h2></div><div class="liste iki">${bed.join('')}${eks.join('')}</div>` : ''}
    ${cp.length ? `<div class="bolum"><h2>CP ile kozların</h2><b>${o.cp} CP</b></div><div class="liste iki">${cp.join('')}</div>` : ''}
    ${bed.length + eks.length + cp.length ? '' : '<p>Bu anda takımının özel bir hamlesi yok. Yukarıdaki adımlar yeter.</p>'}`);
  }
  if (sek === 'ploy') return kabuk('ploy', `<h2>Tur başında (Strategy)</h2><p class="soluk">Tur başlarken kullanılır, etkisi tur boyunca sürer. Aynısı turda bir kez.</p><div class="liste iki">${t.strateji.map(r => kart(r, { anahtar: `${t.id}.${r.id}`, cp: 1, oyunda: true })).join('')}</div>
  <div class="bolum"><h2>Oyun sırasında (Firefight)</h2></div><p class="soluk">Tam o anda kullanılır. Aynısı turda bir kez.</p><div class="liste iki">${[...t.catisma, KT.reroll].map(r => kart(r, { anahtar: r.id === 'reroll' ? 'reroll' : `${t.id}.${r.id}`, cp: 1, oyunda: true })).join('')}</div>`);
  // takım
  const kalkanli = o.kadro.some(x => x.op === 'subductor' || (x.op === 'proctor' && x.sec[0] === 'shield')), gm = new Set();
  const ozel = o.kadro.flatMap(x => { const m = M(t, x.op); if (gm.has(m.id)) return []; gm.add(m.id); return [...(m.aks || []), ...m.yet].map(r => kart(r, { anahtar: `m.${x.u}.${r.id}`, kaynak: m.ad, ap: r.ap, oyunda: true })); });
  const ek = [...t.ekipman, ...KT.ekipman].filter(r => o.ekip.includes(r.id));
  return kabuk('takim', `<h2 style="margin-bottom:10px">Takım kuralların</h2><div class="liste iki">${t.kural.filter(r => r.id !== 'repress' || kalkanli).map(r => kart(r, { anahtar: `${t.id}.${r.id}`, oyunda: true })).join('')}</div>
  ${ozel.length ? `<div class="bolum"><h2>Seçtiğin modellerin özel kuralları</h2></div><div class="liste iki">${ozel.join('')}</div>` : ''}
  ${t.taktikler ? `<div class="bolum"><h2>Chapter Tactic'lerin</h2></div><div class="liste iki">${o.tac.map((id, i) => { const r = t.taktikler.find(q => q.id === id); return r ? kart(r, { anahtar: `${t.id}.${r.id}.${i}`, kaynak: ['Ana', 'İkincil', 'Yalnızca çavuşun'][i] }) : ''; }).join('')}</div>
  <p style="margin-top:10px"><label for="ikincil">Adaptive Tactics kullandıysan ikincili buradan değiştir (tur bitince eskisine döner):</label><select id="ikincil" data-c="ikincil">${t.taktikler.filter(q => q.id !== o.tac[0]).map(q => `<option value="${q.id}" ${q.id === o.tac[1] ? 'selected' : ''}>${q.ad}, ${q.tr}</option>`).join('')}</select></p>` : ''}
  <div class="bolum"><h2>Ekipmanın</h2></div>${ek.length ? `<div class="liste iki">${ek.map(r => kart(r, { anahtar: `e.${r.id}`, oyunda: true })).join('')}</div>` : '<p>Ekipman seçmedin.</p>'}
  <div class="bolum"><h2>Bu takımla oynama ipuçları</h2></div><div class="kutu2" style="margin-top:0"><ol class="adimlar">${t.nasil.map(s => `<li>${bagla(kisa(s))}</li>`).join('')}</ol></div>
  <div class="bolum"></div><button class="dugme genis" data-a="oyunsil">Bu oyunu kapat</button>`);
};
sayfa.model = (u) => {
  const o = S.oyun, x = o && o.kadro.find(q => q.u === +u); if (!x) return o ? sayfa.oyna() : sayfa.ana();
  const t = T[o.takim], m = M(t, x.op);
  const vex = t.id === 'legion' && !m.piro && o.kadro.some(q => q.op === 'ancient' && q.w > 0) || (t.id === 'legion' && m.id === 'spectral');
  return kabuk('kadro', `<a href="#oyna-kadro" class="geri" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-weight:700">Kadrom</a><h1 style="font-size:28px">${kac(modelAdi(t, x, o.kadro))}</h1><p class="soluk" style="margin:4px 0 0">${kac(m.tr)}. ${kac(m.rol)}.</p>
  <div class="sira" style="margin-top:12px">${say('can', `${Math.max(0, x.w)}<small>/${m.w} can</small>`, 'Can', { v: `data-u="${x.u}"`, max: x.w >= m.w, min: x.w <= 0 })}<button class="tus" data-a="emir" data-u="${x.u}">${x.emir === 'C' ? 'Conceal' : 'Engage'}</button><button class="tus" data-a="bitti" data-u="${x.u}" aria-pressed="${x.bitti}">Oynadı</button>${vex ? `<button class="tus" data-a="isaret" data-u="${x.u}" data-s="vex" aria-pressed="${!!x.is.vex}">+1 seviye (bu tur)</button>` : ''}</div>${modelIcerik(t, m, x, o)}`);
};

/* kurallar */
function kuralGovde(b) {
  if (b.adim) return `<ol class="adimlar">${b.adim.map(s => `<li>${bagla(kisa(s))}</li>`).join('')}</ol>${ipucu(b.ip)}`;
  if (b.ozel === 'aksiyon') return `<div class="liste iki">${KT.aksiyonlar.map(a => `<div class="kart silah"><h3>${a.ad}<small>${a.tr}, ${a.ap} AP</small></h3><p style="margin:6px 0 4px">${bagla(kisa(a.t))}</p><p class="kucuk" style="margin:0"><b>Yapamazsın:</b> ${bagla(kisa(a.y))}</p></div>`).join('')}</div>`;
  if (b.ozel === 'hedef') return hedefGovde();
  if (b.ozel === 'silah') return `<p><label for="ara">Kartta gördüğün kuralı yaz</label><input type="search" id="ara" data-c="ara" placeholder="Örneğin lethal" autocomplete="off"></p><div class="liste iki" id="sozluk">${KT.silahKurallari.map((r, i) => `<div class="kart silah" data-ara="${kac((r.ad + ' ' + r.tr).toLocaleLowerCase('tr') + ' ' + r.ad.toLowerCase())}"><h3>${r.ad === 'Heavy' && r.k.includes('$x') ? 'Heavy (x only)' : r.ad === 'Torrent' && r.k.startsWith('Alev') ? 'Torrent 0"' : r.ad + (/\$x/.test(r.k + r.t) ? ' x' : '')}<small>${r.tr}${r.oz ? ', takıma özel' : ''}</small></h3><div style="margin-top:6px">${yaz(r.t.replace(/\$x/g, 'x'), r.ad)}</div>${ipucu(r.ip)}</div>`).join('')}</div>`;
  if (b.ozel === 'terim') return `<div class="liste iki">${KT.terimler.map(r => `<div class="kart silah"><h3>${kac(r.en || r.ad)}<small>${kac(r.en ? r.ad : r.tr)}</small></h3><div style="margin-top:6px">${yaz(r.t, r.ad)}</div></div>`).join('')}</div>`;
  return yaz(b.t) + ipucu(b.ip);
}
sayfa.kural = (id) => {
  const b = KT.kurallar.find(k => k.id === id);
  const ic = b ? `<a href="#kural" class="geri" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-weight:700">Kurallar</a><h1 style="font-size:30px;margin-bottom:14px">${b.ad}</h1>${['aksiyon', 'silah', 'terim'].includes(b.ozel) ? kuralGovde(b) : `<div class="kutu2">${kuralGovde(b)}</div>`}`
    : `<h1 style="margin-bottom:12px">Kurallar</h1>${KT.kurallar.map(k => `<a class="yol" style="text-decoration:none" href="#kural-${k.id}"><span><b>${k.ad}</b>${k.alt}</span></a>`).join('')}`;
  return S.oyun ? kabuk('kural', ic) : `<div class="ic"><a href="#" data-a="git" data-h="" class="geri" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-weight:700">Ana ekran</a>${ic}</div>`;
};
let H = {};
const hSoru = [
  { k: 'emir', s: 'Senin modelin hangi emirde?', c: [['E', 'Engage'], ['S', 'Conceal, silahı Silent'], ['C', 'Conceal']], dur: { C: 'Conceal emrindeki model ateş edemez. Yalnızca Silent yazan silahlar gizliyken kullanılır.' } },
  { k: 'dip', s: 'Senin modelinin dibinde (1") düşman var mı?', c: [['h', 'Yok'], ['e', 'Var']], dur: { e: 'Dibinde düşman varken ateş edilemez. Dövüş veya Fall Back yap. (Arbites Vigilant bunun dışındadır.)' } },
  { k: 'gor', s: 'Modelinin gözünden bakınca hedefin bir parçası görünüyor mu?', c: [['e', 'Görünüyor'], ['h', 'Görünmüyor']], dur: { h: 'Görmediğin hedefe ateş edemezsin.' } },
  { k: 'dost', s: 'Hedefin dibinde (1") senin başka bir modelin var mı?', c: [['h', 'Yok'], ['e', 'Var']], dur: { e: 'Dostun hedefle boğuşurken ateş edemezsin. (Exaction Squad edebilir.)' } },
  { k: 'hemir', s: 'Hedef hangi emirde?', c: [['E', 'Engage'], ['C', 'Conceal']] },
  { k: 'yuk', s: 'Yükseklik farkı var mı? (Üst kat, çatı, platform)', c: [['a', 'Yok veya 2"ten az'], ['b2', 'Ben en az 2" yukarıdayım'], ['b4', 'Ben en az 4" yukarıdayım'], ['h', 'Hedef yukarıda']] },
  { k: 'arazi', s: () => H.yuk === 'h' ? 'Hedefin 1" yakınında, aranızda duran bir arazi var mı? Önündeki korkuluk ve bastığı katın kenarı da sayılır.' : 'Hedefin 1" yakınında, aranızda duran bir arazi var mı?', c: [['h', 'Yok'], ['e', 'Var']] },
  { k: 'yakin', s: 'Aranız 2" veya daha az mı?', c: [['h', 'Hayır, daha uzak'], ['e', 'Evet']], kos: () => H.arazi === 'e' },
  { k: 'tip', s: 'Hedefi saklayan arazi hangisi? İkisi de varsa Heavy seç.', c: [['l', 'Light (barikat, alçak duvar)'], ['h', 'Heavy (bina, büyük duvar)']], kos: () => H.hemir === 'C' && H.arazi === 'e' && H.yakin === 'h' && /^b/.test(H.yuk) },
];
function hedefGovde() {
  let c = '', son = '';
  for (const q of hSoru) {
    if (q.kos && !q.kos()) continue;
    c += `<p style="margin:12px 0 6px"><b>${bagla(kisa(typeof q.s === 'function' ? q.s() : q.s))}</b></p><div class="sira">${q.c.map(([v, a]) => `<button class="tus" data-a="hedef" data-k="${q.k}" data-s="${v}" aria-pressed="${H[q.k] === v}">${a}</button>`).join('')}</div>`;
    if (H[q.k] === undefined) break;
    if (q.dur && q.dur[H[q.k]]) { son = `<div class="karar hayir">Hayır, vuramazsın<p>${q.dur[H[q.k]]}</p></div>`; break; }
    const ust = /^b/.test(H.yuk), sip = H.arazi === 'e' && H.yakin === 'h', tipSor = sip && H.hemir === 'C' && ust;
    if (q.k === 'arazi' && H.arazi === 'h' || q.k === 'yakin' && !tipSor || q.k === 'tip') {
      if (sip && H.hemir === 'C' && !(ust && H.tip === 'l')) {
        son = `<div class="karar hayir">Hayır, vuramazsın<p>Hedef siperde ve gizli. ${ust ? 'Yukarıdan ateş etmek yalnızca Light arazinin arkasını açar, Heavy arazinin arkasını açmaz. ' : ''}2" yakınına sokul, arkasına dolan${ust ? '' : ', en az 2" yukarı çık (arkasında durduğu arazi Light ise)'} veya Seek yazan bir silah kullan.</p></div>`;
        break;
      }
      const l = [];
      if (ust && H.hemir === 'E') l.push(H.yuk === 'b4' ? '<b>Yükseklik avantajın var:</b> Silahın Accurate 2 kazanır, 2 zarı atmadan isabet say.' : '<b>Yükseklik avantajın var:</b> Silahın Accurate 1 kazanır, 1 zarı atmadan isabet say.');
      if (ust && H.hemir === 'C') l.push(sip ? '<b>Yukarıdan gördüğün için</b> hafif siper onu saklamıyor. Ama rakip daha iyi savunur: ya 2 zarı atmadan başarılı sayar ya da 1 zarı atmadan kritik başarı sayar.' : 'Yükseklik burada ek isabet vermez, çünkü hedef Conceal emrinde.');
      if (!(ust && H.hemir === 'C' && sip)) l.push(sip ? '<b>Hedef siperde:</b> 1 savunma zarını atmadan başarılı sayar.' : 'Hedef siperde değil, savunma zarlarının hepsini atmak zorunda.');
      if (sip) l.push('Silahında Saturate varsa siperin hiçbir faydası olmaz.');
      l.push(H.yuk === 'a' ? '<b>Perde:</b> Arada ikinize de 1"ten uzak bir Heavy arazi varsa 1 isabetin çöpe gider, kritiklerin normale döner.' : '<b>Perde:</b> Üstünde durduğunuz binanın kendi parçaları perde sayılmaz. Arada ikinize de 1"ten uzak <b>başka</b> bir Heavy arazi varsa 1 isabetin çöpe gider, kritiklerin normale döner.');
      son = `<div class="karar evet">Evet, ateş et!<ul style="font-weight:400;margin:6px 0 0">${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
      break;
    }
  }
  return c + son + (Object.keys(H).length ? '<button class="dugme az" style="margin-top:14px" data-a="hsifir">Baştan sor</button>' : '');
}

/* skor */
const derece = (boy, n) => { const e = KT.killOp[boy]; return e ? e.filter(x => n >= x).length : 0; };
const boySay = (b) => T[b] ? T[b].sayi : +b;
sayfa.skor = () => {
  const k = S.skor, iki = k.mod === '1v1', mod = [['1v1', '1\'e 1'], ['2v2', '2\'ye 2'], ['3', '3 kişi'], ['4', '4 kişi']];
  const dm = k.dm && ['3', '4'].includes(k.mod), puan = k.o.map((p, i) => { if (dm) return p.dus || 0; if (!iki) return p.crit + p.elim; const r = k.o[1 - i]; const g = derece(boySay(r.boy), p.kill), rg = derece(boySay(p.boy), r.kill); return p.crit + g + (k.son && g > rg ? 1 : 0); });
  const en = Math.max(...puan);
  const ic = `<h1 style="margin-bottom:12px">Skor</h1><div class="sekmeler" role="group" aria-label="Oyuncu sayısı">${mod.map(([m, a]) => `<button class="tus" data-a="mod" data-s="${m}" aria-pressed="${k.mod === m}">${a}</button>`).join('')}</div>
  ${['3', '4'].includes(k.mod) ? `<div class="sira" style="margin:0 0 12px" role="group" aria-label="Puanlama"><button class="tus" data-a="skdm" data-s="" aria-pressed="${!dm}">Görevli oyun</button><button class="tus" data-a="skdm" data-s="1" aria-pressed="${!!dm}">Deathmatch</button></div>${dm ? '<p>Görev yok, herkes herkese karşı. Düşürdüğün her model 1 puan, kartında canı 12 veya daha fazla yazan model 2 puan. 4. turun sonunda en çok puanı olan kazanır.</p>' : ''}` : ''}
  <div class="skor">${k.o.map((p, i) => { const v = `data-i="${i}"`; const g = iki ? derece(boySay(k.o[1 - i].boy), p.kill) : 0; return `<div class="kart silah"><div style="display:flex;justify-content:space-between;gap:12px;align-items:center"><input type="text" id="ad${i}" aria-label="Oyuncu adı" data-c="ad" ${v} value="${kac(p.ad)}" maxlength="24"><span class="toplam" ${puan[i] === en && en > 0 ? 'style="color:var(--iyi)"' : ''}>${puan[i]}</span></div>
  ${iki ? `<p style="margin:10px 0 4px"><label for="boy${i}">Takımı</label><select id="boy${i}" data-c="boy" ${v}>${KT.takimlar.map(t => `<option value="${t.id}" ${p.boy === t.id ? 'selected' : ''}>${t.ad} (${t.sayi} model)</option>`).join('')}${Object.keys(KT.killOp).map(n => `<option value="${n}" ${p.boy === n ? 'selected' : ''}>Başka takım, ${n} model</option>`).join('')}</select></p>` : ''}
  ${dm ? `<div class="sayac"><b>Düşürdükleri</b>${say('skdus', p.dus || 0, 'Düşürdükleri', { v, min: !p.dus })}</div></div>` : `<div class="sayac"><span><b>Görev puanı</b><br><span class="soluk kucuk">Crit op</span></span>${say('skcrit', p.crit, 'Görev puanı', { v, min: !p.crit })}</div>
  ${iki ? `<div class="sayac"><span><b>Düşürdüğü düşman</b><br><span class="soluk kucuk">Kill op: ${g} puan</span></span>${say('skkill', p.kill, 'Düşürdüğü', { v, min: !p.kill })}</div>` : `<div class="sayac"><span><b>Düşürme puanı</b><br><span class="soluk kucuk">Tur sonunda birinci 2, ikinci 1</span></span>${say('skelim', p.elim, 'Düşürme puanı', { v, min: !p.elim })}</div>`}</div>`}`; }).join('')}</div>
  <div class="sira" style="margin-top:14px">${iki ? `<button class="tus" data-a="skson" aria-pressed="${k.son}">Oyun bitti: çok düşürene +1</button>` : ''}<button class="tus" data-a="sksifir">Skoru sıfırla</button></div>
  <p style="margin-top:16px" class="soluk">Puanlar nasıl alınır? <a href="#kural-gorev">Görev ve puan</a>${iki ? '' : ', <a href="#kural-coklu">kalabalık masa kuralları</a>'}</p>`;
  return `<div class="ic"><a href="#${S.oyun ? 'oyna-kadro' : ''}" ${S.oyun ? '' : 'data-a="git" data-h=""'} class="geri" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-weight:700">${S.oyun ? 'Oyunuma dön' : 'Ana ekran'}</a>${ic}</div>`;
};

/* ortak masa */
const geriLink = () => `<a href="#${S.oyun ? 'oyna-kadro' : ''}" ${S.oyun ? '' : 'data-a="git" data-h=""'} class="geri" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-weight:700">${S.oyun ? 'Oyunuma dön' : 'Ana ekran'}</a>`;
const ayakta = (g) => g.kadro.filter(x => x.w > 0).length;
sayfa.masa = (kod) => {
  if (!AG) return `<div class="ic">${geriLink()}<h1>Birlikte oyna</h1><p style="margin-top:12px">Kodla ortak masa bu sayfada çalışmıyor. Uygulamanın kendi sitesindeki sürümünü açman gerekiyor.</p></div>`;
  if (!S.oda) return `<div class="ic">${geriLink()}<h1>Birlikte oyna</h1><p style="margin:10px 0 16px">Biriniz masa kurup kodu söylesin, diğerleri kodu yazıp katılsın. Herkes kendi takımını kendi telefonundan yönetir, diğerlerinin canını, CP'sini ve turunu canlı görür.</p>
    <p><label for="masaad"><b>Adın</b></label><input type="text" id="masaad" maxlength="20" autocomplete="nickname" value="${kac(S.ad || '')}"></p>
    <div class="kutu2"><h3>Koda katıl</h3><p><label for="masakod">6 haneli kod</label><input type="text" id="masakod" maxlength="7" autocapitalize="characters" autocomplete="off" spellcheck="false" style="font:700 26px var(--dak);letter-spacing:.12em;text-transform:uppercase" value="${kac(AG.temizKod(kod))}"></p><button class="dugme ana genis" data-a="masakatil">Katıl</button></div>
    <div class="kutu2"><h3>Yeni masa</h3><p>Kod sana verilecek.</p><button class="dugme genis" data-a="masakur" ${masaMesaj === 'kur' ? 'disabled' : ''}>${masaMesaj === 'kur' ? 'Masa kuruluyor...' : 'Masa kur'}</button></div>
    ${masaMesaj && masaMesaj !== 'kur' ? `<p class="yarali" role="alert">${kac(masaMesaj)}</p>` : ''}</div>`;
  const d = S.oda, ben = { ad: d.ad, p: d.p, oyun: S.oyun }, l = [['', ben], ...Object.entries(OY)], iki = l.length === 2;
  const dusen = (g) => g ? g.kadro.length - ayakta(g) : 0, bitti = l.some(([, y]) => y.p.son);
  const drc = l.map(([, y], i) => { if (!iki) return 0; const r = l[1 - i][1].oyun; return r ? derece(r.kadro.length, dusen(r)) : 0; });
  const puan = l.map(([, y], i) => y.p.crit + (iki ? drc[i] + (bitti && drc[i] > drc[1 - i] ? 1 : 0) : y.p.elim)), en = Math.max(...puan);
  return `<div class="ic">${geriLink()}<h1 style="font-size:30px">Masa</h1>
  <div class="kutu2" style="text-align:center"><p style="margin:0">Masanın kodu</p><p style="font:700 42px/1.1 var(--dak);letter-spacing:.1em;margin:4px 0 8px">${kac(d.kod)}</p><div class="sira" style="justify-content:center"><button class="dugme az" data-a="masakopya">Davet linkini kopyala</button></div><p class="kucuk ${bagliMi ? '' : 'yarali'}" style="margin:10px 0 0">${bagliMi ? `Bağlı, ${l.length} kişi` : 'Bağlantı kuruluyor. Oyunun telefonunda kayıtlı, devam edebilirsin.'}</p></div>
  <div class="liste iki">${l.map(([pid, y], i) => { const g = y.oyun, t = g && T[g.takim]; return `<div class="kart silah"><div style="display:flex;gap:12px;align-items:center">${t ? `<span style="flex:none;width:52px;height:52px;padding:6px;border-radius:6px;background:${t.renk};color:${t.vurgu};--t:${t.renk}">${amblem(t.id)}</span>` : ''}<span style="flex:1"><h3>${kac(y.ad)}${pid ? '' : ' (sen)'}<small>${t ? `${kac(t.ad)}, ${g.tp}. tur, ${g.cp} CP` : 'Takımını henüz kurmadı'}</small></h3></span><span class="toplam" ${puan[i] === en && en > 0 ? 'style="color:var(--iyi)"' : ''}>${puan[i]}</span></div>
    ${g ? `<p style="margin:8px 0 0">${ayakta(g)}/${g.kadro.length} model ayakta${iki ? `. Düşürme puanı: ${drc[i]}` : ''}</p>` : ''}
    ${pid ? (g ? `<a class="dugme az genis" style="margin-top:10px;text-decoration:none" href="#oyuncu-${kac(pid)}">Takımına bak</a>` : '') : `<div class="sayac"><b>Görev puanın</b>${say('masapuan', y.p.crit, 'Görev puanın', { v: 'data-k="crit"', min: !y.p.crit })}</div>${iki ? '' : `<div class="sayac"><b>Düşürme puanın</b>${say('masapuan', y.p.elim, 'Düşürme puanın', { v: 'data-k="elim"', min: !y.p.elim })}</div>`}${g ? '' : '<a class="dugme az genis ana" style="margin-top:8px;text-decoration:none" href="#" data-a="git" data-h="">Takımını seç</a>'}`}</div>`; }).join('')}</div>
  <div class="sira" style="margin-top:14px">${iki ? `<button class="tus" data-a="masason" aria-pressed="${!!d.p.son}">Oyun bitti: çok düşürene +1</button>` : ''}<button class="tus" data-a="masaayril">Masadan ayrıl</button></div>
  <p class="soluk kucuk" style="margin-top:14px">${iki ? 'Düşürme puanı, rakibin sıfıra inen modellerinden kendiliğinden hesaplanır.' : "2'ye 2 oynuyorsanız ortakların puanlarını toplayın. Deathmatch oynuyorsanız yalnızca düşürme puanını kullanın."}</p></div>`;
};
sayfa.oyuncu = (pid) => {
  const y = OY[pid], o = y && y.oyun; if (!o) return `<div class="ic"><a class="geri" href="#masa" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-weight:700">Masa</a><p>${S.oda ? 'Oyuncunun bilgisi bekleniyor.' : 'Bir masada değilsin.'}</p></div>`;
  const t = T[o.takim], acikP = t.strateji.filter(r => o.kul[`${t.id}.${r.id}`]);
  return `<div style="--t:${t.renk};--v:${t.vurgu}">` + serit(t, `${kac(y.ad)}. ${o.tp}. tur, ${o.cp} CP.`, S.oyun ? 'oyna-kadro' : 'masa', S.oyun ? 'Oyunuma dön' : 'Masa') + `<div class="ic"><div class="ikili"><a class="dugme az" style="text-decoration:none" href="#bak-${t.id}-karsi">Ona karşı ipuçları</a><a class="dugme az" style="text-decoration:none" href="#masa">Masa ve puanlar</a></div>
  ${acikP.length ? `<div class="bolum"><h2>Bu tur açık ploy'ları</h2></div><div class="liste iki">${acikP.map(r => kart(r, { anahtar: `b.${t.id}.${r.id}` })).join('')}</div>` : ''}
  <div class="bolum"><h2>Modelleri</h2><b>${ayakta(o)}/${o.kadro.length}</b></div><div class="liste iki">${o.kadro.map((x, i) => { const v = degerler(t, M(t, x.op), x, o), olu = x.w <= 0; return `<div class="model ${x.bitti || olu ? 'oynadi' : ''}" style="padding-block:6px"><button class="adi ok" data-a="uzakmodel" data-p="${kac(pid)}" data-i="${i}"><span><b style="color:var(--murekkep)">${kac(modelAdi(t, x, o.kadro))}</b>${olu ? 'Saf dışı' : x.is.yedek ? 'Yedekte bekliyor' : `<strong style="color:var(--murekkep)">${x.w}/${v.w} can</strong>, zırh ${v.sv}+, ${x.emir === 'C' ? 'Conceal' : '<span class="yarali">Engage</span>'}${x.bitti ? ', oynadı' : ', hazır'}${v.yarali ? ', <span class="yarali">yaralı</span>' : ''}${x.is.riled ? ', Riled' : ''}`}</span></button></div>`; }).join('')}</div>
  <div class="bolum"><h2>Ekipmanı</h2></div><div class="liste iki">${[...t.ekipman, ...KT.ekipman].filter(r => o.ekip.includes(r.id)).map(r => kart(r, { anahtar: `b.${t.id}.${r.id}` })).join('') || '<p>Ekipman seçmemiş.</p>'}</div></div></div>`;
};

/* ---------- PENCERELER ---------- */
const perde = $('#perde'); let pencere = null, onceki = null;
const yigin = []; // bir pencereden diğerine geçince kapatınca geri dönülsün
function ac(baslik, cizici, takim) { if (!pencere) onceki = document.activeElement; else if (pencere.takim) yigin.push(pencere); const eski = $('.pencere', perde); if (eski) eski.remove(); pencere = { baslik, cizici, takim }; ciz2(); const k = $('.kapat', perde); if (k) k.focus({ preventScroll: true }); }
function ciz2() {
  if (!pencere) return; const eski = $('.pencere', perde), y = eski ? eski.scrollTop : 0;
  const t = T[pencere.takim || (S.oyun || S.taslak || {}).takim], onceT = cizTakim; cizTakim = t || null; perde.hidden = false; document.body.style.overflow = 'hidden';
  perde.innerHTML = `<div class="pencere" role="dialog" aria-modal="true" aria-label="${kac(pencere.baslik)}" style="${t ? `--t:${t.renk};--v:${t.vurgu};` : ''}${eski ? 'animation:none' : ''}"><div class="pbas"><h2>${kac(pencere.baslik)}</h2><button class="kapat" data-a="kapat" aria-label="Kapat">×</button></div>${pencere.cizici()}</div>`;
  $('.pencere', perde).scrollTop = y; cizTakim = onceT;
}
function kapat(hepsi) { if (!pencere) return; if (hepsi !== true && yigin.length) { $('.pencere', perde).remove(); pencere = yigin.pop(); return ciz2(); } yigin.length = 0; pencere = null; perde.hidden = true; perde.innerHTML = ''; document.body.style.overflow = ''; if (onceki && onceki.isConnected) onceki.focus({ preventScroll: true }); }
let bz; function bildir(m, geri) { const b = $('#bildirim'); clearTimeout(bz); b.innerHTML = `<div><span>${kac(m)}</span>${geri ? '<button data-a="gerial">Geri al</button>' : ''}</div>`; bz = setTimeout(() => { b.innerHTML = ''; }, geri ? 9000 : 3500); }

/* ploy, ekipman veya takım kuralından gelen geçici silah kuralları */
const EK = { r: ['Balanced', 'Ceaseless', 'Relentless', 'Punishing', 'Rending', 'Severe', 'Lethal 5+', 'Devastating 1', 'Piercing 1', 'Piercing Crits 1', 'Saturate'], m: ['Balanced', 'Ceaseless', 'Relentless', 'Punishing', 'Rending', 'Severe', 'Lethal 5+', 'Shock', 'Brutal'] };
const ekKutu = (q) => `<details ${q.ek.length ? 'open' : ''}><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer"><b style="text-decoration:underline">Ploy veya ekipmanla gelen kural var mı?</b></summary><div class="sira" style="margin-bottom:10px">${EK[q.s0.g].filter(k => !q.s0.k.includes(k)).map(k => `<button class="tus" data-a="ekkural" data-k="${k}" aria-pressed="${q.ek.includes(k)}">${k}</button>`).join('')}</div></details>`;
/* adım adım atış */
let A = null;
function atisSonuc() {
  const s = A.s, acc = Math.min(A.yuk || 0, s.a); let n = A.n + acc, c = A.c;
  if (A.perde) { n = Math.max(0, n + c - 1); c = 0; }
  const pc = s.k.map(k => k.match(/^Piercing Crits (\d)/)).find(Boolean), p = s.k.map(k => k.match(/^Piercing (\d)/)).find(Boolean);
  const sat = s.k.some(k => /^Saturate/.test(k)), dev = s.k.map(k => k.match(/Devastating (\d)/)).find(Boolean);
  const zar = Math.max(0, 3 - (p ? +p[1] : 0) - (pc && c > 0 ? +pc[1] : 0));
  // siper hakkı: n = 1 normal, nn = 2 normal, k = 1 kritik (yukarıdan vurulan gizli hedef, Stealthy, Camo Cloak)
  const oto = sat || !A.siper ? 0 : Math.min(zar, A.siper === 'nn' ? 2 : 1);
  const sn = A.sn + (A.siper === 'k' ? 0 : oto), sc = A.sc + (A.siper === 'k' ? oto : 0); let en = Infinity;
  // savunan için en iyi blok: kritik savunma kritiği veya normali, 1 normal normali, 2 normal kritiği durdurur
  for (let i = 0; i <= Math.min(sc, c); i++) for (let j = 0; j <= Math.min(Math.floor(sn / 2), c - i); j++) { const nn = Math.max(0, n - (sc - i) - (sn - 2 * j)); en = Math.min(en, nn * s.n + (c - i - j) * s.c); }
  const d = dev ? +dev[1] * c : 0;
  return { n, c, zar, oto, acc, at: zar - oto, sat, d, hasar: en + d };
}
function atisNot(s) {
  const l = []; const v = (re) => s.k.some(k => re.test(k));
  if (v(/^Accurate/)) l.push('Accurate: garanti isabetleri zar atmadan say.');
  if (v(/^Relentless/)) l.push('Relentless: istediğin zarları bir kez yeniden at.'); if (v(/^Ceaseless/)) l.push('Ceaseless: bir sayı seç, o sayıyı gösteren zarları yeniden at.'); if (v(/^Balanced/)) l.push('Balanced: 1 zarı yeniden at.');
  if (v(/^Punishing/)) l.push('Punishing: kritiğin varsa 1 ıskanı normal isabet say.'); if (v(/^Rending/)) l.push('Rending: kritiğin varsa 1 normal isabetini kritik say.'); if (v(/^Severe/)) l.push('Severe: hiç kritiğin yoksa 1 normal isabetini kritik say.');
  return l;
}
function atisCiz() {
  const s = A.s, r = atisSonuc(), c = esik(s), not = atisNot(s), men = s.k.find(k => /^Range/.test(k)), cok = s.k.filter(k => /^(Blast|Torrent [1-9]|Salvo|Spray|Burn)/.test(k));
  const sec = (k, v, a) => `<button class="tus" data-a="asec" data-k="${k}" data-s="${v}" aria-pressed="${String(A[k]) === String(v)}">${a}</button>`;
  const tik = (k, a) => `<button class="tus" data-a="atik" data-k="${k}" aria-pressed="${A[k]}">${a}</button>`;
  return `<p class="soluk">${kac(A.ad)}, ${kac(s.ad)}</p>
  <div class="kutu2"><h3>1. Hedefini seç</h3><p>${men ? `En fazla ${men.match(/\d+/)[0]}" uzakta. ` : ''}Görmen gerekir. Conceal emrindeyse siperde olmamalı. Dibinde dostun olmamalı.</p><p style="margin-bottom:6px"><b>Siper hakkı</b></p><div class="sira">${sec('siper', '', 'Yok')}${sec('siper', 'n', 'Siperde')}${sec('siper', 'nn', '2 siper hakkı')}${sec('siper', 'k', 'Kritik siper hakkı')}</div>${['nn', 'k'].includes(A.siper) ? '<p class="kucuk" style="margin:8px 0 0">Yukarıdan vurulan gizli hedef veya Stealthy gibi özelliği olan model, bu ikisinden birini seçer.</p>' : ''}
  <p style="margin:12px 0 6px"><b>Yükseklik</b> (hedef Engage ise)</p><div class="sira">${sec('yuk', 0, 'Fark yok')}${sec('yuk', 1, '2" yukarıdayım')}${sec('yuk', 2, '4" yukarıdayım')}</div><div class="sira" style="margin-top:12px">${tik('perde', 'Hedef perdelenmiş')}</div></div>
  <div class="kutu2"><h3>2. ${s.a - r.acc} zar at</h3>${r.acc ? `<p><b>${r.acc} isabet</b> yükseklikten hazır, uygulama ekledi (Accurate ${r.acc}).</p>` : ''}${ekKutu(A)}${zarSeridi(s.h, c)}${not.length ? `<ul>${not.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<p class="soluk kucuk">Yeniden atmaları ve ploy'ları yaptıktan sonraki son hâli gir.</p>
  <div class="sayac"><b>Normal isabet</b>${say('asay', A.n, 'Normal isabet', { v: 'data-k="n"', min: !A.n, max: A.n + A.c >= s.a + 2 })}</div><div class="sayac"><b style="color:var(--kritik)">Kritik</b>${say('asay', A.c, 'Kritik', { v: 'data-k="c"', min: !A.c, max: A.n + A.c >= s.a + 2 })}</div>
  ${A.perde ? '<p class="kucuk" style="margin:6px 0 0">Perdelenmiş: 1 isabet düşüldü, kritikler normal sayıldı.</p>' : ''}</div>
  <div class="kutu2"><h3>3. Rakip ${r.at} zar atar</h3><p>${r.oto ? `Siper hakkıyla ${r.oto} ${A.siper === 'k' ? 'kritik ' : ''}başarıyı atmadan aldı, uygulama ekledi. ` : ''}${A.siper && r.sat ? 'Saturate var, siper hakkı yok. ' : ''}Zırh (Save) değeri ve üstü başarı, 6 kritik.</p>
  <div class="sayac"><b>Attığı normal başarı</b>${say('asay', A.sn, 'Rakibin normal başarısı', { v: 'data-k="sn"', min: !A.sn, max: A.sn + A.sc >= 4 })}</div><div class="sayac"><b style="color:var(--kritik)">Attığı kritik başarı</b>${say('asay', A.sc, 'Rakibin kritik başarısı', { v: 'data-k="sc"', min: !A.sc, max: A.sn + A.sc >= 4 })}</div></div>
  <div class="sonuc"><b class="buyuk">${r.hasar} hasar</b>${r.d ? `Bunun ${r.d} tanesi Devastating'den, bloklanamaz. ` : ''}Rakip en iyi şekilde blokladı varsayıldı. Hasar azaltan kuralı varsa şimdi uygular.</div>
  ${cok.length ? `<p style="margin-top:12px"><b>${cok.map(k => k.replace('*', '')).join(', ')}:</b> ${cok.map(k => kac(kuralOz(k))).join(' ')} Her hedef için bu ekranı yeniden doldur.</p>` : ''}
  ${s.k.some(k => /^Hot/.test(k)) ? `<p><b>Hot:</b> Şimdi 1 zar at. ${s.h}'ten küçükse kendi modelin zarın iki katı hasar alır.</p>` : ''}${s.k.some(k => /^Stun/.test(k)) && r.c ? '<p><b>Stun:</b> Hedefin APL\'si sonraki aktivasyonunun sonuna kadar 1 azaldı.</p>' : ''}${s.k.some(k => /^Poison/.test(k)) && r.hasar - r.d > 0 ? '<p><b>Poison:</b> Hedef zehir token\'ı aldı.</p>' : ''}
  <button class="dugme genis" style="margin-top:12px" data-a="asifir">Sayıları sıfırla</button>`;
}
/* adım adım dövüş */
let D = null;
function dovusCiz() {
  const s = D.s, c = esik(s), x = S.oyun.kadro.find(q => q.u === D.u), not = atisNot(s), v = (re) => s.k.some(k => re.test(k)), cift = v(/^(Shield|Repress)/);
  const bitti = D.basladi && !(D.n + D.c + D.rn + D.rc); let ben = D.sira === 'b'; if (ben && !(D.n + D.c)) ben = false; else if (!ben && !(D.rn + D.rc)) ben = true;
  const b = (h, a, ok) => `<button class="dugme az genis" data-a="dhamle" data-h="${h}" ${ok ? '' : 'disabled'}>${a}</button>`;
  const sayac = (k, a, kr) => `<div class="sayac"><b ${kr ? 'style="color:var(--kritik)"' : ''}>${a}</b>${say('dsay', D[k], a, { v: `data-k="${k}"`, min: !D[k], max: D[k] > 7 })}</div>`;
  let ic = '';
  if (!D.basladi) ic = `<div class="kutu2"><h3>1. Kim saldırdı?</h3><div class="sira"><button class="tus" data-a="dkim" data-s="b" aria-pressed="${D.kim === 'b'}">Ben saldırdım</button><button class="tus" data-a="dkim" data-s="r" aria-pressed="${D.kim === 'r'}">Rakip saldırdı</button></div><p class="kucuk" style="margin:8px 0 0">Düşmanın dibinde, başka düşmanla meşgul olmayan her dostun, isabet sayını 1 kolaylaştırır.</p></div>
  <div class="kutu2"><h3>2. ${s.a} zar at</h3>${ekKutu(D)}${zarSeridi(s.h, c)}${not.length ? `<ul>${not.map(q => `<li>${q}</li>`).join('')}</ul>` : ''}${sayac('n', 'Normal isabetim')}${sayac('c', 'Kritiğim', 1)}</div>
  <div class="kutu2"><h3>3. Rakip de atar</h3><p>Kendi silahının sayısına göre.</p>${sayac('rn', 'Rakibin normal isabeti')}${sayac('rc', 'Rakibin kritiği', 1)}</div><button class="dugme ana genis" data-a="dbasla" ${D.n + D.c + D.rn + D.rc ? '' : 'disabled'}>Zarları oyna</button>`;
  else ic = `<div class="kutu2"><div class="ikili" style="text-align:center"><div><b>Kalan zarların</b><p style="margin:4px 0 0">${D.n} normal, <span class="yarali">${D.c} kritik</span></p></div><div><b>Rakibin kalanı</b><p style="margin:4px 0 0">${D.rn} normal, <span class="yarali">${D.rc} kritik</span></p></div></div></div>
  ${bitti ? '<div class="sonuc"><b class="buyuk">Dövüş bitti</b>' : `<div class="kutu2"><h3>${ben ? 'Sıra sende' : 'Sıra rakipte'}</h3><div class="liste">${ben ? `${b('vn', `Normalle vur: ${s.n} hasar`, D.n)}${b('vk', `Kritikle vur: ${s.c} hasar`, D.c)}${b('bn', `Normalle blokla${cift ? ' (2 normal durdurur)' : ''}`, D.n && D.rn)}${b('bk', `Kritikle blokla${cift ? ' (2 zar durdurur)' : ''}`, D.c && (D.rn || D.rc))}` : `${b('rvn', 'Normalle bana vurdu', D.rn)}${b('rvk', 'Kritikle bana vurdu', D.rc)}${b('rbn', 'Normalle blokladı', D.rn && D.n && !v(/^Brutal/))}${b('rbk', 'Kritikle blokladı', D.rc && (D.n || D.c))}`}</div>${ben ? `<p class="kucuk" style="margin:10px 0 0">${D.rc && D.c ? 'Rakibin kritiği bekliyor. Onu düşüremiyorsan kritiğinle bloklamak iyi olabilir.' : 'Bu vuruş düşmanı düşürecekse vur: düşen model karşılık veremez.'}</p>` : v(/^Brutal/) ? '<p class="kucuk" style="margin:10px 0 0">Silahın Brutal: rakip yalnızca kritikle bloklayabilir.</p>' : ''}</div><div class="sonuc">`}Verdiğin hasar: <b>${D.verdi}</b></div>
  <div class="kutu2"><div class="sayac"><span><b>${kac(D.ad)}</b><br><span class="soluk kucuk">Aldığın hasarı düş</span></span>${say('can', Math.max(0, x.w), 'Can', { v: `data-u="${x.u}"`, min: x.w <= 0, max: x.w >= M(T[S.oyun.takim], x.op).w })}</div></div>
  <button class="dugme genis" data-a="dsifir">Yeni dövüş</button>`;
  return `<p class="soluk">${kac(D.ad)}, ${kac(s.ad)}</p>` + ic;
}
function dovusHamle(h) {
  const s = D.s, cift = s.k.some(k => /^(Shield|Repress)/.test(k));
  const blok = (nor, kr, krit, n) => { while (n-- > 0) { if (krit && D[kr]) D[kr]--; else if (D[nor]) D[nor]--; } };
  if (h === 'vn') { D.n--; D.verdi += s.n; } if (h === 'vk') { D.c--; D.verdi += s.c; if (s.k.some(k => /^Shock/.test(k)) && !D.sok) { D.sok = 1; if (D.rn) D.rn--; else if (D.rc) D.rc--; } }
  if (h === 'bn') { D.n--; blok('rn', 'rc', false, cift ? 2 : 1); } if (h === 'bk') { D.c--; blok('rn', 'rc', true, cift ? 2 : 1); }
  if (h === 'rvn') D.rn--; if (h === 'rvk') D.rc--; if (h === 'rbn') { D.rn--; blok('n', 'c', false, 1); } if (h === 'rbk') { D.rc--; blok('n', 'c', true, 1); }
  D.sira = h[0] === 'r' ? 'b' : 'r';
}
function terimAc(el) {
  const { tip, i, k } = el.dataset;
  if (tip === 's' && i !== '') { const r = KT.silahKurallari[+i], ad = k ? k.replace('*', '') : r.ad; ac(ad, () => `<p><b>${kac(r.tr)}.</b></p>${yaz(k ? kuralOz(k, 't') : r.t.replace(/\$x/g, 'x'), r.ad).replace(/<button class="terim"[^>]*>|<\/button>/g, '')}${r.ip ? `<div class="ipucu"><b>İpucu:</b> ${kisa(r.ip)}</div>` : ''}`); return; }
  if (tip === 'a') { const q = KT.aksiyonlar[+i]; return ac(q.ad, () => `<p><b>${q.tr}, ${q.ap} AP</b></p>${yaz(q.t).replace(/<button class="terim"[^>]*>|<\/button>/g, '')}<p><b>Şu durumda yapamazsın:</b> ${kisa(q.y)}</p>`); }
  const t = KT.terimler.find(q => q.ad === i); if (t) ac(t.en || t.ad, () => `<p><b>${kac(t.en ? t.ad : t.tr)}</b></p>${yaz(t.t, t.ad).replace(/<button class="terim"[^>]*>|<\/button>/g, '')}`);
}

/* ---------- YÖNLENDİRME VE ÇİZİM ---------- */
let sonYol = null; const kaydir = {};
function ciz(koru) {
  const yol = decodeURIComponent(location.hash.slice(1)); const [ad, ...p] = yol.split('-');
  const f = sayfa[ad] || sayfa.ana, yer = scrollY;
  if (sonYol !== null && sonYol !== yol) kaydir[sonYol] = yer;
  const t = T[p[0]] && ['ekip', 'bak', 'bakop'].includes(ad) ? T[p[0]] : ad === 'kur' && S.taslak ? T[S.taslak.takim] : S.oyun ? T[S.oyun.takim] : null;
  const app = $('#app'); app.style.setProperty('--t', t ? t.renk : '#23272e'); app.style.setProperty('--v', t ? t.vurgu : '#8d99a6');
  cizTakim = ad === 'oyuncu' ? T[OY[p[0]]?.oyun?.takim] || null : t;
  const od = document.activeElement, iz = od && app.contains(od) && od.dataset.a ? Object.entries(od.dataset).map(([k, v]) => `[data-${k}="${CSS.escape(v)}"]`).join('') : '';
  app.innerHTML = f(...p); app.className = S.oyun && ['oyna', 'model', 'kural'].includes(ad) ? 'play' : '';
  if (iz && sonYol === yol) { const e = app.querySelector(iz); if (e) e.focus({ preventScroll: true }); }
  if (sonYol === yol || koru) scrollTo(0, yer); else scrollTo(0, ['oyna', '', 'ekip'].includes(ad) ? (kaydir[yol] || 0) : 0);
  sonYol = yol;
}
const git = (h) => { if (location.hash.slice(1) === h) ciz(); else location.hash = h; };
let sonra = null; // sayfa değiştikten sonra açılacak pencere
addEventListener('hashchange', () => { if (!$('#bildirim [data-a]')) $('#bildirim').innerHTML = ''; kapat(true); ciz(); if (sonra) { const f = sonra; sonra = null; f(); } });
/* ---------- KODLA ORTAK MASA ---------- */
// Herkes yalnızca kendi oyununu değiştirir; diğerlerininki salt okunur gelir.
const AG = window.KTAG && KTAG.olur() ? KTAG : null;
let baglanti = null, bagliMi = false, OY = {}, sonYay = '', yz = null, masaMesaj = '';
const benim = () => { const o = S.oyun; return { ad: S.oda.ad, p: S.oda.p, oyun: o && { takim: o.takim, tp: o.tp, cp: o.cp, ekip: o.ekip, tac: o.tac, kustom: o.kustom, kul: o.kul, kadro: o.kadro.map(({ u, op, sec, w, emir, bitti, is }) => ({ u, op, sec, w, emir, bitti, is })) } }; };
function yay(hemen) { if (!baglanti || !S.oda) return; clearTimeout(yz); yz = setTimeout(() => { if (!baglanti || !S.oda) return; const v = benim(), j = JSON.stringify(v); if (j === sonYay) return; sonYay = j; baglanti.yayimla(v); }, hemen ? 0 : 300); }
// Dışarıdan gelen veri güvenilmez: yalnızca tanıdığımız alanlar, sınırlı değerlerle alınır
const tam = (v, a, b) => Math.min(b, Math.max(a, Math.round(+v) || 0));
function temizle(v) {
  if (!v || typeof v !== 'object') return null; const y = { ad: String(v.ad || 'Oyuncu').slice(0, 20), p: { crit: tam(v.p?.crit, 0, 99), elim: tam(v.p?.elim, 0, 99), son: !!v.p?.son }, oyun: null, t: Date.now() };
  const g = v.oyun, t = g && Object.hasOwn(T, g.takim) ? T[g.takim] : null; if (!t || !Array.isArray(g.kadro)) return y;
  const ek = [...t.ekipman, ...KT.ekipman].map(q => q.id), ku = {}; for (const q of [...t.strateji, ...t.catisma]) { const k = `${t.id}.${q.id}`; if (g.kul && g.kul[k]) ku[k] = 1; }
  y.oyun = { takim: t.id, tp: tam(g.tp, 1, 4), cp: tam(g.cp, 0, 99), kul: ku, kustom: t.kustom && t.kustom.sec.includes(g.kustom) ? g.kustom : 'Lethal 5+', ekip: (Array.isArray(g.ekip) ? g.ekip : []).filter(e => ek.includes(e)), tac: [0, 1, 2].map(i => t.taktikler && t.taktikler.some(q => q.id === g.tac?.[i]) ? g.tac[i] : ''),
    kadro: g.kadro.slice(0, 20).filter(x => x && M(t, x.op)).map((x, i) => { const m = M(t, x.op), sec = {}; (m.grup || []).forEach((q, gi) => { const z = String(x.sec?.[gi]); sec[gi] = q.sec.some(k => k[0] === z) ? z : q.sec[0][0]; }); return { u: 'r' + i, op: m.id, sec, w: tam(x.w, 0, m.w), emir: x.emir === 'E' ? 'E' : 'C', bitti: !!x.bitti, is: { riled: !!x.is?.riled, yedek: !!x.is?.yedek, vex: !!x.is?.vex } }; }) };
  return y;
}
const masaCiz = () => { const a = location.hash.slice(1).split('-')[0]; if (a === 'masa' || a === 'oyuncu' || a === '') { const e = document.activeElement; if (!(e && e.tagName === 'INPUT')) ciz(true); } if (pencere && pencere.canli) ciz2(); };
async function masayaGir() {
  if (!AG || !S.oda || baglanti) return; const kod = S.oda.kod; OY = {}; sonYay = ''; bagliMi = false; baglanti = { yayimla() {}, uyandir() {}, ayril: async () => {} };
  const b = await AG.gir(kod, S.oda.pid, { durum(d) { bagliMi = d; masaCiz(); },
    oyuncu(pid, v) { const y = v && temizle(v), e = OY[pid]; if (!y) { if (e) { delete OY[pid]; bildir(`${e.ad} masadan ayrıldı`); masaCiz(); } return; } if (!e && Object.keys(OY).length >= 7) return; OY[pid] = y;
      if (!e) bildir(`${y.ad} masada`); else if (y.oyun && e.oyun && y.oyun.takim === e.oyun.takim) { if (y.oyun.tp > e.oyun.tp) bildir(`${y.ad} ${y.oyun.tp}. tura geçti`); else { const t = T[y.oyun.takim], k = [...t.strateji, ...t.catisma].find(q => y.oyun.kul[`${t.id}.${q.id}`] && !e.oyun.kul[`${t.id}.${q.id}`]); if (k) bildir(`${y.ad}: ${k.ad}`); } }
      masaCiz(); } });
  if (!S.oda || S.oda.kod !== kod) return b.ayril(); baglanti = b; yay(true);
}
const guncelle = () => { if (S.taslak) S.taslaklar[S.taslak.takim] = S.taslak; sakla(); ciz(true); if (pencere) ciz2(); };
const kayit = (u) => S.oyun.kadro.find(x => x.u === +u);

const adOku = () => { const a = $('#masaad'); S.ad = (a ? a.value : S.ad || '').trim().slice(0, 20); if (!S.ad) { masaMesaj = 'Önce adını yaz.'; ciz(true); const y = $('#masaad'); if (y) y.focus(); return false; } return true; };
const odayaGir = (kod) => { S.oda = { kod, pid: Math.random().toString(36).slice(2, 10), ad: S.ad, p: { crit: 0, elim: 0, son: false } }; masaMesaj = ''; sakla(); masayaGir(); git('masa'); };
const eylem = {
  masakur: async () => { if (!adOku()) return; masaMesaj = 'kur'; ciz(true); const s = await AG.sec(); if (!s) { masaMesaj = 'Ortak masa sunucusuna ulaşılamadı. İnternetini kontrol edip yeniden dene. Tek başına kullanmaya devam edebilirsin.'; return ciz(true); } odayaGir(AG.yeniKod(s)); },
  masakatil: () => { const k = AG.temizKod($('#masakod').value); if (!adOku()) { $('#masakod').value = k; return; } if (!AG.gecerli(k)) { masaMesaj = 'Kod 6 haneli olmalı. Kodda 0, 1, I, L ve O bulunmaz.'; ciz(true); $('#masakod').value = k; return; } odayaGir(k); },
  masaayril: async () => { const b = baglanti; baglanti = null; bagliMi = false; OY = {}; S.oda = null; sonYay = ''; sakla(); ciz(); if (b) b.ayril(); },
  masakopya: () => { const l = location.href.split('#')[0] + '#masa-' + S.oda.kod; (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => bildir('Davet linki kopyalandı'), () => ac('Davet linki', () => `<p style="user-select:all;overflow-wrap:anywhere">${kac(l)}</p>`)); },
  masapuan: (e) => { const p = S.oda.p, k = e.dataset.k; p[k] = Math.max(0, p[k] + +e.dataset.d); guncelle(); }, masason: () => { S.oda.p.son = !S.oda.p.son; guncelle(); },
  uzakmodel: (e) => { const { p, i } = e.dataset; const bul = () => { const o = OY[p]?.oyun, x = o?.kadro[+i]; return x && { o, x, t: T[o.takim] }; }; const q = bul(); if (!q) return; ac(M(q.t, q.x.op).ad, () => { const z = bul(); return z ? modelIcerik(z.t, M(z.t, z.x.op), z.x, z.o, true) : '<p>Oyuncu ayrıldı.</p>'; }, q.t.id); pencere.canli = 1; },
  terim: (e) => terimAc(e), kapat, git: (e) => { git(e.dataset.h); },
  kur: (e) => { const t = e.dataset.t; taslakAc(t); sakla(); git('kur'); },
  modelbak: (e) => { const t = T[e.dataset.t], m = M(t, e.dataset.m); ac(m.ad, () => `<p class="soluk" style="margin:0">${kac(m.tr)}. ${kac(m.rol)}.</p>${opNeden(m.id) ? `<p style="margin:8px 0 0"><b>Neden yıldızlı?</b> ${kac(opNeden(m.id))}</p>` : ''}${modelIcerik(t, m)}`, t.id); },
  ekipbak: (e) => { const t = T[S.taslak.takim], q = [...t.ekipman, ...KT.ekipman].find(z => z.id === e.dataset.m); ac(q.ad, () => `<p class="soluk" style="margin:0 0 8px">${kac(q.tr)}</p><p><b>${kisa(q.k)}</b></p>${yaz(q.t, q.ad)}${ipucu(q.ip)}${opNeden(q.id) ? `<p style="margin:12px 0 0"><b>Neden yıldızlı?</b> ${kac(opNeden(q.id))}</p>` : ''}`, t.id); },
  modelsec: (e) => { const d = S.taslak, t = T[d.takim], m = M(t, e.dataset.m), i = d.kadro.findIndex(x => x.op === m.id);
    if (i >= 0) d.kadro.splice(i, 1); else { if (m.lider) d.kadro = d.kadro.filter(x => !M(t, x.op).lider); if (m.gravis) d.kadro = d.kadro.filter(x => !M(t, x.op).gravis); d.kadro.push(yeniKayit(t, m.id)); }
    const y = d.kadro.length > t.sayi; guncelle(); if (y) bildir(kadroSorunu(d)); },
  modelsay: (e) => { const d = S.taslak, t = T[d.takim], m = M(t, e.dataset.m); if (+e.dataset.d > 0) { const y = yeniKayit(t, m.id); if (m.farkli) { const dolu = d.kadro.filter(x => x.op === m.id).map(x => x.sec[0]); const bos = m.grup[0].sec.find(s => !dolu.includes(s[0])); if (bos) y.sec[0] = bos[0]; } d.kadro.push(y); } else { const i = d.kadro.map(x => x.op).lastIndexOf(m.id); if (i >= 0) d.kadro.splice(i, 1); } guncelle(); },
  silahsec: (e) => { const { u, g, s } = e.dataset, d = S.taslak, x = d.kadro.find(q => q.u === +u), m = M(T[d.takim], x.op); x.sec[g] = s; if (+g === 0 && m.zorla) { if (m.zorla[s]) x.sec[1] = m.zorla[s]; else if (m.grup[1].sec.find(q => q[0] === x.sec[1])[2]) x.sec[1] = m.grup[1].sec[0][0]; } guncelle(); },
  tac: (e) => { const { i, s } = e.dataset, d = S.taslak; d.tac[i] = d.tac[i] === s ? '' : s; if (+i < 2 && d.tac[2] === s) d.tac[2] = ''; guncelle(); },
  kustom: (e) => { S.taslak.kustom = e.dataset.s; guncelle(); },
  ekip: (e) => { const l = S.taslak.ekip, i = l.indexOf(e.dataset.m); if (i < 0) l.push(e.dataset.m); else l.splice(i, 1); guncelle(); },
  hazir: () => { const t = T[S.taslak.takim]; const d = S.taslak = yeniTaslak(t.id); d.kadro = t.hazir.map(o => yeniKayit(t, o)); if (t.hazirTaktik) d.tac = [...t.hazirTaktik, '']; d.ekip = [...HAZIR_EKIP[t.id]].slice(0, ekSay(t, d.kadro)); guncelle(); bildir('Dengeli bir kadro kuruldu, istediğini değiştir'); },
  basla: () => { const d = S.taslak; if (kadroSorunu(d)) return; if (S.oyun) { ac('Devam eden oyun var', () => `<p>Yeni oyuna başlarsan ${kac(T[S.oyun.takim].ad)} oyununun takibi silinir.</p><div class="ikili"><button class="dugme" data-a="kapat">Vazgeç</button><button class="dugme ana" data-a="baslaevet">Yeni oyun</button></div>`); return; } eylem.baslaevet(); },
  baslaevet: () => { const d = S.taslak, t = T[d.takim]; const sirali = t.modeller.flatMap(m => d.kadro.filter(x => x.op === m.id));
    S.oyun = { takim: d.takim, kadro: sirali.map((x, i) => ({ ...x, w: M(t, x.op).w, emir: 'C', bitti: false, is: t.id === 'legion' && i > 1 ? { yedek: true } : {} })), ekip: [...d.ekip], tac: [...d.tac], tac1: d.tac[1], kustom: d.kustom, tp: 1, cp: 3, kul: {} };
    S.skor = bosSkor(); S.skor.o[0].boy = d.takim; S.an = 'tur'; geriAl = null; kapat(); sakla(); sonra = () => ac('Oyun başlıyor', () => `<ol class="adimlar"><li>Modellerini drop zone'una <b>Conceal</b> emriyle diz.${t.id === 'legion' ? ' Sergeant ve bir model sahada başlar, kalanlar yedekte. Sahadaki ikinciyi değiştirmek istersen modelin "Belirdi" düğmesini kullan.' : ''}</li><li>CP'n <b>3</b> olarak ayarlandı: 2 başlangıç, 1 ilk tur.</li><li>Zar atın, kimin başlayacağını seçin.</li><li>İlk iş: tur başı hamlelerine bak.</li></ol><div class="ikili" style="margin-top:14px"><button class="dugme" data-a="kapat">Kadroma bak</button><button class="dugme ana" data-a="an" data-s="tur">Tur başı hamleleri</button></div>`);
    git('oyna-kadro'); },
  can: (e) => { const x = kayit(e.dataset.u), m = M(T[S.oyun.takim], x.op), y = Math.min(m.w, Math.max(0, x.w + +e.dataset.d)); const oldu = x.w > 0 && y === 0; x.w = y; guncelle(); if (oldu) bildir(`${m.ad} saf dışı. Taşıdığı işaretçi varsa dibine bırak`); },
  emir: (e) => { const x = kayit(e.dataset.u); x.emir = x.emir === 'C' ? 'E' : 'C'; guncelle(); },
  bitti: (e) => { const x = kayit(e.dataset.u); x.bitti = !x.bitti; guncelle(); },
  isaret: (e) => { const x = kayit(e.dataset.u), s = e.dataset.s; x.is[s] = !x.is[s]; if (s === 'yedek' && !x.is.yedek) { x.emir = 'E'; bildir('Belirdi. Drop zone içindeyse emrini Conceal yapabilirsin'); } guncelle(); },
  cp: (e) => { S.oyun.cp = Math.max(0, S.oyun.cp + +e.dataset.d); guncelle(); },
  ploy: (e) => { const o = S.oyun, { k, cp } = e.dataset; if (o.cp < +cp) return; o.cp -= +cp; o.kul[k] = (o.kul[k] || 0) + 1; o.od = { ...(o.od || {}), [k]: +cp }; guncelle(); const s = T[o.takim].strateji.some(r => `${T[o.takim].id}.${r.id}` === k); bildir(s ? 'Ploy açık, tur sonuna kadar geçerli' : `Kullanıldı, ${o.cp} CP kaldı`); },
  ployiptal: (e) => { const o = S.oyun, k = e.dataset.k; o.cp += (o.od && o.od[k]) || 0; delete o.kul[k]; guncelle(); },
  kez: (e) => { const o = S.oyun, k = e.dataset.k; o.kul[k] = (o.kul[k] || 0) + 1; guncelle(); }, kezgeri: (e) => { const o = S.oyun, k = e.dataset.k; o.kul[k] = Math.max(0, (o.kul[k] || 0) - 1); guncelle(); },
  an: (e) => { S.an = e.dataset.s; kapat(); sakla(); if (location.hash === '#oyna-an') ciz(true); else git('oyna-an'); const b = $('#anbas'); if (b && b.getBoundingClientRect().top > innerHeight * .75) b.scrollIntoView({ block: 'center' }); },
  rakip: () => ac('Hangi takıma bakacaksın?', () => `<div class="liste">${Object.entries(OY).filter(([, y]) => y.oyun).map(([p, y]) => { const t = T[y.oyun.takim]; return `<a class="kart sec ok secili" style="text-decoration:none" href="#oyuncu-${kac(p)}"><span style="flex:none;width:44px;height:44px;color:${t.vurgu};background:${t.renk};border-radius:6px;padding:5px;--t:${t.renk}">${amblem(t.id)}</span><span class="metin"><b>${kac(y.ad)}</b><small>${kac(t.ad)}, canlı</small></span></a>`; }).join('')}${KT.takimlar.map(t => `<a class="kart sec ok" style="text-decoration:none" href="#bak-${t.id}-karsi"><span style="flex:none;width:44px;height:44px;color:${t.vurgu};background:${t.renk};border-radius:6px;padding:5px;--t:${t.renk}">${amblem(t.id)}</span><span class="metin"><b>${kac(t.ad)}</b></span></a>`).join('')}</div>`),
  turbitir: () => { const o = S.oyun; if (o.tp >= 4) { ac('4. tur bitti', () => `<p>Son puanları skor tablosuna yaz. En çok puanı olan kazanır, eşitlikte beraberedir.</p><a class="dugme ana genis" style="text-decoration:none" href="#skor">Skor tablosuna git</a>`); return; }
    const kalan = o.kadro.filter(x => x.w > 0 && !x.bitti && !x.is.yedek).length;
    ac(`${o.tp + 1}. tura geç`, () => `${kalan ? `<p class="yarali">${kalan} modelin henüz oynamadı görünüyor.</p>` : ''}<p>Tur sonu görev puanlarını yazmayı unutma. Sonra ikiniz de zar atın. Yüksek atan kimin ilk oynayacağını seçer.</p><p><b>Yeni turda ilk kim oynuyor?</b></p><div class="ikili"><button class="dugme ana" data-a="yenitur" data-d="1">Ben<br>(+1 CP)</button><button class="dugme ana" data-a="yenitur" data-d="2">Rakip<br>(bana +2 CP)</button></div>`); },
  yenitur: (e) => { const o = S.oyun, t = T[o.takim]; geriAl = JSON.stringify(o); o.tp++; o.cp += +e.dataset.d; o.tac[1] = o.tac1; o.od = {};
    const savas = new Set(); [...t.kural, ...t.ekipman, ...KT.ekipman, ...t.modeller.flatMap(m => [...m.yet, ...(m.aks || [])])].forEach(r => { if (r.kez && r.kez.t === 'savas') savas.add(r.id); });
    for (const k of Object.keys(o.kul)) { const p = k.split('.'); if (!((p[0] === 'm' || p[0] === 'e' || t.kural.some(r => r.id === p[1])) && (savas.has(p[p.length - 1]) || p[p.length - 1].startsWith('sil-')))) delete o.kul[k]; }
    o.kadro.forEach(x => { x.bitti = false; delete x.is.vex; }); S.an = 'tur'; kapat(); sakla(); git('oyna-an'); scrollTo(0, 0); bildir(`${o.tp}. tur başladı`, true); },
  gerial: () => { if (geriAl) { S.oyun = JSON.parse(geriAl); geriAl = null; $('#bildirim').innerHTML = ''; guncelle(); } },
  oyunsil: () => ac('Oyunu kapat', () => `<p>Can, CP ve tur takibi silinir. Kadron kayıtlı kalır.</p><div class="ikili"><button class="dugme" data-a="kapat">Vazgeç</button><button class="dugme ana" data-a="silevet">Oyunu kapat</button></div>`),
  silevet: () => { S.oyun = null; kapat(); sakla(); git(''); },
  ates: (e) => { const o = S.oyun, t = T[o.takim], x = kayit(e.dataset.u), m = M(t, x.op); const s = silahlar(t, m, x, o)[+e.dataset.i]; A = { s, s0: s, ek: [], ad: modelAdi(t, x, o.kadro), siper: '', yuk: 0, perde: false, n: 0, c: 0, sn: 0, sc: 0 }; ac('Adım adım ateş', atisCiz); },
  asec: (e) => { const { k, s: v } = e.dataset; A[k] = k === 'yuk' ? +v : v; ciz2(); },
  atik: (e) => { A[e.dataset.k] = !A[e.dataset.k]; ciz2(); }, asay: (e) => { const k = e.dataset.k; A[k] = Math.max(0, A[k] + +e.dataset.d); ciz2(); }, asifir: () => { Object.assign(A, { siper: '', yuk: 0, perde: false, n: 0, c: 0, sn: 0, sc: 0 }); ciz2(); $('.pencere').scrollTop = 0; },
  dovus: (e) => { const o = S.oyun, t = T[o.takim], x = kayit(e.dataset.u), m = M(t, x.op); const s = silahlar(t, m, x, o)[+e.dataset.i]; D = { s, s0: s, ek: [], u: x.u, ad: modelAdi(t, x, o.kadro), kim: 'b', n: 0, c: 0, rn: 0, rc: 0, verdi: 0 }; ac('Adım adım dövüş', dovusCiz); },
  ekkural: (e) => { const q = pencere.cizici === atisCiz ? A : D, k = e.dataset.k, i = q.ek.indexOf(k); if (i < 0) q.ek.push(k); else q.ek.splice(i, 1); q.s = { ...q.s0, k: [...q.s0.k, ...q.ek] }; ciz2(); },
  dkim: (e) => { D.kim = e.dataset.s; ciz2(); }, dsay: (e) => { const k = e.dataset.k; D[k] = Math.max(0, D[k] + +e.dataset.d); ciz2(); },
  dbasla: () => { D.basladi = 1; D.sok = 0; D.sira = D.kim === 'r' && D.s.k.some(k => /^Repress/.test(k)) ? 'b' : D.kim; ciz2(); $('.pencere').scrollTop = 0; }, dhamle: (e) => {
    // sırası gelenin zarı bittiyse hamle diğerinindir, dovusCiz bunu gösterir
    dovusHamle(e.dataset.h); ciz2(); },
  dsifir: () => { Object.assign(D, { n: 0, c: 0, rn: 0, rc: 0, verdi: 0, basladi: 0, sok: 0 }); ciz2(); $('.pencere').scrollTop = 0; },
  hedef: (e) => { const { k, s } = e.dataset; let son = false; for (const q of hSoru) { if (son) delete H[q.k]; if (q.k === k) son = true; } H[k] = s; ciz(true); }, hsifir: () => { H = {}; ciz(true); },
  mod: (e) => { const k = S.skor, n = { '1v1': 2, '2v2': 2, 3: 3, 4: 4 }[e.dataset.s]; k.mod = e.dataset.s; while (k.o.length < n) k.o.push({ ad: `${k.o.length + 1}. oyuncu`, crit: 0, kill: 0, elim: 0, boy: '6' }); k.o.length = n; guncelle(); },
  skcrit: (e) => skorSay(e, 'crit'), skkill: (e) => skorSay(e, 'kill'), skelim: (e) => skorSay(e, 'elim'), skdus: (e) => skorSay(e, 'dus'), skdm: (e) => { S.skor.dm = !!e.dataset.s; guncelle(); },
  skson: () => { S.skor.son = !S.skor.son; guncelle(); }, sksifir: () => { S.skor.o.forEach(p => { p.crit = p.kill = p.elim = p.dus = 0; }); S.skor.son = false; guncelle(); },
};
function skorSay(e, k) { const p = S.skor.o[+e.dataset.i]; p[k] = Math.max(0, (p[k] || 0) + +e.dataset.d); guncelle(); }

addEventListener('click', (e) => {
  if (e.target === perde) return kapat();
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  if (b.closest('summary') || b.tagName === 'A') e.preventDefault();
  eylem[b.dataset.a](b);
});
addEventListener('toggle', (e) => { const d = e.target; if (!d.dataset) return; if (d.dataset.adim !== undefined) { S.adimAcik = d.open; d.parentElement.toggleAttribute('data-acik', d.open); return sakla(); } if (!d.dataset.k) return; const k = d.dataset.k; if (d.open) acik.add(k); else acik.delete(k); d.parentElement.toggleAttribute('data-acik', d.open); }, true);
addEventListener('keydown', (e) => {
  if (!pencere) return; if (e.key === 'Escape') return kapat();
  if (e.key === 'Tab') { const l = [...perde.querySelectorAll('button:not(:disabled),a[href]')], i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } }
});
addEventListener('input', (e) => {
  const c = e.target.dataset.c;
  if (c === 'ad') { S.skor.o[+e.target.dataset.i].ad = e.target.value; sakla(); }
  if (c === 'ara') { const q = e.target.value.trim().toLocaleLowerCase('tr'), q2 = e.target.value.trim().toLowerCase(); document.querySelectorAll('#sozluk>div').forEach(d => { d.hidden = !(d.dataset.ara.includes(q) || d.dataset.ara.includes(q2)); }); }
});
addEventListener('change', (e) => { const c = e.target.dataset.c; if (c === 'boy') { S.skor.o[+e.target.dataset.i].boy = e.target.value; guncelle(); } if (c === 'ikincil') { S.oyun.tac[1] = e.target.value; guncelle(); bildir('İkincil özellik değişti'); } });

// Oyun sırasında ekran kapanmasın (tarayıcı izin veriyorsa)
let uyanik = null; const uyandir = async () => { try { if (S.oyun && document.visibilityState === 'visible' && navigator.wakeLock) uyanik = await navigator.wakeLock.request('screen'); } catch (e) { /* desteklenmiyor */ } };
document.addEventListener('visibilitychange', () => { uyandir(); if (document.visibilityState === 'visible' && baglanti) baglanti.uyandir(); }); addEventListener('online', () => baglanti && baglanti.uyandir()); addEventListener('click', () => { if (!uyanik || uyanik.released) uyandir(); });
// İnternetsiz çalışma yalnızca kendi sitenizde (GitHub Pages gibi)
if ('serviceWorker' in navigator && /(\.github\.io|^localhost)$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
window.KTtest = { T, silahlar, degerler, atisSonuc: (a) => { A = a; return atisSonuc(); }, kadroSorunu, S: () => S };
ciz(); masayaGir();
}
