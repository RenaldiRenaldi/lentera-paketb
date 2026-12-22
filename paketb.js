/* ===== LENTERA PERTIWI — Paket B: progres, level, toko, bos Kala, prestasi, tutorial, harian ===== */
"use strict";
var LV = { id: 0, name: 'Pesisir Fajar', en: 'Dawn Coast', time: 180, enemies: [[-120, -20], [120, -90]], ehp: 2, boss: false, bossHp: 0, weather: null, coins: 1 };
var SPD_MUL = 1, FIRE_CD = 0.75, RANGE = 48, MAX_LIVES = 3, boss = null, curLevel = 0;

(function () {
  const g = id => document.getElementById(id);
  const SK = 'lentera_pertiwi_v2';
  const DEF = { coins: 0, best: 0, stars: [0, 0, 0], unlocked: 1, up: { speed: 0, cd: 0, range: 0, lives: 0 }, ach: [], tut: 0, dailyDate: '', dailyScore: 0, lang: null, muted: null };
  let S = JSON.parse(JSON.stringify(DEF));
  try {
    const r = JSON.parse(localStorage.getItem(SK) || 'null');
    if (r) { S = Object.assign(S, r); S.up = Object.assign({ speed: 0, cd: 0, range: 0, lives: 0 }, r.up || {}); S.stars = (r.stars || [0, 0, 0]).slice(0, 3); S.ach = r.ach || []; }
  } catch (e) { }
  const save = () => { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (e) { } };

  /* ---------- level & toko ---------- */
  const LEVELS = [
    { id: 0, name: 'Pesisir Fajar', en: 'Dawn Coast', time: 180, enemies: [[-120, -20], [120, -90]], ehp: 2, boss: false, bossHp: 0, weather: null, coins: 1 },
    { id: 1, name: 'Selat Berkabut', en: 'Misty Strait', time: 150, enemies: [[-120, -20], [120, -90], [-30, -122]], ehp: 3, boss: false, bossHp: 0, weather: 'fog', coins: 1.5 },
    { id: 2, name: 'Gerbang Kala', en: 'Kala Gate', time: 170, enemies: [[-120, -20], [120, -90]], ehp: 3, boss: true, bossHp: 10, weather: 'storm', coins: 2 }
  ];
  const SHOP = [
    { k: 'speed', n: 'Layar Cepat', en: 'Swift Sails', d: '+8% kecepatan', de: '+8% speed', max: 3, cost: [200, 380, 600] },
    { k: 'cd', n: 'Meriam Cepat', en: 'Quick Cannon', d: '-12% jeda tembak', de: '-12% fire delay', max: 3, cost: [200, 380, 600] },
    { k: 'range', n: 'Bidikan Jauh', en: 'Long Shot', d: '+6 jangkauan', de: '+6 range', max: 2, cost: [250, 450] },
    { k: 'lives', n: 'Lambung Kuat', en: 'Strong Hull', d: '+1 nyawa', de: '+1 life', max: 2, cost: [350, 700] }
  ];
  const ACH = [
    { id: 'first', n: 'Layar Pertama', en: 'First Voyage', d: 'Selesaikan level 1', de: 'Finish level 1' },
    { id: 'combo', n: 'Rentetan Emas', en: 'Golden Streak', d: 'Combo 4x', de: '4x combo' },
    { id: 'noshot', n: 'Tanpa Meriam', en: 'No Cannon', d: 'Menang tanpa menembak', de: 'Win without firing' },
    { id: 'fast', n: 'Kilat', en: 'Lightning', d: 'Menang < 60 dtk', de: 'Win under 60s' },
    { id: 'boss', n: 'Penakluk Kala', en: 'Kala Slayer', d: 'Kalahkan bos Kala', de: 'Defeat the Kala boss' },
    { id: 'all3', n: 'Tiga Bintang', en: 'Three Stars', d: '3 bintang di satu level', de: '3 stars in a level' }
  ];

  function applyUpgrades() {
    SPD_MUL = 1 + 0.08 * S.up.speed;
    FIRE_CD = 0.75 * (1 - 0.12 * S.up.cd);
    RANGE = 48 + 6 * S.up.range;
    MAX_LIVES = 3 + S.up.lives;
  }
  applyUpgrades();

  /* ---------- prestasi & toast ---------- */
  function unlock(id) {
    if (S.ach.includes(id)) return;
    S.ach.push(id); save();
    const a = ACH.find(x => x.id === id); if (!a) return;
    const t = g('toast'); if (!t) return;
    t.textContent = '🏅 ' + tr(a.n, a.en) + ' — ' + tr(a.d, a.de);
    t.classList.add('show');
    clearTimeout(unlock._t); unlock._t = setTimeout(() => t.classList.remove('show'), 3200);
    if (AC && !muted) { tone(784, .18, 'triangle', .14); tone(1046, .3, 'triangle', .12, .12); }
  }

  /* ---------- menu UI ---------- */
  function starStr(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }
  function renderMenu() {
    if (!g('levelList')) return;
    g('mCoins').textContent = '🪙 ' + S.coins;
    g('mBest').textContent = '🏆 ' + S.best;
    // levels
    g('levelList').innerHTML = LEVELS.map((l, i) => {
      const locked = i >= S.unlocked;
      const st = S.stars[i] || 0;
      return `<button class="lvlcard${locked ? ' locked' : ''}${i === curLevel ? ' sel' : ''}" data-lv="${i}" ${locked ? 'disabled' : ''}>
        <b>${locked ? '🔒' : '🏝️'} ${tr(l.name, l.en)}</b>
        <span>⏱ ${Math.floor(l.time / 60)}:${String(l.time % 60).padStart(2, '0')} · ⚔️ ${l.enemies.length}${l.boss ? ' · 👹 bos' : ''}</span>
        <em class="stars">${starStr(st)}</em></button>`;
    }).join('');
    g('levelList').querySelectorAll('button.lvlcard').forEach(b => {
      b.onclick = () => { curLevel = +b.dataset.lv; renderMenu(); };
      b.ondblclick = () => { curLevel = +b.dataset.lv; startGame(curLevel); };
    });
    // shop
    g('shopList').innerHTML = SHOP.map(s => {
      const lvl = S.up[s.k] || 0, maxed = lvl >= s.max, cost = maxed ? 0 : s.cost[lvl];
      const can = !maxed && S.coins >= cost;
      return `<div class="shoprow"><span class="sname">${tr(s.n, s.en)} <i>${lvl}/${s.max}</i><small>${tr(s.d, s.de)}</small></span>
        <button class="buy" data-k="${s.k}" ${maxed || !can ? 'disabled' : ''}>${maxed ? 'MAX' : '🪙 ' + cost}</button></div>`;
    }).join('');
    g('shopList').querySelectorAll('button.buy').forEach(b => {
      b.onclick = () => {
        const s = SHOP.find(x => x.k === b.dataset.k); const lvl = S.up[s.k] || 0;
        if (lvl >= s.max) return; const cost = s.cost[lvl];
        if (S.coins < cost) return;
        S.coins -= cost; S.up[s.k] = lvl + 1; applyUpgrades(); save();
        if (AC && !muted) { tone(659, .14, 'triangle', .16); tone(988, .22, 'triangle', .14, .08); }
        renderMenu(); updateHUD();
      };
    });
    // achievements
    g('achList').innerHTML = ACH.map(a => `<span class="achchip${S.ach.includes(a.id) ? ' got' : ''}" title="${tr(a.d, a.de)}">${S.ach.includes(a.id) ? '🏅' : '🔒'} ${tr(a.n, a.en)}</span>`).join('');
    // daily
    const btn = g('dailyBtn'), today = new Date().toISOString().slice(0, 10);
    const played = S.dailyDate === today;
    if (btn) { btn.textContent = played ? '📅 ' + tr('Harian: ', 'Daily: ') + S.dailyScore + ' ' + tr('(sudah main)', '(played)') : '📅 ' + tr('Tantangan Harian', 'Daily Challenge'); }
    // selected level start label
    g('startBtn').textContent = '▶️ ' + tr('MULAI', 'START') + ' · ' + tr(LEVELS[curLevel].name, LEVELS[curLevel].en);
    syncMenuBtns();
  }

  /* ---------- tutorial ---------- */
  function showTutorial() {
    const p = g('tutPanel'); if (!p) return;
    g('tutTitle').textContent = '🏮 ' + tr('Cara Berlayar', 'How to Sail');
    g('tutBody').innerHTML = tr(
      '<li><b>Gerak</b>: WASD / panah · joystick kiri di HP</li><li><b>Tembak</b>: klik mouse / F / SPASI · tombol FIRE</li><li><b>Boost</b>: SHIFT · tombol BOOST</li><li><b>Tujuan</b>: tangkap 5 kunang-kunang → antar ke gerbang bercahaya ⛩️</li><li>Hindari semburan api patung Kala 🔥 dan kapal bajak laut 🏴‍☠️</li>',
      '<li><b>Move</b>: WASD / arrows · left joystick on phone</li><li><b>Fire</b>: mouse click / F / SPACE · FIRE button</li><li><b>Boost</b>: SHIFT · BOOST button</li><li><b>Goal</b>: catch 5 fireflies → deliver to the glowing gate ⛩️</li><li>Avoid Kala statue fire 🔥 and pirate ships 🏴‍☠️</li>');
    g('tutGo').textContent = '▶️ ' + tr('MENGERTI, MULAI!', 'GOT IT, START!');
    p.classList.remove('hidden');
    p.dataset.lv = curLevel;
  }
  if (g('tutGo')) g('tutGo').onclick = () => {
    S.tut = 1; save(); g('tutPanel').classList.add('hidden');
    startGame(+g('tutPanel').dataset.lv || 0);
  };

  /* ---------- wrap: reset / startGame / endGame ---------- */
  let runShots = 0, runMaxCombo = 0, popups = [], lastScore = 0, pendingWin = false;
  const _reset = reset;
  reset = function () {
    _reset();
    boss = LV.boss ? { x: 0, z: -72, ang: 0, hp: LV.bossHp, max: LV.bossHp, shootT: 5, ph: 0, hitT: 0 } : null;
    runShots = 0; runMaxCombo = 0; popups = []; lastScore = score;
  };
  const _startGame = startGame;
  startGame = function (lvl) {
    if (typeof lvl === 'number') curLevel = lvl;
    if (!S.tut) { showTutorial(); return; }
    LV = Object.assign(LV, LEVELS[curLevel]);
    weatherOverride = LV.weather || null;
    g('dailyMode').value = '';
    _startGame();
    document.body.classList.remove('in-menu');
    lastScore = score;
    const bn = g('banner');
    if (bn) {
      bn.querySelector('b').textContent = '🏝️ ' + tr(LV.name, LV.en);
      bn.querySelector('span').textContent = tr('Level ' + (curLevel + 1) + ' — tangkap 5 kunang-kunang, nyalakan 3 gerbang', 'Level ' + (curLevel + 1) + ' — catch 5 fireflies, light 3 gates');
      bn.classList.add('show'); document.body.classList.add('banner-on');
      clearTimeout(bn._t); bn._t = setTimeout(() => { bn.classList.remove('show'); document.body.classList.remove('banner-on'); }, 2200);
    }
  };
  const _fireCannon = fireCannon;
  fireCannon = function (ax, az) {
    if (state === 'play' && fireCd <= 0) runShots++;
    return _fireCannon(ax, az);
  };
  const _endGame = endGame;
  endGame = function (win, reason) {
    _endGame(win, reason);
    const stars = win ? ((lives >= MAX_LIVES && timeLeft >= LV.time * 0.35) ? 3 : (lives >= 2 ? 2 : 1)) : 0;
    if (win) {
      const gain = Math.round(score / 12 * LV.coins);
      S.coins += gain; S.best = Math.max(S.best, score);
      if (stars > (S.stars[curLevel] || 0)) S.stars[curLevel] = stars;
      if (curLevel + 1 < LEVELS.length) S.unlocked = Math.min(LEVELS.length, Math.max(S.unlocked, curLevel + 2)); /* QA fix: unlock next level (was off-by-one, stayed locked) */
      if (curLevel === 0) unlock('first');
      if (stars === 3) unlock('all3');
      if (runShots === 0) unlock('noshot');
      if (elapsed < 60) unlock('fast');
      if (LV.id === 2 && boss && boss.hp <= 0) unlock('boss');
      const today = new Date().toISOString().slice(0, 10);
      if (g('dailyMode') && g('dailyMode').value === '1') { S.dailyScore = (S.dailyDate === today ? Math.max(S.dailyScore || 0, score) : score); S.dailyDate = today; }
      save();
      // tampilan akhir
      g('endStars').textContent = starStr(stars);
      g('endExtra').innerHTML = `<div class="earn">🪙 +${gain} ${tr('koin', 'coins')} · 🏆 ${tr('terbaik', 'best')} ${S.best}</div>` +
        (curLevel + 1 < LEVELS.length ? `<button id="nextBtn">➡️ ${tr('LEVEL BERIKUTNYA', 'NEXT LEVEL')}</button>` : `<button id="menuBtn">🏠 ${tr('MENU', 'MENU')}</button>`);
      const nb = g('nextBtn'); if (nb) nb.onclick = () => { g('endPanel').classList.add('hidden'); startGame(curLevel + 1); };
    } else {
      save();
      g('endStars').textContent = '';
      g('endExtra').innerHTML = `<button id="menuBtn">🏠 ${tr('MENU', 'MENU')}</button>`;
    }
    const mb = g('menuBtn'); if (mb) mb.onclick = () => { g('endPanel').classList.add('hidden'); state = 'menu'; g('startPanel').classList.remove('hidden'); renderMenu(); };
    g('dailyMode').value = '';
  };
  const _updateHUD = updateHUD;
  updateHUD = function () {
    _updateHUD();
    const lp = g('lvlPill'); if (lp) lp.textContent = '🏝️ L' + (curLevel + 1);
    const cp = g('coinPill'); if (cp) cp.textContent = '🪙 ' + S.coins;
  };
  const _applyLang = applyLang;
  applyLang = function () { _applyLang(); renderMenu(); };
  function syncMenuBtns() {
    const hide = state === 'menu';
    document.body.classList.toggle('in-menu', hide);
    ['muteBtn', 'pauseBtn', 'langBtn'].forEach(id => { const b = g(id); if (b) b.style.display = hide ? 'none' : ''; });
    const l2 = g('mLang2'), m2 = g('mMute2');
    if (l2) l2.textContent = LANG === 'id' ? '🌐 EN' : '🌐 ID';
    if (m2) m2.textContent = muted ? tr('🔇 Bisu', '🔇 Muted') : tr('🔊 Suara', '🔊 Sound');
  }
  if (g('mLang2')) g('mLang2').onclick = () => { audio(); toggleLang(); syncMenuBtns(); };
  if (g('mMute2')) g('mMute2').onclick = () => { toggleMute(); syncMenuBtns(); };
  const _renderMenu = renderMenu;


  /* ---------- musik baru: hangat, melodius, gamelan lembut + pad ---------- */
  const PENTA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
  const MEL = [0, 2, 4, 5, 4, 2, 4, 0, 2, 4, 5, 7, 5, 4, 2, 0, 0, 4, 5, 7, 8, 7, 5, 4, 2, 4, 2, 0, 0, null, 0, null];
  const CHORDS = [130.81, 146.83, 164.81, 174.61];
  let mStep = 0;
  function newMusicStep() {
    if (state !== 'play' || muted) return;
    const s = mStep % 32;
    let nd = 1e9; for (const e of enemies) if (e.state === 'chase') nd = Math.min(nd, Math.hypot(e.x - player.x, e.z - player.z));
    const bossOn = !!(boss && boss.hp > 0);
    musicIntensity = bossOn ? 2 : (nd < 34 ? 2 : (nd < 58 ? 1 : 0));
    if (s % 16 === 0) {
      const root = CHORDS[((mStep / 16) | 0) % 4];
      [1, 1.5, 2, 2.5].forEach((r, i) => tone(root * r, 2.6, 'sine', i === 0 ? .075 : .045, i * .02));
    }
    const n = MEL[s];
    if (n !== null && n !== undefined) {
      const f = PENTA[n % PENTA.length] * 2;
      saron(f, .05 + musicIntensity * .012);
      if (s % 8 === 0) suling(f, 0);
      if (s % 4 === 2) tone(f * 2, .5, 'sine', .016);
    }
    if (s % 8 === 0) kendang(true, .22);
    if (s % 8 === 4) kendang(false, .10);
    if (musicIntensity >= 1 && s % 4 === 2) tone(5200, .06, 'sine', .010);
    if (bossOn && s % 2 === 0) tone(65.4, .38, 'sawtooth', .09);
    if (bossOn && s % 4 === 1) kendang(false, .12);
    if (Math.random() < .02) gullCry();
    mStep++;
  }
  musicStep = newMusicStep;
  window.__musicStep = () => mStep;

  /* ---------- menu music + tombol harian ---------- */
  setInterval(() => {
    if (state !== 'menu' || muted || !AC) return;
    const n = SCALE[(Math.random() * 5) | 0];
    suling(n * 2, 0);
    if (Math.random() < .35) kendang(false, .07);
  }, 1300);
  if (g('dailyBtn')) g('dailyBtn').onclick = () => {
    curLevel = 1; S.tut = S.tut || 1;
    startGame(1); g('dailyMode').value = '1';
  };

  /* ---------- update: bos, popup skor, combo ---------- */
  const _update = update;
  update = function (dt) {
    _update(dt);
    if (state !== 'play') return;
    runMaxCombo = Math.max(runMaxCombo, combo);
    if (runMaxCombo >= 4) unlock('combo');
    if (score > lastScore) { popups.push({ x: player.x, y: 7, z: player.z, t: 0, txt: '+' + (score - lastScore), c: '#ffe28a' }); lastScore = score; }
    // bos Kala
    if (boss && boss.hp > 0) {
      boss.ph += dt; boss.hitT = Math.max(0, boss.hitT - dt);
      const dx = player.x - boss.x, dz = player.z - boss.z, d = Math.hypot(dx, dz) || 1;
      const spd = d > 46 ? 3.2 : (d < 26 ? -1.4 : 0);
      boss.x = clamp(boss.x + dx / d * spd * dt, -WORLD, WORLD);
      boss.z = clamp(boss.z + dz / d * spd * dt, -WORLD, WORLD);
      boss.ang = Math.atan2(dz, dx);
      const prevT = boss.shootT;
      boss.shootT -= dt;
      if (prevT > 1.0 && boss.shootT <= 1.0 && d < 75 && d > 16) showMsg('👹 ' + tr('Kala mengumpulkan api — menjauh!', 'Kala gathers fire — back off!'));
      if (boss.shootT <= 0) {
        boss.shootT = 5.6 + Math.random() * 0.9;
        if (d > 16 && d < 75) {
        const T = clamp(d / 24, .7, 1.8);
        shots.push({ x: boss.x + Math.cos(boss.ang) * 5, y: 6.5, z: boss.z + Math.sin(boss.ang) * 5, vx: dx / T, vy: (2.2 - 6.5) / T + 11 * T, vz: dz / T, from: 'boss', t: 0 });
        if (AC && !muted) { tone(110, .5, 'sawtooth', .3); }
        }
      }
      if (d < 8 && invuln <= 0) {
        lives--; invuln = 1.8; shake = 1; sfx.hurt(); vibrate(80);
        const px = (player.x - boss.x) / d, pz = (player.z - boss.z) / d;
        player.vx = px * 22; player.vz = pz * 22;
        showMsg('👹 ' + tr('Tabrakan Kala! Nyawa', 'Kala rammed you! Lives') + ' ' + lives);
        if (lives <= 0) { updateHUD(); endGame(false, tr('Kala menghancurkan lenteramu.', 'Kala shattered your lantern.')); return; }
      }
      // peluru pemain kena bos
      for (const sh of shots) {
        if (sh.from !== 'player' || sh.dead) continue;
        if (Math.hypot(sh.x - boss.x, sh.z - boss.z) < 14 && sh.y < 9) {
          sh.dead = true; boss.hp--; boss.hitT = .3; shake = Math.max(shake, .7);
          burst(boss.x, 5, boss.z, '#ff6b35', 26); burst(boss.x, 7, boss.z, '#ffd26e', 16);
          sfx.boom(); vibrate(30);
          if (boss.hp <= 0) {
            score += 800; sunkCount++;
            showMsg('👹✨ ' + tr('Kala runtuh! Gerbang terakhir terbuka! +800', 'Kala falls! The last gate opens! +800'));
            burst(boss.x, 6, boss.z, '#8affd1', 60); sfx.gate();
          } else showMsg('💥 ' + tr('Kena Kala!', 'Hit Kala!') + ' ' + boss.hp + '/' + boss.max);
          updateHUD();
        }
      }
      // gerbang terakhir dijaga bos
      const gt = gates.find((gg) => !gg.done);
      if (gt && light >= 5 && dist2(player, gt) < 210 && msgT <= 0) {
        showMsg('👹 ' + tr('Kalahkan Kala dulu sebelum gerbang menyala!', 'Defeat Kala before the gate can light!'));
      }
    }
    // popup
    for (let i = popups.length - 1; i >= 0; i--) { popups[i].t += dt; if (popups[i].t > 1.1) popups.splice(i, 1); }
    // progres harian & simpan berkala
    if (hudT <= 0) { /* noop */ }
  };


  /* ---------- atmosfer: halo kunang-kunang, aura gerbang, lampion langit ---------- */
  function drawAtmosphere(t) {
    if (state !== 'play' && state !== 'pause') return;
    const sprW = glowSprite('#ffe28a'), sprL = glowSprite('#ffb347');
    // halo kunang-kunang
    for (const f of fireflies) {
      if (f.taken) continue; const p = project(f.x, f.y, f.z); if (!p) continue;
      const r = 30 + Math.sin(t * 3 + f.ph) * 5;
      ctx.globalAlpha = .5; ctx.drawImage(sprW, p.x - r, p.y - r, r * 2, r * 2); ctx.globalAlpha = 1;
    }
    // aura gerbang aktif / gerbang penuh
    const ag = gates.find(g => !g.done);
    if (ag) {
      const p = project(ag.x, 6, ag.z);
      if (p) {
        const r = (light >= 5 ? 190 : 120) + Math.sin(t * 2) * 16;
        ctx.globalAlpha = light >= 5 ? .62 : .28; ctx.drawImage(sprW, p.x - r, p.y - r * .8, r * 2, r * 1.6); ctx.globalAlpha = 1;
      }
    }
    // lampion terbang di langit
    for (let i = 0; i < 7; i++) {
      const bx = (0.08 + ((i * 0.137) % 1) * 0.84) * W;
      const sp = 5 + (i % 4) * 3;
      const y = H * .5 - ((t * sp + i * 61) % (H * .6));
      const x = bx + Math.sin(t * .6 + i * 1.7) * 22 + (y / H) * 28;
      const a = .30 + .30 * Math.sin(t * 1.3 + i);
      const r = 22 + (i % 3) * 6;
      ctx.globalAlpha = Math.max(0, a); ctx.drawImage(sprL, x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1;
    }
  }

  /* ---------- gambar bos, popup, flash ---------- */
  const _drawWorld = drawWorld;
  drawWorld = function (t) {
    _drawWorld(t);
    drawAtmosphere(t);
    if (boss && boss.hp > 0 && (state === 'play' || state === 'pause' || state === 'menu')) {
      const b = boss, a = b.ang, ey = 2.4 + Math.sin(b.ph * 2) * .3, hit = b.hitT > 0;
      blob(b.x, b.z + .8, 4.6, -.2, '#3a0a0a', .5, 4.2);
      foamRing(b.x, b.z, 4.6, t, 5.4, .3);
      box(b.x, ey, b.z, 11.5, 2.4, 5.2, hit ? '#7f1d1d' : '#1a0b0b', -a);
      box(b.x, ey + 1.3, b.z, 11.9, .5, 5.6, hit ? '#b91c1c' : '#2b1010', -a);
      cone(b.x + Math.cos(a) * 6, ey + .5, b.z + Math.sin(a) * 6, 1.3, 3.4, '#0b0505', 5);
      cone(b.x - Math.cos(a) * 6, ey + .5, b.z - Math.sin(a) * 6, 1.3, 3.0, '#0b0505', 5);
      const mx = b.x - Math.cos(a) * .2, mz = b.z - Math.sin(a) * .2;
      box(mx, ey + 4.2, mz, .6, 6.6, .6, '#150707');
      poly([[mx, ey + 8.2, mz], [mx - Math.sin(a) * 4.4, ey + 1.7, mz + Math.cos(a) * 4.4], [mx + Math.sin(a) * 4.4, ey + 1.7, mz - Math.cos(a) * 4.4]], '#3b0d0d');
      for (const s of [-1, 1]) { orb(b.x + Math.cos(a) * 3.4 + Math.sin(a) * s * 1.4, ey + 3.3, b.z + Math.sin(a) * 3.4 - Math.cos(a) * s * 1.4, .62, '#ff2d2d', true); }
      // bar HP bos: tetap di atas-tengah layar supaya tidak menumpuk HUD/objektif
      {
        const sx = W / 2, sy = Math.min(H * .2, 150);
        const w = Math.min(300, W * .55);
        ctx.fillStyle = 'rgba(40,0,0,.85)'; ctx.fillRect(sx - w / 2, sy, w, 16);
        ctx.fillStyle = hit ? '#ffd26e' : '#ef4444'; ctx.fillRect(sx - w / 2 + 2, sy + 2, (w - 4) * Math.max(0, b.hp / b.max), 12);
        ctx.strokeStyle = 'rgba(255,210,110,.9)'; ctx.lineWidth = 2; ctx.strokeRect(sx - w / 2, sy, w, 16);
        ctx.fillStyle = '#ffe28a'; ctx.font = '800 15px system-ui,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('👹 KALA ' + Math.max(0, b.hp) + '/' + b.max, sx, sy - 6);
      }
    }
    // lampion terapung (atmosfer)
    if (state === 'play' || state === 'pause' || state === 'menu') drawLanterns(t);
    // popup skor
    if (popups.length && (state === 'play' || state === 'pause')) {
      for (const q of popups) {
        const p = project(q.x, q.y + q.t * 5, q.z); if (!p) continue;
        ctx.globalAlpha = Math.max(0, 1 - q.t / 1.1);
        ctx.font = '900 26px system-ui,sans-serif'; ctx.textAlign = 'center';
        ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,.75)'; ctx.strokeText(q.txt, p.x, p.y);
        ctx.fillStyle = q.c; ctx.fillText(q.txt, p.x, p.y);
        ctx.globalAlpha = 1;
      }
    }
  };


  /* ---------- lampion terapung: hangat, bergoyang pelan ---------- */
  let lanterns = null, lanternGlow = null;
  function initLanterns() {
    const r = (n => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; })(20261223);
    lanterns = [];
    for (let i = 0; i < 34; i++) lanterns.push({ x: (r() - .5) * 280, z: (r() - .5) * 280, ph: r() * 6.28, s: .8 + r() * .5 });
    lanternGlow = document.createElement('canvas'); lanternGlow.width = lanternGlow.height = 96;
    const c = lanternGlow.getContext('2d'), gr = c.createRadialGradient(48, 48, 2, 48, 48, 46);
    gr.addColorStop(0, 'rgba(255,236,170,1)'); gr.addColorStop(.35, 'rgba(255,170,60,.85)'); gr.addColorStop(1, 'rgba(255,120,20,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 96, 96);
  }
  function drawLanterns(t) {
    if (!lanterns) initLanterns();
    const w = weatherAt(elapsed), dim = 1 - Math.min(.7, (w.fog || 0) * .8 + (w.rain || 0) * .4);
    for (const L of lanterns) {
      const x = L.x + Math.sin(t * .22 + L.ph) * 2.2, z = L.z + Math.cos(t * .18 + L.ph) * 2.2;
      if (Math.abs(x - player.x) > 70 || Math.abs(z - player.z) > 70) continue;
      const p = project(x, 1.15 + Math.sin(t * 1.6 + L.ph) * .12, z); if (!p) continue;
      const r = Math.max(9, Math.min(46, 74 * L.s * (p.s / 110)));
      ctx.globalAlpha = .9 * dim;
      ctx.drawImage(lanternGlow, p.x - r, p.y - r, r * 2, r * 2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255,236,180,.95)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, Math.max(1.2, r * .14), Math.max(1.6, r * .20), 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,150,40,.55)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + r * .16, Math.max(1.6, r * .20), Math.max(1.2, r * .12), 0, 0, 7); ctx.fill();
    }
  }

  /* ---------- getaran & auto-pause ---------- */
  function vibrate(ms) { try { if (navigator.vibrate && IS_COARSE) navigator.vibrate(ms); } catch (e) { } }
  function flash() { const f = g('hurtFlash'); if (!f) return; f.classList.add('on'); clearTimeout(flash._t); flash._t = setTimeout(() => f.classList.remove('on'), 140); }
  const _hurt = sfx.hurt; sfx.hurt = function () { vibrate(60); flash(); return _hurt(); };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'play') togglePause();
  });

  /* simpan & pulihkan bahasa / suara */
  const _tl = toggleLang; toggleLang = function () { _tl(); S.lang = LANG; save(); syncMenuBtns(); };
  const _tm = toggleMute; toggleMute = function () { _tm(); S.muted = muted; save(); syncMenuBtns(); };
  if (S.lang) { LANG = S.lang; applyLang(); }
  if (S.muted) { muted = true; }

  /* lanjutkan audio pada gestur pertama (iOS/Chrome) */
  ['pointerdown','touchstart','keydown'].forEach(ev => addEventListener(ev, () => { audio(); }, { passive: true }));

  /* ---------- init menu ---------- */
  renderMenu();
  setInterval(syncMenuBtns, 350);
  window.__menuDbg = () => ({ st: state, hide: state === 'menu', cls: document.body.className, disp: g('muteBtn') ? g('muteBtn').style.display : 'no-btn' });
  setTimeout(() => { try { syncMenuBtns(); window.__menuDbg2 = window.__menuDbg(); } catch (e) { window.__menuDbg2 = 'ERR ' + e; } }, 1500);
  window.__save = () => S;
  window.__levels = () => LEVELS;
  window.__setCoins = n => { S.coins = n; save(); renderMenu(); return S.coins; };
  window.__getBoss = () => boss;
})();
