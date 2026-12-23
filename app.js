/* =====================================================================
   CONFIG — semua teks & tombol on/off ada di sini. Edit bagian ini saja.
   ===================================================================== */
const CONFIG = {
  // Ubah ke true di hari ulang tahun Tiara: banner, balon, kue & "Tiup Lilin" muncul.
  IS_BIRTHDAY: false,
  // false = tanpa efek suara kertas / stempel / kamera (kotak musik tetap punya tombol sendiri).
  SOUND_EFFECTS: true,

  INTRO: {
    to: "Untuk Tiara",
    hint: "Ketuk segel untuk membuka surat",
    peek: "Tiara,",
    seal: "V · T",
    postmark: "SPECIAL DELIVERY · FROM VANS ·",
  },

  HERO: {
    title: "For Tiara,",
    subtitle: "sebuah ruang kecil yang aku simpan rapi buat kamu — dari Vans.",
    marginNote: "Dari yang sederhana, tapi paling tulus.",
    cue: "coba tangkap kelopak yang jatuh",
  },

  // Muncul bergantian saat kelopak bunga diketuk.
  PETAL_WHISPERS: [
    "selalu jadi bagian terbaik hari aku",
    "ketawamu tuh nular",
    "jangan lupa makan ya",
    "aku seneng kamu ada",
    "hari ini kamu udah hebat",
    "ceritamu nggak pernah ngebosenin",
    "pelan-pelan aja, aku tungguin",
  ],

  LETTER_DATE: "Desember 2026",
  LETTER_GREETING: "Tiara,",
  LETTER_PARAGRAPHS: [
    "Aku nulis ini pelan-pelan. Tiap mau mulai, kalimatnya kepanjangan di kepala tapi kependekan di layar. Jadi kalau ada bagian yang agak kaku, maklumin ya, yang nulis lagi deg-degan.",
    "Aku mau bilang makasih. Buat obrolan yang niatnya cuma sebentar, buat cerita-cerita kecil yang kamu bagi, dan buat caramu bikin hari yang biasa aja jadi hari yang pengen aku ingat.",
    "Mungkin kamu nggak sadar, tapi sekarang banyak hal yang langsung ngingetin aku ke kamu. Lagu yang lewat, jajanan yang kelihatannya enak, langit yang lagi bagus. Refleksku selalu sama: Tiara harus lihat ini.",
    "Aku tahu nggak semua harimu gampang. Di hari yang berat, kamu nggak harus kelihatan kuat di depan aku. Boleh cerita, boleh diam, boleh ngeluhin hal yang sama tiga kali. Aku tetap di sini.",
    "Aku belum bisa janji hal-hal besar. Tapi aku bisa janji buat hadir, buat dengerin, dan buat terus belajar jadi orang yang bikin kamu tenang.",
    "Makasih ya, udah jadi kamu.",
  ],
  LETTER_CLOSING: "Selalu di pihakmu,",
  LETTER_SIGNATURE: "— Vans",
  LETTER_SKIP: "Tampilkan semua",

  SCRAPBOOK: {
    title: "Meja kecil penuh kamu",
    subtitle: "Balik kartu posnya. Stikernya boleh diketuk, boleh juga digeser-geser.",
  },
  POSTCARD_BACK: { // paling pas di bawah ±110 huruf
    note: "Kalau lagi capek, inget ya: ada satu orang yang selalu seneng lihat namamu muncul di layar.",
    to: "To: Tiara",
    from: "From: Vans",
    date: "Desember 2026",
  },
  // Catatan kecil tiap stiker (kunci = nama file di assets/).
  STICKER_NOTES: {
    "cat-hug": "peluk jarak jauh, sampai belum?",
    "cat-nuzzle": "ini aku kalau kamu lagi ngambek",
    "cat-tail-heart": "ekornya aja kompak",
    "chibi-jump": "ayo jalan-jalan, ke mana aja",
    "chibi-poke": "jangan usil terus dong",
    "couple-blush": "ketahuan salting",
    "couple-black": "janjian baju hitam, yuk",
    "couple-white": "pose andalan kita nanti",
    "apple-heart": "buat yang suka lupa makan",
    "daisy-cluster": "tiga bunga, satu buat tiap senyummu hari ini",
    "bubble-him": "him = aku, semoga",
    "tape-green-gingham": "biar kenangannya nggak lepas",
    "plate-memories": "yang ini beneran bikin senyum",
    "cat-draw-hearts": "numpuk terus tiap hari",
    "dice-hearts": "angka berapa pun, tetap kamu",
  },

  CAMERA: { title: "Satu jepretan lagi", hint: "Ketuk kameranya buat ganti foto kenangan." },
  POLAROIDS: [ // bg: warna latar, fit: cover (penuh) / contain (utuh), zoom: perbesaran
    { img: "panel-top",      caption: "senyum yang ini, tolong disimpan", bg: "#D7A7AC", fit: "cover",   pos: "50% 10%", zoom: 1.32 },
    { img: "panel-bottom",   caption: "muka aku tiap kamu tiba-tiba manis", bg: "#C9DCE6", fit: "cover",   pos: "50% 62%", zoom: 1.24 },
    { img: "couple-bouquet", caption: "bunganya kalah cantik, maaf ya bunga", bg: "#C9DCE6", fit: "contain", pos: "50% 100%" },
    { img: "couple-white",   caption: "dua orang, satu gaya", bg: "#E6C3C6", fit: "contain", pos: "50% 100%" },
  ],

  COUPON_COPY: {
    title: "Janji Kecil dari Vans",
    subtitle: "Empat kupon, tanpa tanggal kedaluwarsa. Ketuk buat menyimpannya.",
    stub: "ketuk, simpan",
    stamp: "TERSIMPAN UNTUK TIARA",
    already: "Kupon ini sudah jadi milikmu. Tagih ke Vans kapan aja.",
  },
  COUPONS: [
    { title: "Satu Buket Bunga Dadakan", text: "Tanpa acara apa-apa. Datang aja, tiba-tiba." },
    { title: "Ngopi / Jajan Favoritmu", text: "Kamu yang pilih tempatnya, aku yang traktir." },
    { title: "Nonton Bareng + Telepon Panjang", text: "Filmnya boleh kamu yang tentuin. Ngobrolnya sampai ngantuk." },
    { title: "Pesan Apa Aja Pas Lagi Capek", text: "Makanan, minuman, atau cuma ditemenin. Tinggal bilang." },
  ],
  EASTER_EGG_NOTES: [
    "Guk! Kata Pochita: Tiara harus bahagia hari ini.",
    "Kamu nemu rahasia kecilnya. Hadiahnya: disayang Vans.",
    "Pochita minta roti. Vans minta kabar kamu.",
    "Psst, jangan bilang Vans kalau dia senyum-senyum pas bikin ini.",
  ],

  BIRTHDAY: {
    message: "Selamat ulang tahun, Tiara. Pejamkan mata sebentar, bikin satu permintaan.",
    button: "Tiup Lilin",
    done: "Semoga yang tadi kamu minta, pelan-pelan jadi nyata.",
  },

  FINALE: {
    line: "Kalau suatu hari kamu butuh alasan buat senyum, buka surat ini lagi. Isinya masih sama, orangnya juga.",
    sign: "— Vans",
    close: "Tutup & simpan lagi",
    copy: "Salin pesan balasan untuk Vans",
    copied: "Tersalin. Tinggal tempel di WhatsApp Vans.",
    copyFail: "Belum bisa menyalin otomatis. Pesannya: ",
  },
  REPLY_MESSAGE: "Vans, suratnya udah aku baca sampai habis. Makasih ya, aku simpan baik-baik. 🤍",
};

/* Posisi stiker dalam % meja: d = desktop [x, y, lebar], m = HP [x, y, lebar], r = rotasi */
const STICKERS = [
  { id: "cat-hug",            d: [4, 5, 14],      m: [3, 2, 27],     r: -3,   alt: "Dua anak kucing berpelukan" },
  { id: "cat-tail-heart",     d: [21, 4.5, 15],   m: [71, 1.6, 26],  r: 2,    alt: "Dua kucing, ekornya membentuk hati" },
  { id: "plate-memories",     d: [39.5, 7, 19.5], m: [33, 2.6, 36],  r: -2,   alt: "Pelat: These memories make me smile" },
  { id: "chibi-jump",         d: [62, 6, 16],     m: [2.5, 20.5, 33],r: 2,    alt: "Pasangan chibi melompat" },
  { id: "couple-blush",       d: [80, 5, 17],     m: [35, 13, 34],   r: -2,   alt: "Pasangan tersipu" },
  { id: "bubble-him",         d: [18.2, 34, 8.6], m: [76, 15.5, 18], r: 2.5,  alt: "Hati bertuliskan HIM" },
  { id: "apple-heart",        d: [18.6, 55, 8],   m: [9, 32.4, 16],  r: -3,   alt: "Apel dengan gigitan hati" },
  { id: "couple-black",       d: [3.5, 34.5, 13], m: [4, 70.5, 25],  r: -1.5, alt: "Pasangan berbaju hitam" },
  { id: "couple-white",       d: [80.5, 30, 15],  m: [70, 25, 24],   r: 2,    alt: "Pasangan berkemeja putih" },
  { id: "chibi-poke",         d: [7.5, 75.5, 13], m: [36, 28.5, 29], r: -2,   alt: "Chibi saling usil" },
  { id: "cat-nuzzle",         d: [26, 67, 12],    m: [35, 70.8, 25], r: 1.5,  alt: "Dua kucing saling menempel" },
  { id: "daisy-cluster",      d: [43, 74, 11.5],  m: [67, 70.6, 27], r: -3,   alt: "Tiga bunga aster" },
  { id: "dice-hearts",        d: [60, 77, 7.5],   m: [40, 89.4, 14], r: 2.5,  alt: "Dadu bermotif hati" },
  { id: "cat-draw-hearts",    d: [74, 71, 10],    m: [71, 83.4, 20], r: 2,    alt: "Kucing menumpuk hati" },
  { id: "tape-green-gingham", d: [42.5, 26.6, 14],m: [33, 40.4, 33], r: -2.5, alt: "Selotip kotak-kotak hijau", cls: "tape over" },
];

/* ===================== Mesin — tidak perlu diedit ===================== */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const asset = (n) => `./assets/${n}.webp`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const body = document.body;
  body.dataset.at = "0";

  $$("[data-t]").forEach((n) => { n.textContent = n.dataset.t.split(".").reduce((o, k) => o?.[k], CONFIG) ?? ""; });

  /* ---------- audio: everything is synthesised ---------- */
  const audio = (() => {
    let ctx, master, noise, timer, step = 0, next = 0, bus;
    const ready = () => {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = .7; master.connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    };
    const hiss = (t, dur, freq, q, vol, type = "bandpass", attack = .01) => {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noise; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q;
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      s.connect(f).connect(g).connect(master); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
    };
    const bell = (t, freq, vol, dur, out = master) => {
      [[1, 1], [3, .22], [5.4, .08]].forEach(([m, a]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = freq * m;
        g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol * a, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur / Math.sqrt(m));
        o.connect(g).connect(out); o.start(t); o.stop(t + dur + .05);
      });
    };
    const fx = (fn) => () => { if (CONFIG.SOUND_EFFECTS && ready()) fn(ctx.currentTime + .01); };
    const hz = (n) => 440 * 2 ** ((n - 69) / 12);
    // original lullaby: [midi melody | 0, bass | 0], eighth notes in F major
    const M = [77,0,81,84,0,81,79,0,77,0,74,77,0,0,0,0, 74,0,77,81,0,79,77,0,79,0,0,76,0,0,0,0, 77,0,81,84,0,86,84,0,81,0,79,81,0,0,0,0, 82,0,81,79,0,77,76,0,77,0,0,0,0,0,0,0];
    const B = [53,0,60,0,57,0,60,0,50,0,57,0,53,0,57,0, 46,0,53,0,50,0,53,0,48,0,55,0,52,0,55,0, 53,0,60,0,57,0,60,0,50,0,57,0,53,0,57,0, 46,0,53,0,48,0,55,0,53,0,60,0,57,0,0,0];
    const tick = () => {
      while (next < ctx.currentTime + .5) {
        if (M[step]) bell(next, hz(M[step]), .11, 1.9, bus);
        if (B[step]) bell(next, hz(B[step]), .05, 1.6, bus);
        next += .31; step = (step + 1) % M.length;
      }
    };
    document.addEventListener("visibilitychange", () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
    return {
      paper: fx((t) => { hiss(t, .22, 3200, .7, .16, "bandpass", .04); hiss(t + .16, .3, 5200, .8, .1, "bandpass", .09); hiss(t + .42, .42, 2400, .6, .12, "bandpass", .16); }),
      chime: fx((t) => [77, 81, 84, 89].forEach((n, i) => bell(t + .35 + i * .13, hz(n), .1, 1.9))),
      thud: fx((t) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .13);
        g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.0001, t + .24);
        o.connect(g).connect(master); o.start(t); o.stop(t + .26); hiss(t, .07, 900, .5, .25, "lowpass", .002);
      }),
      shutter: fx((t) => { hiss(t, .035, 4200, 1.2, .5, "bandpass", .001); hiss(t + .07, .05, 2300, 1, .4, "bandpass", .001); hiss(t + .14, .26, 1300, 3, .05); }),
      pop: fx((t) => bell(t, hz(89), .05, .7)),
      puff: fx((t) => hiss(t, .5, 900, .5, .28, "bandpass", .08)),
      music(on) {
        clearInterval(timer);
        if (bus) { const b = bus; b.gain.setTargetAtTime(0, ctx.currentTime, .12); setTimeout(() => b.disconnect(), 900); bus = null; }
        if (!on) return true;
        if (!ready()) return false;
        bus = ctx.createGain(); bus.connect(master); step = 0; next = ctx.currentTime + .08; tick(); timer = setInterval(tick, 160);
        return true;
      },
    };
  })();

  /* ---------- toast + floating note ---------- */
  const note = $("#note"), toast = $("#toast");
  let noteT, toastT;
  const showNote = (text, x, y) => {
    note.textContent = text;
    const w = note.offsetWidth, h = note.offsetHeight;
    const top = y - h - 14 < 10 ? y + 26 : y - h - 14;
    note.style.left = clamp(x - w / 2, 10, innerWidth - w - 10) + "px"; note.style.top = clamp(top, 10, innerHeight - h - 10) + "px";
    note.classList.add("on"); clearTimeout(noteT); noteT = setTimeout(() => note.classList.remove("on"), 2600);
  };
  const showToast = (text, ms = 3200) => { toast.textContent = text; toast.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("on"), ms); };

  /* ---------- canvases ---------- */
  const pc = $("#petals"), pg = pc.getContext("2d"), fc = $("#fx"), fg = fc.getContext("2d");
  let W = 0, H = 0;
  const COLORS = [["#E3A2AB", 0], ["#FFFDF9", 1], ["#962D32", 0], ["#EFCB6C", 0], ["#D7A7AC", 0]];
  let petals = [];
  const petal = (anyY) => { const c = COLORS[Math.random() * COLORS.length | 0]; return { x: rand(0, W), y: anyY ? rand(-20, H) : -24, s: rand(7, 13), c, vy: rand(16, 34), sw: rand(10, 26), ph: rand(0, 6.3), a: rand(0, 6.3), va: rand(-.7, .7) }; };
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight;
    if (w === W && Math.abs(h - H) < 120 && W) return; // ignore mobile URL-bar resizes
    W = w; H = h;
    [[pc, pg], [fc, fg]].forEach(([c, g]) => { c.width = W * d; c.height = H * d; c.style.height = H + "px"; g.setTransform(d, 0, 0, d, 0, 0); });
    petals = Array.from({ length: W < 700 ? 15 : 28 }, () => petal(true));
    if (calm.matches) drawPetals(0, 0);
  };
  const drawPetals = (dt, t) => {
    pg.clearRect(0, 0, W, H);
    petals.forEach((p, i) => {
      p.y += p.vy * dt; p.a += p.va * dt; p.px = p.x + Math.sin(t * .7 + p.ph) * p.sw;
      if (p.y > H + 24) { petals[i] = petal(false); petals[i].px = petals[i].x; return; }
      pg.save(); pg.translate(p.px, p.y); pg.rotate(p.a); pg.scale(1, .55 + .35 * Math.sin(t + p.ph));
      pg.beginPath(); pg.moveTo(0, -p.s); pg.bezierCurveTo(p.s * .9, -p.s * .5, p.s * .6, p.s * .8, 0, p.s); pg.bezierCurveTo(-p.s * .7, p.s * .5, -p.s * .7, -p.s * .6, 0, -p.s);
      pg.globalAlpha = .82; pg.fillStyle = p.c[0]; pg.fill();
      pg.globalAlpha = p.c[1] ? .4 : .2; pg.strokeStyle = "#1F1C1A"; pg.lineWidth = .8; pg.stroke(); pg.restore();
    });
  };
  let bits = [];
  const heart = (g, s) => { g.beginPath(); g.moveTo(0, s * .9); g.bezierCurveTo(-s * 1.5, -s * .1, -s * .8, -s * 1.1, 0, -s * .35); g.bezierCurveTo(s * .8, -s * 1.1, s * 1.5, -s * .1, 0, s * .9); g.fill(); };
  const daisy = (g, s) => { g.fillStyle = "#FFFDF9"; g.strokeStyle = "rgba(31,28,26,.25)"; g.lineWidth = .6; for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.ellipse(0, -s * .75, s * .3, s * .55, 0, 0, 7); g.fill(); g.stroke(); } g.fillStyle = "#E5AE35"; g.beginPath(); g.arc(0, 0, s * .36, 0, 7); g.fill(); };
  const burst = (x, y, n, spread, kinds) => {
    if (calm.matches) return;
    for (let i = 0; i < n; i++) { const a = rand(0, 6.3), v = rand(.35, 1) * spread; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - spread * .55, s: rand(4, 8.5), a: rand(0, 6), va: rand(-4, 4), l: 1, d: rand(.6, 1.05), k: kinds[i % kinds.length] }); }
  };
  const drawBits = (dt) => {
    fg.clearRect(0, 0, W, H);
    bits = bits.filter((b) => (b.l -= dt * b.d) > 0);
    bits.forEach((b) => {
      b.vy += 420 * dt; b.vx *= 1 - 1.4 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
      fg.save(); fg.globalAlpha = Math.min(1, b.l * 2.4); fg.translate(b.x, b.y); fg.rotate(b.a);
      if (b.k === "daisy") daisy(fg, b.s); else { fg.fillStyle = b.k; heart(fg, b.s); }
      fg.restore();
    });
  };
  let last = 0, hadBits = false;
  const frame = (ms) => {
    const dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms;
    if (!calm.matches) drawPetals(dt, ms / 1000);
    if (bits.length || hadBits) { hadBits = bits.length > 0; drawBits(dt); }
    requestAnimationFrame(frame);
  };
  size(); addEventListener("resize", size); requestAnimationFrame(frame);

  let whisper = Math.random() * CONFIG.PETAL_WHISPERS.length | 0;
  addEventListener("click", (e) => {
    if (body.classList.contains("sealed") || e.target.closest("button")) return;
    let best = -1, bd = 34;
    petals.forEach((p, i) => { const d = Math.hypot((p.px ?? p.x) - e.clientX, p.y - e.clientY); if (d < bd) { bd = d; best = i; } });
    if (best < 0) return;
    const p = petals[best], x = p.px ?? p.x, y = p.y;
    petals[best] = petal(false); petals[best].px = petals[best].x;
    if (calm.matches) { petals[best].y = rand(0, H); drawPetals(0, 0); }
    burst(x, y, 7, 130, ["#962D32", "#D7A7AC"]); audio.pop();
    showNote(CONFIG.PETAL_WHISPERS[whisper++ % CONFIG.PETAL_WHISPERS.length], x, y);
  });

  /* ---------- scene 0: open / close ---------- */
  const intro = $("#intro"), main = $("#main"), seal = $("#seal"), dock = $("#dock");
  dock.inert = true;
  let busy = false;
  seal.addEventListener("click", () => {
    if (busy) return; busy = true;
    const b = seal.getBoundingClientRect();
    audio.paper(); audio.chime(); intro.classList.add("opening");
    burst(b.left + b.width / 2, b.top + b.height / 2, 12, 190, ["#962D32", "#B8965A", "#D7A7AC"]);
    setTimeout(() => {
      scrollTo(0, 0); body.classList.remove("sealed"); body.dataset.at = "1";
      main.inert = dock.inert = false; intro.inert = true; busy = false;
    }, calm.matches ? 200 : 2350);
  });
  const reseal = () => {
    if (busy) return;
    audio.paper(); intro.classList.remove("opening"); intro.inert = false; main.inert = dock.inert = true;
    body.classList.add("sealed"); body.dataset.at = "0"; note.classList.remove("on");
    setTimeout(() => { scrollTo(0, 0); seal.focus({ preventScroll: true }); }, 900);
  };
  $("#replay").addEventListener("click", reseal); $("#close").addEventListener("click", reseal);

  /* ---------- scene 1: parallax ---------- */
  const spread = $("#spread");
  let px = 0, py = 0, queued = false;
  const drift = () => {
    queued = false; if (scrollY > innerHeight * 2.2) return;
    spread.style.setProperty("--px", px * 7 + "px"); spread.style.setProperty("--py", py * 5 + "px");
    spread.style.setProperty("--sy", clamp(scrollY / 40, 0, 14) + "px");
  };
  const queue = () => { if (!queued && !calm.matches) { queued = true; requestAnimationFrame(drift); } };
  addEventListener("scroll", () => { queue(); note.classList.remove("on"); }, { passive: true });
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; queue(); } }, { passive: true });

  /* ---------- scene 2: letter ---------- */
  const letter = $("#letter"), skip = $("#skip"), sign = $(".sheet-sign"), inks = [];
  CONFIG.LETTER_PARAGRAPHS.forEach((p) => {
    const n = el("p");
    (p.match(/[^.!?]+[.!?]*\s*/g) || [p]).forEach((s) => { const i = el("span", "ink", s); inks.push(i); n.append(i); });
    letter.append(n);
  });
  let inkT = [];
  const finish = () => { inkT.forEach(clearTimeout); [...inks, sign].forEach((n) => n.classList.add("on")); skip.classList.add("gone"); };
  skip.addEventListener("click", finish);
  const write = () => {
    if (calm.matches) return finish();
    inks.forEach((n, i) => inkT.push(setTimeout(() => n.classList.add("on"), 250 + i * 620)));
    inkT.push(setTimeout(finish, 500 + inks.length * 620));
  };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !body.classList.contains("sealed")) { o.disconnect(); write(); } }, { rootMargin: "0px 0px -30% 0px" }).observe($("#sheet"));

  /* ---------- scene 3: stickers, postcard, camera ---------- */
  const mat = $("#mat");
  STICKERS.forEach((s) => {
    const b = el("button", "sticker " + (s.cls || "")), im = el("img");
    b.type = "button"; b.dataset.note = CONFIG.STICKER_NOTES[s.id] || "";
    im.src = asset(s.id); im.alt = s.alt; im.loading = "lazy"; im.draggable = false; b.append(im);
    const v = { "--x": s.d[0], "--y": s.d[1], "--w": s.d[2], "--mx": s.m[0], "--my": s.m[1], "--mw": s.m[2], "--r": s.r };
    for (const k in v) b.style.setProperty(k, v[k]);
    let sx, sy, ox = 0, oy = 0, nx = 0, ny = 0, on = false, moved = false;
    const place = (x, y) => { b.style.setProperty("--dx", x + "px"); b.style.setProperty("--dy", y + "px"); };
    // rubber band: the further from home, the heavier it feels
    const soft = (x, y, max) => { const d = Math.hypot(x, y) || 1, k = max * (1 - Math.exp(-d / max)) / d; return [x * k, y * k]; };
    b.addEventListener("pointerdown", (e) => { if (e.button) return; on = true; moved = false; sx = e.clientX; sy = e.clientY; b.setPointerCapture(e.pointerId); b.classList.add("lift"); });
    b.addEventListener("pointermove", (e) => {
      if (!on) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true; b.classList.add("drag"); note.classList.remove("on");
      [nx, ny] = soft(ox + dx, oy + dy, 130); place(nx, ny);
    });
    const up = () => {
      if (!on) return; on = false; b.classList.remove("drag", "lift");
      if (moved) { const d = Math.hypot(nx, ny), k = d > 70 ? 70 / d : 1; ox = nx * k; oy = ny * k; place(ox, oy); }
    };
    b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up);
    b.addEventListener("click", () => {
      if (moved) { moved = false; return; }
      const r = b.getBoundingClientRect(); audio.pop(); showNote(b.dataset.note, r.left + r.width / 2, r.top + 8);
      b.classList.add("lift"); setTimeout(() => b.classList.remove("lift"), 900);
    });
    b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !on) { const r = b.getBoundingClientRect(); showNote(b.dataset.note, r.left + r.width / 2, r.top + 4); } });
    b.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") note.classList.remove("on"); });
    mat.append(b);
  });

  const card = $("#postcard"), P = CONFIG.POSTCARD_BACK;
  const labelCard = () => card.setAttribute("aria-label", card.getAttribute("aria-pressed") === "true" ? `${P.to}. ${P.note} ${P.from}, ${P.date}` : "Kartu pos: ketuk untuk membalik");
  labelCard();
  card.addEventListener("click", () => { card.setAttribute("aria-pressed", card.getAttribute("aria-pressed") !== "true"); labelCard(); audio.paper(); });

  const stack = $("#polaroids"), flash = $("#flash");
  let shot = 0;
  const polaroid = (i, fresh) => {
    const p = CONFIG.POLAROIDS[i % CONFIG.POLAROIDS.length], f = el("figure", "polaroid" + (fresh ? " new" : "")), pic = el("div", "pic"), im = el("img");
    im.src = asset(p.img); im.alt = ""; pic.style.background = p.bg; pic.append(im);
    f.style.setProperty("--r", [-3, 2, -1.5, 2.5][i % 4] + "deg"); f.style.setProperty("--fit", p.fit); f.style.setProperty("--pos", p.pos); f.style.setProperty("--z", p.zoom || 1);
    f.append(pic, el("figcaption", "", p.caption)); stack.append(f);
    while (stack.children.length > 3) stack.firstChild.remove();
  };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); polaroid(0); } }, { rootMargin: "500px" }).observe(stack);
  $("#camera").addEventListener("click", () => {
    audio.shutter(); flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go");
    polaroid(++shot, true);
  });

  /* ---------- scene 4: coupons ---------- */
  const KEY = "for-tiara-coupons", C = CONFIG.COUPON_COPY;
  let saved = [];
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) saved = v; } catch { /* private mode */ }
  CONFIG.COUPONS.forEach((c, i) => {
    const b = el("button", "ticket"), t = el("span", "t-body"), m = el("span", "t-main"), s = el("span", "t-stub");
    b.type = "button"; m.append(el("strong", "", c.title), el("span", "", c.text)); s.append(el("b", "", i + 1), el("em", "", C.stub));
    t.append(m, s); b.append(t, el("span", "t-stamp", C.stamp));
    const mark = () => { b.classList.add("claimed"); b.setAttribute("aria-pressed", "true"); };
    b.setAttribute("aria-pressed", "false"); if (saved.includes(i)) mark();
    b.addEventListener("click", () => {
      if (b.classList.contains("claimed")) return showToast(C.already);
      mark(); b.classList.add("slam"); saved.push(i);
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private mode */ }
      const r = b.getBoundingClientRect();
      setTimeout(() => { audio.thud(); burst(r.right - 80, r.bottom - 50, 20, 280, ["daisy", "#962D32", "#D7A7AC"]); }, calm.matches ? 0 : 150);
    });
    $("#tickets").append(b);
  });
  let egg = 0;
  $$(".egg").forEach((b) => b.addEventListener("click", () => { audio.pop(); const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, 6, 140, ["#962D32"]); showToast(CONFIG.EASTER_EGG_NOTES[egg++ % CONFIG.EASTER_EGG_NOTES.length], 3800); }));

  /* ---------- scene 5: birthday + finale ---------- */
  if (CONFIG.IS_BIRTHDAY) {
    const box = el("div", "bday"), img = (n, cls, alt = "") => { const i = el("img", cls); i.src = asset(n); i.alt = alt; return i; };
    const candles = el("div", "candles"), msg = el("p", "", CONFIG.BIRTHDAY.message), go = el("button", "btn solid", CONFIG.BIRTHDAY.button);
    for (let i = 0; i < 5; i++) candles.append(el("i")); go.type = "button";
    box.append(img("happy-birthday-banner", "ban", "Happy Birthday"), img("balloon-red", "bl a"), img("balloon-silver", "bl b"), img("cat-meme-cake", "cat", "Kucing bertopi krim dengan kue ulang tahun"), candles, msg, go);
    go.addEventListener("click", () => {
      go.disabled = true; audio.puff();
      [...candles.children].forEach((c, i) => setTimeout(() => c.classList.add("out"), i * 130));
      setTimeout(() => { audio.chime(); msg.textContent = CONFIG.BIRTHDAY.done; go.hidden = true; const r = candles.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 46, 460, ["daisy", "#962D32", "#D7A7AC", "#B8965A"]); }, 850);
    });
    $("#birthday").append(box);
  }
  $("#copy").addEventListener("click", async (e) => {
    const btn = e.currentTarget; let ok = false;
    try { await navigator.clipboard.writeText(CONFIG.REPLY_MESSAGE); ok = true; } catch {
      const t = el("textarea"); t.value = CONFIG.REPLY_MESSAGE; t.readOnly = true; t.style.cssText = "position:fixed;top:0;opacity:0"; body.append(t); t.select();
      try { ok = document.execCommand("copy"); } catch { /* unsupported */ } t.remove(); btn.focus();
    }
    ok ? showToast(CONFIG.FINALE.copied) : showToast(CONFIG.FINALE.copyFail + CONFIG.REPLY_MESSAGE, 9000);
  });

  /* ---------- dock ---------- */
  const music = $("#music"), dots = $("#dots");
  music.addEventListener("click", () => {
    const on = music.getAttribute("aria-pressed") !== "true";
    if (!audio.music(on)) return;
    music.setAttribute("aria-pressed", on); music.setAttribute("aria-label", on ? "Matikan kotak musik" : "Putar kotak musik");
  });
  const setDot = (n) => { [...dots.children].forEach((d, i) => d.classList.toggle("on", i === n - 1)); dots.setAttribute("aria-label", `Bagian ${n} dari 5`); };
  setDot(1);
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const n = +e.target.dataset.scene; setDot(n); if (!body.classList.contains("sealed")) body.dataset.at = n; } }), { rootMargin: "-50% 0px -50% 0px" });
  $$("[data-scene]").forEach((s) => seen.observe(s));
})();
