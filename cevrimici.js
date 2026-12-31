// Kodla ortak masa: küçük bir MQTT istemcisi (WebSocket, 3.1.1, QoS 0) ve şifreli oda.
// Herkes yalnızca kendi durumunu yayımlar, diğerlerininkini okur. Veriler oda koduyla şifrelenir.
{
const SUNUCU = { H: 'wss://broker.hivemq.com:8884/mqtt', E: 'wss://broker.emqx.io:8084/mqtt' }; // kodun ilk harfi sunucuyu söyler
const HARF = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const yz = new TextEncoder(), oku = new TextDecoder();
const dizi = (s) => { const b = yz.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
const paket = (tip, govde) => { let n = govde.length; const u = []; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; u.push(b); } while (n); const p = new Uint8Array(1 + u.length + govde.length); p[0] = tip; p.set(u, 1); p.set(govde, 1 + u.length); return p; };

// olay: {bagli(), mesaj(konu, bayt), koptu()}
function baglan(url, konu, olay) {
  let ws, nabiz, bitti = false, buf = new Uint8Array(0), sonGelen = Date.now();
  const kes = () => { if (bitti) return; bitti = true; clearInterval(nabiz); clearTimeout(sure); try { ws.close(); } catch (e) { /* zaten kapalı */ } olay.koptu(); };
  const sure = setTimeout(kes, 9000);
  try { ws = new WebSocket(url, 'mqtt'); } catch (e) { setTimeout(kes); return { yayimla() {}, kapat: kes }; }
  ws.binaryType = 'arraybuffer';
  ws.onopen = () => { const kimlik = 'kt' + Math.random().toString(36).slice(2, 14); ws.send(paket(0x10, [...dizi('MQTT'), 4, 2, 0, 40, ...dizi(kimlik)])); };
  ws.onclose = ws.onerror = kes;
  ws.onmessage = (e) => {
    sonGelen = Date.now(); const y = new Uint8Array(e.data), t = new Uint8Array(buf.length + y.length); t.set(buf); t.set(y, buf.length); buf = t;
    for (;;) {
      if (buf.length < 2) return; let n = 0, i = 1, c = 1, b;
      do { if (i >= buf.length) return; b = buf[i++]; n += (b & 127) * c; c *= 128; } while (b & 128);
      if (buf.length < i + n) return; const tip = buf[0] >> 4, g = buf.slice(i, i + n); buf = buf.slice(i + n);
      if (tip === 2) { if (g[1]) return kes(); ws.send(paket(0x82, [0, 1, ...dizi(konu), 0])); }
      if (tip === 9) { if (g[2] === 128) return kes(); clearTimeout(sure); nabiz = setInterval(() => { if (Date.now() - sonGelen > 50000) return kes(); if (ws.readyState === 1) ws.send(new Uint8Array([0xC0, 0])); }, 20000); olay.bagli(); }
      if (tip === 3) { const k = (g[0] << 8) | g[1]; olay.mesaj(oku.decode(g.slice(2, 2 + k)), g.slice(2 + k)); }
    }
  };
  return { yayimla(k, veri) { if (ws.readyState === 1 && !bitti) { ws.send(paket(0x31, [...dizi(k), ...veri])); return true; } return false; }, kapat() { try { ws.send(new Uint8Array([0xE0, 0])); } catch (e) { /* kapalı */ } kes(); } };
}
async function anahtarlar(kod) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', yz.encode('killteam-masa/' + kod)));
  const konu = 'ktmasa1/' + [...h.slice(0, 12)].map(b => b.toString(16).padStart(2, '0')).join('');
  const a = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', yz.encode('killteam-anahtar/' + kod)), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return { konu, sifrele: async (o) => { const iv = crypto.getRandomValues(new Uint8Array(12)); const s = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, a, yz.encode(JSON.stringify(o)))); const c = new Uint8Array(12 + s.length); c.set(iv); c.set(s, 12); return c; },
    coz: async (b) => JSON.parse(oku.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, a, b.slice(12)))) };
}
const KTAG = window.KTAG = {
  SUNUCU,
  olur: () => !window.claude && !/claude/i.test(location.hostname) && 'WebSocket' in window && !!(window.crypto && crypto.subtle),
  yeniKod: (s) => s + Array.from(crypto.getRandomValues(new Uint32Array(5)), x => HARF[x % HARF.length]).join(''),
  temizKod: (k) => String(k || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 6),
  gecerli: (k) => /^[HE][2-9A-HJKMNP-Z]{5}$/.test(k),
  // Çalışan ilk sunucuyu bulur
  sec: async () => { for (const s of Object.keys(SUNUCU)) { const ok = await new Promise(r => { const b = baglan(SUNUCU[s], 'ktmasa1/dene', { bagli() { r(true); b.kapat(); }, mesaj() {}, koptu() { r(false); } }); }); if (ok) return s; } return null; },
  // olay: {durum(bagliMi), oyuncu(pid, veri|null)}
  async gir(kod, pid, olay) {
    const a = await anahtarlar(kod); let b = null, son = null, kapali = false, bekle = 1500, z;
    const gorulen = new Set(); let cz;
    // selam: odaya giren herkes bir kez sorar, diğerleri kendi durumunu yeniden gönderir
    const gonder = async (selam) => { if (!b || son === null) return; const v = son === '' ? new Uint8Array(0) : await a.sifrele(selam ? { ...son, selam } : son); if (!b) return; return b.yayimla(`${a.konu}/${pid}`, v); };
    const kur = () => { if (kapali) return; b = baglan(SUNUCU[kod[0]], a.konu + '/+', { bagli() { bekle = 1500; olay.durum(true); gonder(Math.random().toString(36).slice(2)); },
      async mesaj(k, v) { const p = k.split('/').pop(); if (p === pid) return; if (!v.length) return olay.oyuncu(p, null); try { const d = await a.coz(v); olay.oyuncu(p, d); if (d.selam && !gorulen.has(d.selam)) { gorulen.add(d.selam); clearTimeout(cz); cz = setTimeout(() => gonder(), 150 + Math.random() * 500); } } catch (e) { /* bu odanın verisi değil */ } },
      koptu() { b = null; if (kapali) return; olay.durum(false); clearTimeout(z); z = setTimeout(kur, bekle); bekle = Math.min(20000, bekle * 2); } }); };
    kur();
    return { yayimla(v) { son = v; gonder(); }, uyandir() { if (!b && !kapali) { clearTimeout(z); kur(); } }, async ayril() { son = ''; await gonder(); kapali = true; clearTimeout(z); const x = b; b = null; if (x) setTimeout(() => x.kapat(), 300); } };
  },
};
}
