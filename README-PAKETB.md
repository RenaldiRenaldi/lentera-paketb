# Lentera Pertiwi — Paket B (v2026.12.23-paketB1)

Game 3D web (Three.js + canvas 2D) yang bisa dimainkan di HP dan komputer.

## Isi Paket B
- 3 level: Pesisir Fajar (180 dtk), Selat Berkabut (150 dtk, kabut), Gerbang Kala (170 dtk, badai, bos Kala).
- Bintang 1–3 per level, koin, buka level berikutnya.
- Toko 4 upgrade: Layar Cepat (+8% kecepatan), Meriam Cepat (-12% jeda), Bidikan Jauh (+6 jangkauan), Lambung Kuat (+1 nyawa). Maks 3/3/2/2.
- Bos Kala (HP 10) menjaga gerbang terakhir: mengejar, menembak, harus dikalahkan dulu.
- 6 prestasi (First Voyage, Golden Streak, No Cannon, Lightning, Kala Slayer, Three Stars) + toast.
- Tantangan harian (skor harian tersimpan).
- Tutorial 1 layar saat pertama main.
- Penyimpanan progres di localStorage (koin, bintang, upgrade, prestasi, tutorial, bahasa, harian).
- PWA: manifest.json, icon 192/512, service worker (offline, network-first), theme-color, apple-touch-icon.
- Musik baru: melodi pentatonik hangat + pad + gamelan lembut (flute, saron, kendang ringan), lapisan tambahan saat bos.
- Visual: lampion terbang, halo kunang-kunang, aura gerbang, bar HP bos, flash damage, popup skor, banner level, HUD HP lebih rapi.
- Perbaikan: tombol Sound/Pause/Bahasa bisa diklik saat jeda (sebelumnya tertutup panel), auto-pause saat tab disembunyikan, getaran di HP, tap-highlight biru dihapus.

## Cara menjalankan
```
python3 -m http.server 8080
# buka http://localhost:8080/index.html
```
Atau unggah ke GitHub Pages / hosting statis apa pun (butuh HTTPS untuk PWA/service worker).

## Menuju Play Store
- Bungkus sebagai TWA (Bubblewrap) atau Capacitor.
- Ikon: icon-512.png (ganti dengan versi final bila perlu), feature graphic 1024x500, minimal 4 screenshot HP.
- Kebijakan privasi: game tidak mengumpulkan data (semua progres di localStorage).
- Data Safety: tidak ada data pribadi dikumpulkan.

## QA
Sudah diuji: bot menyelesaikan level 1–3 (termasuk bos), tutorial, toko, harian, persistensi setelah reload, mode HP 390x844 (sentuh: joystick, FIRE, BOOST) dan desktop 1280x800, tanpa error konsol.
