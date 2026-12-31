# Kill Team masa rehberi

Adres: https://sadullahmbag.github.io/killteam/

Altı takım (Deathwatch, Angels of Death, Exaction Squad, Legion of the Damned, Nobz Mob, Plague Marines) için Türkçe masa yardımcısı. Kurulum gerektirmez; `index.html` dosyasını açmak yeterli.

## GitHub Pages ile kendi bağlantını oluşturma

1. GitHub'da yeni ve herkese açık (public) bir depo oluştur, örneğin `killteam`.
2. Bu klasördeki **bütün dosyaları** deponun ana dizinine yükle (Add file, Upload files).
3. Settings, Pages bölümünde Source olarak "Deploy from a branch", dal olarak `main` ve `/ (root)` seç, kaydet.
4. Bir iki dakika sonra uygulama `https://KULLANICI-ADIN.github.io/killteam/` adresinde açılır.
5. Telefonda açıp "Ana ekrana ekle" dersen uygulama gibi çalışır. Bir kez açıldıktan sonra internetsiz de açılır.

## Dosyalar

- `veri-genel.js`: silah kuralları, temel kurallar, evrensel ekipman
- `veri-1.js`: Deathwatch, Angels of Death
- `veri-2.js`: Plague Marines, Legion of the Damned
- `veri-3.js`: Nobz Mob, Exaction Squad
- `cevrimici.js`: kodla ortak masa
- `uygulama.js`, `stil.css`: arayüz

Bir kural güncellenince ilgili veri dosyasındaki satırı değiştir, `index.html` içindeki bütün `?v=` sayılarını ve `sw.js` içindeki `killteam-` sayısını birer artır, sonra değişen dosyaları GitHub'a yeniden yükle. Böylece herkes yeni sürümü hemen görür.

## Notlar

- Oyun takibi (can, CP, tur) o telefonda saklanır. Bir masaya katılmadıkça başka cihaza gitmez.
- Ortak masa, HiveMQ'nun ücretsiz açık mesaj sunucusunu, o çalışmazsa EMQX'inkini kullanır. Veriler oda koduyla şifrelenir. Bu sunucuların kesintisiz çalışma garantisi yoktur; bağlantı koparsa herkes kendi telefonunda oynamaya devam eder.
- Kurallar takım belgelerinin 2026 sürümlerinden kısaltılarak yazıldı. Tartışmalı durumda orijinal kart geçerlidir.
- Hayran yapımı, ticari olmayan bir yardımcıdır; Games Workshop ile bağlantısı yoktur. Amblemler bu uygulama için çizilmiştir.
