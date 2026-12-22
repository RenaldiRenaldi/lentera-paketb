# LANE A — Meshy Z-Axis Awards + Tripothon S1.5
## Entry Packet: LENTERA PERTIWI: Penjaga Fajar

Dibuat 21 Des 2026. Status: **prototipe playable selesai, BELUM submit/register/posting apa pun.**
Aset saat ini 100% prosedural dari kode — **belum ada aset AI Meshy/Tripo di build ini** (slotnya ditandai jelas, lihat §5).

---

## 1. Verifikasi ulang aturan resmi Meshy (dicek 21 Des 2026)

Sumber resmi: https://www.meshy.ai/z-axis-awards/official-rules (Official Rules, last updated 17 Nov 2026; halaman diambil 21 Des 2026 07:25 UTC) + halaman acara https://www.meshy.ai/z-axis-awards

| Hal | Aturan resmi terverifikasi |
|---|---|
| Biaya | Gratis, tanpa pembelian (§4, header NO PURCHASE) |
| Peserta | 18+ dan usia mayoritas setempat, worldwide kecuali wilayah terlarang/sanksi (§2). Indonesia tidak disebut terlarang |
| Deadline | Submission 17 Nov 2026 00:00 – **24 Jan 2027 23:59 UTC = Senin 25 Jan 2027 06:59 WIB** (§3) |
| Akun | Sign in dengan akun Meshy gratis (§4) |
| Track (6) | 3D Printing, **Gaming**, Tabletop, Film & Visuals, XR, Robotics (§5). Satu entry hanya satu track; boleh banyak entry berbeda |
| Syarat karya | Inti 3D (bukan elemen minor); **minimal 1 aset 3D kunci dibuat/dibantu AI** (model/tekstur/rig/animasi), tanpa minimum porsi, boleh tool selain Meshy; karya lengkap bentuk final track (game playable, bukan asset pack); **selesai setelah 1 Feb 2026**; orisinal; layak platform mainstream (§6) |
| Materi entry | Judul, track, cover image, nama entrant/tim; **demo video link publik YouTube/Vimeo/Bilibili atau gambar**; deskripsi karya + workflow + di mana AI & 3D dipakai; deklarasi tool AI (§4) |
| Opsional | Link playable demo, download model, screenshot proses, link postingan sosmed (§4) — kita akan pakai semuanya |
| Judging | Staff pilih maks 10 finalis/track → ≥2 juri: **Creativity 40% / Craft 30% / AI Innovation 30%** (§9). Likes/views tidak memengaruhi track/tool award |
| Hadiah per track | Gold $5.000, Silver $3.000, Bronze $1.000 (masing-masing + undangan gala, travel stipend s.d. $1.000, Meshy Ultra 1 thn, trofi), **Finalist 4–10: $300 × 7** + Meshy Premium 1 thn (§10) |
| Best Use of Meshy | 3 pemenang $5.000/$3.000/$1.000 — otomatis dipertimbangkan dari deklarasi tool, tool harus berperan substansial + bukti screenshot workflow; versi gratis diterima (§7, §10) |
| Build in Public | Video sosmed tentang entry: approval $40, naik bertahap s.d. $5.000 (5 jt views), maks 10 video/$50.000 per entrant, pool $150.000, wajib tag + disclosure #ad, tetap publik s.d. 31 Jan 2027, **dibayar via PayPal** (§8) — ⚠️ PayPal Rey sedang terblokir, jadi jalur ini berisiko tidak cair; jangan jadikan andalan |
| Payout hadiah utama | USD via bank transfer (atau metode pilihan Meshy), umumnya ≤90 hari setelah verifikasi; pemenang verifikasi ≤14 hari: identitas/usia/negara, deklarasi, **W-8BEN** (non-US), detail pembayaran (§11–12). Pajak/biaya bank ditanggung pemenang |
| Pengumuman | Pemenang ~17 Feb 2027, gala GDC Mar 2027 (§3) |
| Lisensi | Lihat §7 di bawah — ini risiko terbesar |

Catatan koreksi dari fakta scout: semua fakta scout terkonfirmasi. Tambahan penting: (1) finalis hanya 10/track jadi hadiah terkecil yang realistis adalah Finalist $300; (2) Build in Public dibayar PayPal saja tanpa metode pengganti (§8) — untuk Rey ini praktis tidak bisa diandalkan; (3) entry boleh diedit sampai deadline (§4), jadi submit awal lalu perbaiki itu aman.

### Track terbaik: GAMING (bukan Film & Visuals)
Alasan:
1. **Karya kita memang game playable** — track Gaming secara eksplisit menerima "playable games, demos, mods, DLC built with AI-powered 3D" (§5). Film menuntut film jadi; kita tidak punya pipeline animasi film sekuat gameplay yang sudah jalan.
2. **Satu build, dua kompetisi**: fondasi yang sama persis memenuhi Tripothon (game 3–5 menit). Film tidak bisa dipakai ulang di Tripothon.
3. **Craft 30% lebih mudah dibuktikan**: juri bisa memainkan demo link; fungsi terbukti langsung, bukan hanya visual.
4. **AI Innovation 30% + Best Use of Meshy**: hero/musuh/gerbang sebagai aset AI kunci yang terlihat terus selama bermain = peran substansial yang mudah dibuktikan dengan screenshot workflow.
5. Risiko Gaming: persaingan dev game global berat. Mitigasi: identitas visual Nusantara yang beda (sawah malam, perahu lentera, Kala, candi bentar) untuk Creativity 40%, dan target realistis Finalist $300 / Best Use, bukan Gold. Peluang jujur saat ini (prototipe prosedural, belum aset AI): **di bawah 10% OPINI** untuk finalis; naik hanya setelah aset AI hero+Kala+gerbang masuk dan demo video rapi. Jangan klaim peluang ≥80%.

---

## 2. Konsep game

**LENTERA PERTIWI: Penjaga Fajar** — game 3D browser 3 menit.
Perahu lentera melayang di atas sawah malam Indonesia. Tangkap 5 kunang-kunang emas → antar ke gerbang candi bentar yang menyala → ulangi untuk 3 gerbang sebelum fajar (timer 180 detik, langit makin terang). Penjaga Kala berpatroli dan mengejar bila dekat (sentuhan = −1 nyawa, 3 nyawa). Menara bambu adalah rintangan fisik.

Loop: **collect → deliver → dodge**, objektif selalu terbaca di HUD + panah penunjuk gerbang aktif.

### Cara main
- **WASD / tombol panah**: bergerak (perahu berputar mengikuti arah)
- **SHIFT**: boost (jejak partikel emas)
- **P / Esc**: jeda · **M**: suara on/off · tombol di layar juga ada
- **Sentuh (HP)**: joystick kiri + tombol BOOST kanan + tombol Jeda/Suara
- Skor: kunang-kunang +50, gerbang +500, menang +bonus waktu×10 + nyawa×250
- Menang: 3 gerbang menyala. Kalah: waktu habis atau nyawa habis. Panel hasil + Main Lagi.

### Teknis
- Satu file `index.html` (24,4 KB), renderer 3D canvas sendiri (perspektif + painter's algorithm, shading per-face) — **tanpa CDN**, jadi selalu jalan offline dan tidak bisa gagal karena jaringan. (Pilihan sadar: three.js CDN lebih umum, tapi prototipe ini harus terbukti jalan sekarang; saat aset .glb masuk, migrasi ke three.js GLTFLoader — posisi/skala/logika sama.)
- Musik pentatonik + SFX WebAudio (tanpa file audio), mulai setelah klik MULAI (aturan autoplay browser).
- HUD besar: skor, cahaya x/5, gerbang x/3, timer fajar, nyawa, baris objektif.

---

## 3. Mapping ke kriteria Meshy

| Kriteria | Bobot | Bukti di karya ini | Yang harus ditingkatkan sebelum submit |
|---|---|---|---|
| Creativity | 40% | Dunia sawah malam Nusantara, perahu lentera, Kala, candi bentar, kunang-kunang sebagai mekanik cahaya; bukan klon game generik | Aset AI berukir batik/wayang supaya identitasnya terlihat di cover + 5 detik pertama video |
| Craft | 30% | Game lengkap: menu, HUD, skor, nyawa, timer, pause, win/lose, restart, musik/SFX, kontrol keyboard+sentuh, demo link playable | Playtest manusia (Rey) untuk rasa gerak; poles cover image; pastikan tidak ada bug di HP |
| AI Innovation | 30% | Rencana: hero, Kala, gerbang = aset 3D AI kunci yang jadi inti visual & gameplay | **Wajib dieksekusi** — tanpa aset AI, entry tidak eligible (§6). Simpan screenshot workflow Meshy sebagai bukti (§7) |
| Best Use of Meshy (bonus) | Core 50/Ingenuity 30/Quality 20 | Meshy menghasilkan 3 aset inti yang selalu di layar | Deklarasikan Meshy + lampirkan bukti; jangan deklarasikan tool yang tidak dipakai |

---

## 4. QA yang sudah dijalankan (21 Des 2026)

- Server lokal `python3 -m http.server` → HTTP 200, 24.280 byte.
- Screenshot headless Chromium (playwright cache) 1280×800: `qa-menu.png` (menu + dunia di belakang) dan `qa-gameplay.png` (gameplay, cahaya 5/5, Kala, gerbang, HUD).
- Syntax check `node --check` pada script terekstrak: OK.
- Logic test Node (stub DOM/canvas): menu → start → antar 3 gerbang → **win, skor 4.050 — PASS**.
- Bug ditemukan & diperbaiki selama QA:
  1. `audio()` melempar error bila AudioContext tidak ada → sekarang return null dengan aman.
  2. Layar perahu edge-on/tidak terbaca → layar segitiga tegak lurus lambung + rim oranye, hero diperbesar, kamera lebih dekat.
  3. Pohon terlalu besar menutupi hero → skala diturunkan; sawah terlalu terang seperti papan catur → warna digelapkan.
  4. Panah gerbang menimpa HUD → clamp y dinaikkan; pesan tengah diperkecil.
  5. Typo tombol "BisU" → "Bisu".
- Belum teruji: rasa main oleh manusia, audio di perangkat nyata, layout HP sempit, performa HP kentang. Ini butuh Rey / perangkat nyata — jangan klaim lolos sebelum itu.

---

## 5. Slot aset AI (yang diganti setelah akun/credits siap)

Di kode ditandai `[AI-SLOT-HERO]`, `[AI-SLOT-GUARDIAN]`, `[AI-SLOT-GATE]`, `[AI-SLOT-PROPS]`.

Prioritas generate (paling berdampak dulu):
1. **HERO** — "carved wooden lantern boat, Javanese wayang batik carvings, glowing paper lantern, stylized game asset, low poly" (Meshy untuk Meshy entry; Tripo untuk Tripothon — aset terpisah per kompetisi supaya bukti tool bersih)
2. **KALA** — "ancient Javanese temple guardian Kala head, volcanic stone, fierce, glowing red eyes, stylized game asset"
3. **GERBANG** — "candi bentar split gate, Balinese temple gate, mossy stone, glowing runes, stylized game asset"
4. **PROPS** — rumah joglo, menara bambu, pohon beringin (opsional, prosedural sudah cukup)

Aturan jujur: sebelum aset itu benar-benar digenerate dan terpasang, **jangan tulis di deskripsi entry bahwa aset AI sudah dipakai**. Screenshot tiap langkah generate (prompt, hasil, unduh .glb) untuk bukti §7 Meshy dan bukti Tripo.

---

## 6. Rencana demo video 60–90 detik (shot list)

Format: rekam layar 1280×720+, musik game menyala, tanpa suara manusia (teks overlay Inggris singkat).

| Detik | Shot | Overlay |
|---|---|---|
| 0–5 | Cover/title, klik MULAI | "LENTERA PERTIWI — a 3-minute 3D lantern voyage" |
| 5–20 | Tangkap 3–4 kunang-kunang, boost | "Catch golden fireflies" |
| 20–35 | Cahaya penuh, antar ke gerbang 1, ledakan partikel | "Deliver light to the temple gates" |
| 35–50 | Kala mengejar, nyaris kena, kabur dengan boost | "Dodge the Kala guardians" |
| 50–70 | Gerbang 2 menyala, langit mulai fajar | "Three gates before dawn" |
| 70–85 | Gerbang 3 → panel menang + skor | "Made with AI 3D assets in Meshy" (hanya bila sudah benar) |
| 85–90 | Menu + link demo | "Playable demo in description" |

Upload publik YouTube (akun Rey), judul Inggris + deskripsi berisi link playable. Video yang sama bisa jadi Build in Public **hanya bila** Rey setuju soal PayPal + disclosure #ad — default: **jangan**, karena PayPal terblokir dan reward bisa hangus tanpa metode pengganti (§8).

---

## 7. Risiko lisensi (baca sebelum submit)

§13 Official Rules: Rey tetap pemilik karya, **tetapi** memberi Meshy + affiliates + Partners lisensi **non-exclusive, worldwide, royalty-free, fully paid-up, sublicensable, transferable, perpetual, irrevocable** untuk memakai, mengedit, membuat karya turunan, menampilkan, dan mendistribusikan entry + semua materi (model, video, gambar, deskripsi) di media apa pun, untuk judging, promosi event/tool, **iklan berbayar produk Meshy/Partner**, showcase, dan tujuan marketing/komersial terkait — tanpa persetujuan dan tanpa kompensasi tambahan. Berlaku untuk **semua entry, menang atau tidak, dan tetap berlaku setelah event selesai atau entry ditarik**. Moral rights di-waive sejauh diizinkan hukum.

Artinya praktis:
- Jangan submit karya yang Rey ingin jual eksklusif / jadikan IP utama berbayar.
- Lentera Pertiwi dibuat khusus untuk kompetisi ini, jadi risikonya dapat diterima **bila Rey setuju sadar**.
- Jangan masukkan aset pihak ketiga/franchise/karakter orang lain (§6) — semua harus orisinal dan haknya bersih untuk dilisensikan.
- Keputusan submit = keputusan Rey, bukan worker.

Risiko lain: hadiah bisa dikurangi bila entry berkualitas kurang (§9); pajak pemenang ditanggung sendiri (§12); verifikasi 14 hari atau hangus (§11) — siapkan KTP + rekening + W-8BEN sejak awal bila masuk finalis.

---

## 8. Checklist submit Meshy (belum dikerjakan — menunggu Rey)

- [ ] Rey buat/login akun Meshy gratis (email Google Rey) — worker tidak register atas nama Rey
- [ ] Klaim creator perks/credits gratis di halaman Z-Axis bila masih tersedia (first-come; jangan beli apa pun)
- [ ] Generate aset HERO, KALA, GERBANG di Meshy; simpan screenshot workflow + file .glb
- [ ] Pasang .glb ke game (migrasi three.js GLTFLoader), QA ulang screenshot + logic
- [ ] Host demo playable di link publik stabil; uji link dari jaringan lain
- [ ] Rekam demo video 60–90 dtk (§6), upload publik YouTube
- [ ] Cover image dari frame terbaik (hero + gerbang + kunang-kunang)
- [ ] Deskripsi Inggris: karya, cara main, workflow, di mana AI+3D dipakai, deklarasi tool jujur
- [ ] Rey baca risiko lisensi §7 dan beri izin submit eksplisit
- [ ] Submit track **Gaming** sebelum **25 Jan 2027 06:59 WIB** (target internal: 20 Jan 2027)
- [ ] Simpan bukti submit (screenshot + waktu); entry masih bisa diedit s.d. deadline

## 9. Langkah Rey (yang hanya bisa Rey)

1. Akun Meshy gratis + generate 3 aset prioritas (§5) — atau beri akses sesi login supaya worker yang generate di akun Rey.
2. Mainkan prototipe 1 ronde penuh, laporkan rasa/bug (terutama: kecepatan perahu, Kala terlalu galak/tidak, timer 3 menit cukup/tidak).
3. Keputusan lisensi §7 + izin submit.
4. Bila finalis: KTP, rekening bank USD/IDR, W-8BEN dalam 14 hari.

---

## 10. Rencana Tripothon S1.5 (fondasi yang sama)

Fakta dari scout: sudah registered (Discord rynald.), aplikasi 25.000 API Credits terkirim, saldo masih 200 menunggu distribusi manual, pool s.d. $74.200, game 3–5 menit wajib pakai Tripo Studio/API + bukti, submit 1–31 Jan 2027, payout Indonesia belum terkonfirmasi (email organizer terkirim).

Rencana:
1. **Tunggu credits masuk** (cek saldo berkala; jangan beli credits). Sambil menunggu, game ini sudah memenuhi durasi: 1 ronde penuh ±2–3 menit, bisa diperpanjang ke 3–5 menit dengan timer 240 dtk + gerbang ke-4 opsional bila aturan Tripothon menuntut minimum 3 menit gameplay — sesuaikan setelah baca aturan final Tripothon.
2. **Generate aset versi Tripo** (hero/Kala/gerbang) di Tripo Studio/API — terpisah dari aset Meshy supaya bukti penggunaan tiap tool bersih dan tidak melanggar deklarasi.
3. **Bukti penggunaan**: screenshot Tripo Studio (prompt, model, unduh), riwayat API/credits terpakai, dan video singkat aset Tripo di dalam game. Simpan sejak generate pertama.
4. Pasang .glb Tripo ke build Tripothon (fork dari index.html ini), QA ulang.
5. **Jangan submit sebelum payout Indonesia terkonfirmasi** atau Rey sadar menerima risiko payout tidak cair. Email organizer sudah terkirim — tunggu jawaban, follow-up sopan bila 7 hari tanpa balasan.
6. Submit window 1–31 Jan 2027; target internal pertengahan Jan setelah aset Tripo terpasang.

Perbedaan build Meshy vs Tripothon: hanya aset AI + deskripsi/bukti tool. Gameplay, kode, dan video dasar sama — hemat waktu, tapi deklarasi tool di tiap kompetisi harus menyebut tool yang benar-benar dipakai di build itu.

---

## 11. Adaption GLM-5.2

Dipakai: helper `~/workspace/custom-connectors/custom.adaption/bin/adaption.py`, `models` OK (glm-5.2 tersedia), 1x `chat --model glm-5.2` untuk review konsep. Output diadaptasi, tidak ditempel mentah: nama "Lentera Pertiwi: Penjaga Fajar" dan prioritas aset (hero ukir, Kala, candi bentar) diambil dari saran GLM-5.2; risiko yang ia sebut (clipping, hitbox, keseimbangan timer) dijawab di build dengan tabrakan lunak menara, radius tangkap longgar (2,6 unit), invulnerability 1,8 dtk setelah kena, dan timer 180 dtk untuk 3 gerbang. Biaya/usage: respons terpotong di log worker sehingga angka `usage.cost` tidak terlihat — **tidak diklaim**. Saldo kredit tidak dicek ulang di lane ini.
