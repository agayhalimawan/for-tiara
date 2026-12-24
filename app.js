/* =====================================================================
   CONFIG — semua teks & tombol on/off ada di sini. Edit bagian ini saja.
   ===================================================================== */
const CONFIG = {
  // Ubah ke true di hari ulang tahun Tiara: banner, balon, kue & "Tiup Lilin" muncul.
  IS_BIRTHDAY: false,
  // false = tanpa efek suara kertas / stempel / kamera (kotak musik tetap punya tombol sendiri).
  SOUND_EFFECTS: true,

  // ---------- LAGU ----------
  MUSIC: {
    TITLE: "love.",
    ARTIST: "wave to earth",
    YOUTUBE_ID: "Q49pnA4jsp8",  // video lirik resmi dari kanal wave to earth
    FILE: "",                   // opsional, misal "./assets/song.mp3" untuk audio yang memang boleh kamu sebarkan; kalau diisi, menggantikan YouTube
    AUTOPLAY: true,             // mulai saat segel dibuka
    LOOP: true,
    VOLUME: 0.55,               // 0 sampai 1
    DEDICATION_NOTE: "Tiap lagu ini lewat, yang kepikiran selalu kamu. Jadi sekalian aja aku titip di sini.",
  },
  // Lirik utama dibaca dari assets/lyrics.lrc. Ini cadangannya, formatnya: { t: detik, o: "Hangul", r: "romanisasi", m: "terjemahan" }
  LYRICS: [],
  // Muncul pelan di atas pemutar saat liriknya belum diisi, atau saat memilih "Catatan Vans".
  MUSIC_WHISPERS: [
    "lagu ini aku putar sambil mikirin kamu",
    "dengerinnya pelan-pelan aja",
    "kalau bisa, aku mau dengerin ini bareng",
    "yang ini khusus buat kamu",
    "semoga harimu setenang lagu ini",
  ],

  // ---------- FOTO ASLI ----------
  // Tambah foto: taruh file di assets/photos/, lalu tambah satu baris di sini.
  // cropFocus = bagian foto yang diutamakan saat dipotong bingkai ("kiri-kanan% atas-bawah%"). tag & date boleh "".
  MEMORIES: [
    { src: "fotbar-cosplay.webp", caption: "Yang paling standout.", date: "Desember 2026", tag: "cosplay", cropFocus: "40% 20%" },
    { src: "fotbar-cafe.webp",    caption: "Yang selalu nyempil di foto randomku.", date: "Desember 2026", tag: "kafe", cropFocus: "55% 20%" },
    { src: "fotbar-bioskop.webp", caption: "Sederhana, tapi selalu bikin senyum.", date: "Desember 2026", tag: "bioskop", cropFocus: "55% 20%" },
  ],
  POSTCARD_PHOTO: { src: "fotbar-bioskop.webp", cropFocus: "44% 50%" }, // foto di depan kartu pos
  // Catatan di bawah foto, juga bisa dibuka dari tampilan foto besar. Tiap baris body = satu paragraf.
  PHOTO_CONFESSION: {
    body: [
      "aku kangen excited kamu aku kangen pap pap random kamu, yang ngisi galeriku yang monoton, selalu ada kamu yang nyempil di antara foto foto random ku😅❤️,",
      "aku berharap kita bisa balik kaya sebelumnya namun dengan versi yang lebih baik, aku sudah siap dengan semuanya, aku tetap menunggu kamu sampai kapan pun itu jadi...,",
      "please kembali lagi ya..❤️❤️🌹",
    ],
    open: "Baca catatan",
    close: "Lihat fotonya",
  },
  WALL: { title: "Potongan Kita", subtitle: "Ketuk fotonya buat lihat lebih besar." },

  // ---------- LAYAR SANDI (opsional) ----------
  // Ini cuma menahan orang yang iseng buka. Repo GitHub Pages gratis bersifat publik: jawaban, teks,
  // dan foto tetap bisa dilihat siapa pun yang membuka kode atau link filenya. Jangan pakai sandi sungguhan.
  PASSCODE: {
    ENABLED: false,
    QUESTION: "Tanggal spesial kita?",
    ANSWERS: ["01-01-2026", "1 januari 2026"], // ganti dulu; huruf besar, spasi, dan tanda baca diabaikan
    HINT: "Tulis seperti 01-01-2026",
    BUTTON: "Buka",
    WRONG: "Belum pas, coba lagi ya.",
  },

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

  // Catatan di bawah gambar pembuka. Tiap baris body = satu paragraf.
  REZE_NOTE: {
    eyebrow: "TENTANG ILUSTRASI INI",
    title: "Kenapa selalu Reze?",
    body: [
      "Oh iya raaa kamu tau ga? setiap aku bilang reze itu aku lagi ngomongin kamu.",
      "iya kamu udah jadi reze buat aku, jadi tiap aku mention reze ntah repost or anything, aku ngeliat reze itu kamu,",
      "i love you as much as i love reze, always be my reze ya 🌹🌹 and i will be your flower boy 😛🌹.",
    ],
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
    "aa..",
    "aku janji untuk terakhir ini aku akan berubah sepenuhnya, aku akan buat kamu bahagia, ayo kita kabur dari sini dan hidup bahagia berdua selamanya, jadi aku mohon..mohoon bgt kamu balik lagi ya...",
    "aku ga bisa hidup tanpa kamu, kamu adalah semua first time aku, aku mau memegang tangan mu lagi..., aku mau kita nge event lagi ya aku mau cosdate sama kamu, kita juga belum ke ragunan bareng, belum ke aquarium bareng...",
    "please kalau kamu butuh aku lagi aku selama nya di sisi kamu, aku ga akan kemana mana..kamu tau aku dimana, aku harap kamu juga berpikir begini.., please jangan tinggalin aku. I love you..",
  ],
  LETTER_CLOSING: "Selalu menunggumu,",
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
    "couple-black": "always be my reze.",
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
    { img: "couple-bouquet", caption: "your flower boy.", bg: "#C9DCE6", fit: "contain", pos: "50% 100%" },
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
    { title: "Cosdate & Nge-event Lagi", text: "Satu hari penuh bebas pilih karakter, foto sepuasnya, dan jadi yang paling seru bareng kamu." },
    { title: "Jalan ke Ragunan Bareng", text: "Mimpi sederhana yang belum kesampaian — jalan pelan, jajan, dan ketawa seharian." },
    { title: "Ke Aquarium Bareng", text: "Jalan di bawah kaca biru, pegangan tangan, tanpa buru-buru." },
    { title: "Selalu di Sisi Kamu", text: "Kapan pun kamu butuh, aku nggak ke mana-mana. Kamu selalu tahu aku di mana." },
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

  // Penutup: dua baris, tanpa kembang api.
  CLOSING_VOW: ["you're my future wife ❤️❤️", "Menua bersama, sampai maut memisahkan."],
  FINALE: {
    sign: "— Vans",
    close: "Tutup & simpan lagi",
    copy: "Salin pesan balasan untuk Vans",
  },
  REPLY: {
    presets: [
      "Aku udah baca semuanya.",
      "Makasih udah jujur ya, aku butuh waktu sebentar.",
      "Boleh kita ngobrol pelan-pelan?",
    ],
    hint: "Ketuk salah satu untuk menyalin, atau tulis sendiri.",
    label: "Tulis pesan sendiri",
    button: "Salin",
    copied: "Tersalin. Tinggal tempel di chat Vans.",
    failed: "Belum bisa menyalin otomatis. Tekan lama pesannya untuk menyalin.",
  },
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
  const photo = (n) => `./assets/photos/${n}`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const body = document.body;
  body.dataset.at = "0";

  $$("[data-t]").forEach((n) => { n.textContent = n.dataset.t.split(".").reduce((o, k) => o?.[k], CONFIG) ?? ""; });

  /* ---------- audio: everything is synthesised ---------- */
  let onSfx = () => {};
  const audio = (() => {
    let ctx, master, meter, noise, timer, step = 0, next = 0, bus;
    const ready = () => {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = .7; master.connect(ctx.destination);
        try { meter = ctx.createAnalyser(); meter.fftSize = 64; meter.smoothingTimeConstant = .85; } catch { meter = null; }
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
    const fx = (fn, duck = true) => () => { if (CONFIG.SOUND_EFFECTS && ready()) { if (duck) onSfx(); fn(ctx.currentTime + .01); } };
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
      pop: fx((t) => bell(t, hz(89), .05, .7), false),
      puff: fx((t) => hiss(t, .5, 900, .5, .28, "bandpass", .08)),
      music(on) {
        clearInterval(timer);
        if (bus) { const b = bus; b.gain.setTargetAtTime(0, ctx.currentTime, .12); setTimeout(() => b.disconnect(), 900); bus = null; }
        if (!on) return true;
        if (!ready()) return false;
        bus = ctx.createGain(); bus.connect(master); if (meter) bus.connect(meter); step = 0; next = ctx.currentTime + .08; tick(); timer = setInterval(tick, 160);
        return true;
      },
      level(v) { if (bus) bus.gain.setTargetAtTime(v, ctx.currentTime, .1); },
      // lets a same-origin <audio> drive the meter; silently skipped where unsupported
      tap(node) { try { if (!ready() || !meter || node.captured || ctx.state !== "running") return; const s = ctx.createMediaElementSource(node); s.connect(ctx.destination); s.connect(meter); node.captured = true; } catch { /* keep plain playback */ } },
      meter() { if (!meter) return null; const d = new Uint8Array(meter.frequencyBinCount); meter.getByteFrequencyData(d); return [d[1], d[4], d[9]].map((v) => v / 255); },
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

  // The scrollbar's width is handed back as padding so locking the page never shifts it.
  let opener = null;
  const openDialog = (d) => {
    opener = document.activeElement; const r = document.documentElement;
    r.style.paddingRight = innerWidth - r.clientWidth + "px"; r.classList.add("lock"); d.showModal(); note.classList.remove("on");
  };
  // Emoji sit slightly smaller than the serif text and never stretch its line.
  const rich = (n, text) => { text.split(/(\p{Extended_Pictographic}\uFE0F?)/u).forEach((x, i) => { if (x) n.append(i % 2 ? el("span", "emo", x) : x); }); return n; };
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* in-app browsers: use the old way */ }
    const back = document.activeElement, t = el("textarea", "offscreen"); t.value = text; t.readOnly = true; body.append(t); t.focus({ preventScroll: true }); t.setSelectionRange(0, text.length);
    let ok = false; try { ok = document.execCommand("copy"); } catch { /* unsupported */ }
    t.remove(); back?.focus?.({ preventScroll: true }); return ok;
  };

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

  /* ---------- lyrics: [mm:ss.xx] original | romanised | translation (plain LRC and SRT also work) ---------- */
  const parseLyrics = (raw) => {
    const out = [], text = raw.replace(/^\uFEFF/, "").replace(/\r/g, ""), sec = (m, s) => +m * 60 + +s.replace(",", ".");
    const push = (t, line) => { const [o = "", r = "", m = ""] = line.split("|").map((x) => x.trim()); if (o || r || m) out.push({ t: Math.max(0, t), o, r, m }); };
    if (/-->/.test(text)) text.split(/\n{2,}/).forEach((b) => { const m = b.match(/(\d+):(\d+):(\d+[,.]\d+)\s*-->.*\n([\s\S]+)/); if (m) push(+m[1] * 3600 + sec(m[2], m[3]), m[4].trim().replace(/\n/g, " | ")); });
    else {
      const off = (+(text.match(/^\[offset:\s*([+-]?\d+)\]/m) || [])[1] || 0) / 1000;
      text.split("\n").forEach((l) => { l = l.trim(); if (!l || l[0] === "#") return; const tags = [...l.matchAll(/\[(\d+):(\d+(?:[.,]\d+)?)\]/g)], rest = l.replace(/\[[^\]]*\]/g, "").trim(); tags.forEach((g) => push(sec(g[1], g[2]) - off, rest)); });
    }
    return out.sort((a, b) => a.t - b.t);
  };

  /* ---------- player: official song, music box, or silence ---------- */
  const player = (() => {
    const M = CONFIG.MUSIC, seek = $("#seek"), panel = $("#player"), more = $("#more"), ribbon = $("#ribbon"), tapBtn = $("#tapPlay"), sheet = $("#lyrics"), lyBody = $("#lyBody"), root = document.documentElement;
    const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    let mode = "off", lastMode = "song", want = false, vol = 0, duck = 1, muted = false, fadeT, duckT, checkT, hiddenPause = false, scrubbing = false, lines = [], active = -1, rib = "lyrics", ribText = "";

    const fileSong = () => {
      const a = new Audio(); a.preload = "metadata"; a.loop = M.LOOP; a.src = M.FILE; let bad = false;
      a.addEventListener("error", () => { bad = true; failed(); }); ["play", "pause", "ended"].forEach((e) => a.addEventListener(e, () => sync()));
      $("#screen").classList.add("art");
      return { ready: () => !bad, play: () => a.play().then(() => audio.tap(a)).catch((e) => { if (e.name === "NotAllowedError") blocked(); }), pause: () => a.pause(), seek: (t) => { a.currentTime = t; }, time: () => a.currentTime, dur: () => a.duration || 0, on: () => !a.paused && !a.ended, volume: (v) => { a.volume = v; } };
    };
    const tubeSong = () => {
      let p, ok = false, st = -1, asked = false;
      const load = () => {
        if (asked) return; asked = true;
        window.onYouTubeIframeAPIReady = () => { p = new YT.Player("yt", { host: "https://www.youtube-nocookie.com", videoId: M.YOUTUBE_ID, width: "100%", height: "100%", playerVars: { playsinline: 1, rel: 0 }, events: {
          onReady: () => { ok = true; apply(); if (want && mode === "song") p.playVideo(); },
          onError: () => { ok = false; failed(); },
          onStateChange: (e) => {
            st = e.data;
            if (st === 0 && M.LOOP) { p.seekTo(0, true); p.playVideo(); }
            if (st === 1 && !want) { if (mode === "box") audio.music(false); mode = lastMode = "song"; want = true; if (vol < .05) fade(M.VOLUME, 600); } // started from the video itself
            if (st === 2 && !hiddenPause) want = false;
            sync();
          } } }); };
        const s = el("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => failed(); document.head.append(s);
      };
      if (document.readyState === "complete") setTimeout(load, 300); else addEventListener("load", () => setTimeout(load, 300));
      return { ready: () => ok, play: () => { load(); if (ok) p.playVideo(); }, pause: () => { if (ok) p.pauseVideo(); }, seek: (t) => { if (ok) p.seekTo(t, true); }, time: () => (ok && p.getCurrentTime()) || 0, dur: () => (ok && p.getDuration()) || 0, on: () => st === 1 || st === 3, volume: (v) => { if (ok) p.setVolume(Math.round(v * 100)); } };
    };
    const song = M.FILE ? fileSong() : tubeSong();

    const apply = () => { song.volume(muted ? 0 : clamp(vol * duck, 0, 1)); audio.level(muted ? 0 : 1); };
    const fade = (to, ms, done) => { clearInterval(fadeT); const from = vol, t0 = performance.now(); fadeT = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); vol = from + (to - from) * k; apply(); if (k === 1) { clearInterval(fadeT); done?.(); } }, 60); };
    onSfx = () => { if (mode !== "song" || !song.on()) return; duck = .65; apply(); clearTimeout(duckT); duckT = setTimeout(() => { duck = 1; apply(); }, 400); };
    const blocked = () => { tapBtn.hidden = false; };
    let dead = false; // the song cannot load here, so later attempts go straight to the music box
    const failed = () => { dead = true; if (mode === "song" && want) { setMode("box"); showToast("Lagunya belum bisa dimuat, jadi kotak musik dulu ya."); } };
    const playing = () => want && (mode === "song" ? song.on() : mode === "box");

    const playSong = (ms) => {
      want = true; if (dead) return failed(); vol = 0; apply(); song.play(); fade(M.VOLUME, ms);
      clearTimeout(checkT);
      checkT = setTimeout(() => {
        if (mode !== "song" || !want || song.on()) return;
        if (song.ready()) return blocked();
        checkT = setTimeout(() => { if (mode === "song" && want && !song.on()) song.ready() ? blocked() : failed(); }, 9000);
      }, 3200);
    };
    const stop = () => { want = false; clearTimeout(checkT); clearInterval(fadeT); song.pause(); audio.music(false); tapBtn.hidden = true; };
    const setMode = (m, ms = 900) => { stop(); mode = m; if (m !== "off") lastMode = m; if (m === "song") playSong(ms); if (m === "box") { want = audio.music(true); apply(); } sync(); };
    const toggle = () => { if (playing()) { stop(); sync(); } else setMode(mode === "off" ? lastMode : mode); };

    /* lyrics sheet */
    const buildLyrics = () => {
      lyBody.textContent = "";
      const src = lines.length ? lines : CONFIG.MUSIC_WHISPERS.map((o) => ({ o }));
      src.forEach((l) => {
        const n = el(lines.length ? "button" : "p", "ly");
        [["o", l.o], ["r", l.r], ["m", l.m]].forEach(([k, v]) => { if (v) n.append(el("span", k, v)); });
        if (lines.length) { n.type = "button"; n.addEventListener("click", () => { if (mode !== "song") setMode("song"); else if (!song.on()) { want = true; song.play(); } song.seek(l.t + .01); active = -1; }); }
        lyBody.append(n);
      });
      lyBody.classList.toggle("untimed", !lines.length); $("#lyShow").hidden = !lines.length;
      $$("#lyShow button").forEach((b) => { b.hidden = !lines.some((l) => l[b.dataset.k]); });
      sheet.setAttribute("aria-label", lines.length ? "Lirik" : "Catatan Vans");
    };
    const centre = (smooth) => { const n = lyBody.children[active]; if (n && sheet.open && lines.length) lyBody.scrollTo({ top: n.offsetTop - lyBody.clientHeight / 2 + n.offsetHeight / 2, behavior: smooth && !calm.matches ? "smooth" : "auto" }); };
    $$("#lyShow button").forEach((b) => b.addEventListener("click", () => { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); lyBody.classList.toggle("no-" + b.dataset.k, !on); centre(false); }));
    lines = CONFIG.LYRICS.slice().sort((a, b) => a.t - b.t); buildLyrics();
    if (location.protocol !== "file:") fetch("./assets/lyrics.lrc").then((r) => r.ok ? r.text() : "").then((t) => { const p = parseLyrics(t); if (p.length) { lines = p; buildLyrics(); } }).catch(() => {});

    /* UI */
    const discs = $$(".disc").map((d) => { if (!d.animate || calm.matches) return null; const a = d.animate([{ rotate: "0deg" }, { rotate: "360deg" }], { duration: 4200, iterations: Infinity }); a.playbackRate = 0; return a; }).filter(Boolean);
    let spin = 0;
    const setText = (n, t) => { if (n.textContent !== t) n.textContent = t; };
    const press = (seg, v) => $$("button", seg).forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
    const sync = () => {
      const on = playing(), s = mode === "song";
      if (on) tapBtn.hidden = true;
      body.classList.toggle("playing", on);
      $("#music").setAttribute("aria-label", on ? "Jeda musik" : "Putar musik"); setText($("#pp"), on ? "Jeda" : "Putar");
      press($("#srcSeg"), mode); press($("#ribSeg"), rib);
      setText($("#plSub"), mode === "box" ? "diganti kotak musik" : M.ARTIST);
      const t = s ? song.time() : 0, d = s ? song.dur() : 0;
      seek.disabled = !d; if (!scrubbing) { seek.value = d ? t / d * 1000 : 0; setText($("#now"), mmss(t)); } seek.style.setProperty("--p", seek.value / 10 + "%");
      setText($("#len"), d ? mmss(d) : "–:––");
      let i = -1; if (s) while (i + 1 < lines.length && lines[i + 1].t <= t + .12) i++;
      if (i !== active) { lyBody.children[active]?.classList.remove("on"); active = i; if (lines.length) lyBody.children[i]?.classList.add("on"); centre(true); }
      let txt = "";
      if (on && rib === "lyrics" && s && lines.length) txt = lines[i] ? lines[i].o || lines[i].m || lines[i].r : "";
      else if (on && rib !== "none" && body.dataset.at !== "2") { const c = performance.now() / 1000; if (c % 15 < 7) txt = CONFIG.MUSIC_WHISPERS[Math.floor(c / 15) % CONFIG.MUSIC_WHISPERS.length]; }
      if (txt !== ribText) { ribText = txt; ribbon.classList.remove("on"); if (txt) setTimeout(() => { ribbon.textContent = ribText; if (ribText) ribbon.classList.add("on"); }, 260); }
    };
    setInterval(() => {
      sync();
      const target = playing() ? 1 : 0; if (spin !== target) { spin = Math.abs(target - spin) < .12 ? target : spin + Math.sign(target - spin) * .12; discs.forEach((a) => { a.playbackRate = spin; }); }
      const lv = target && !calm.matches ? audio.meter() : null, live = lv && lv.some((v) => v > .02);
      body.classList.toggle("metered", !!live);
      if (live) { lv.forEach((v, k) => root.style.setProperty("--e" + k, .3 + v * .7)); root.style.setProperty("--glow", .25 + lv[0] * .5); } else root.style.removeProperty("--glow");
    }, 160);

    const openPanel = (on) => { panel.hidden = !on; more.setAttribute("aria-expanded", on); body.classList.toggle("panel", on); };
    more.addEventListener("click", () => openPanel(panel.hidden));
    addEventListener("pointerdown", (e) => { if (!panel.hidden && !e.target.closest("#player,#dock,dialog")) openPanel(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden && !$("dialog[open]")) { openPanel(false); more.focus(); } });
    $("#music").addEventListener("click", toggle); $("#pp").addEventListener("click", toggle);
    $("#mute").addEventListener("click", (e) => { muted = !muted; e.currentTarget.setAttribute("aria-pressed", muted); e.currentTarget.textContent = muted ? "Bunyikan" : "Bisukan"; apply(); });
    $("#openLyr").addEventListener("click", () => { openPanel(false); openDialog(sheet); requestAnimationFrame(() => centre(false)); });
    $$("#srcSeg button").forEach((b) => b.addEventListener("click", () => { if (b.dataset.v !== mode || !playing()) setMode(b.dataset.v); }));
    $$("#ribSeg button").forEach((b) => b.addEventListener("click", () => { rib = b.dataset.v; sync(); }));
    seek.addEventListener("input", () => { scrubbing = true; $("#now").textContent = mmss(seek.value / 1000 * song.dur()); seek.style.setProperty("--p", seek.value / 10 + "%"); });
    seek.addEventListener("change", () => { song.seek(seek.value / 1000 * song.dur()); setTimeout(() => { scrubbing = false; }, 250); });
    // Some phones only allow sound after a tap on the video itself, so bring it into view if this tap is refused too.
    tapBtn.addEventListener("click", () => { tapBtn.hidden = true; song.play(); setTimeout(() => { if (want && mode === "song" && !song.on()) $(".record").scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "center" }); }, 1500); });
    document.addEventListener("visibilitychange", () => {
      if (mode !== "song") return;
      if (document.hidden && song.on()) { hiddenPause = true; song.pause(); } else if (!document.hidden && hiddenPause) { hiddenPause = false; want = true; song.play(); }
    });
    return {
      open() { if (M.AUTOPLAY) setMode(mode === "off" ? lastMode : mode, 2200); },
      rewind() { openPanel(false); if (mode === "song" && song.on()) fade(0, 850, () => { stop(); song.seek(0); sync(); }); else { stop(); song.seek(0); } },
    };
  })();

  /* ---------- optional passcode ---------- */
  const gate = $("#gate"), G = CONFIG.PASSCODE;
  if (G.ENABLED) {
    const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    gate.hidden = false; $("#intro").inert = true; $("#gateIn").focus();
    gate.addEventListener("submit", (e) => { e.preventDefault(); if (G.ANSWERS.some((a) => norm(a) === norm($("#gateIn").value))) { gate.hidden = true; $("#intro").inert = false; $("#seal").focus({ preventScroll: true }); } else $("#gateMsg").textContent = G.WRONG; });
  } else gate.remove();

  /* ---------- scene 0: open / close ---------- */
  const intro = $("#intro"), main = $("#main"), seal = $("#seal"), dock = $("#dock");
  dock.inert = true;
  let busy = false;
  seal.addEventListener("click", () => {
    if (busy) return; busy = true;
    const b = seal.getBoundingClientRect();
    audio.paper(); audio.chime(); player.open(); intro.classList.add("opening");
    burst(b.left + b.width / 2, b.top + b.height / 2, 12, 190, ["#962D32", "#B8965A", "#D7A7AC"]);
    setTimeout(() => {
      scrollTo(0, 0); body.classList.remove("sealed"); body.dataset.at = "1";
      main.inert = dock.inert = false; intro.inert = true; busy = false;
    }, calm.matches ? 200 : 2350);
  });
  const reseal = () => {
    if (busy) return;
    audio.paper(); player.rewind(); intro.classList.remove("opening"); intro.inert = false; main.inert = dock.inert = true;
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
    (p.match(/[^.!?]+[.!?,]*\s*/g) || [p]).forEach((s) => { const i = rich(el("span", "ink"), s); inks.push(i); n.append(i); });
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

  /* ---------- photo wall + lightbox ---------- */
  const strip = $("#strip"), box = $("#lightbox"), MEM = CONFIG.MEMORIES;
  $$("dialog").forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    d.addEventListener("close", () => { const r = document.documentElement; r.classList.remove("lock"); r.style.paddingRight = ""; opener?.focus?.({ preventScroll: true }); });
  });
  let at = 0;
  const lbNote = $("#lbNote"), lbRead = $("#lbRead"), confession = CONFIG.PHOTO_CONFESSION;
  confession.body.forEach((p) => { $("#confess").append(rich(el("p"), p)); lbNote.append(rich(el("p"), p)); });
  const reading = (on) => { lbNote.hidden = !on; $("#lbImg").hidden = $("#lbText").hidden = on; lbRead.setAttribute("aria-expanded", on); lbRead.textContent = on ? confession.close : confession.open; if (on) lbNote.scrollTop = 0; };
  lbRead.addEventListener("click", () => reading(lbNote.hidden));
  const show = (i) => {
    reading(false);
    at = (i + MEM.length) % MEM.length; const m = MEM[at], im = $("#lbImg");
    im.src = photo(m.src); im.alt = m.caption; $("#lbCap").textContent = m.caption; $("#lbDate").textContent = m.date || "";
    if (!calm.matches) im.animate([{ opacity: 0, transform: "scale(.985)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" });
  };
  MEM.forEach((m, i) => {
    const b = el("button", "snap"), pic = el("span", "snap-pic"), im = el("img"), t = el("img", "snap-tape");
    b.type = "button"; b.setAttribute("aria-label", "Perbesar foto: " + m.caption); b.style.setProperty("--r", [-2.6, 1.6, -1.2, 2.4][i % 4] + "deg");
    im.width = 1100; im.height = 733; im.loading = "lazy"; im.decoding = "async"; im.src = photo(m.src); im.alt = ""; im.draggable = false; im.style.objectPosition = m.cropFocus || "50% 50%";
    im.addEventListener("load", () => { if (im.naturalHeight > im.naturalWidth) b.classList.add("tall"); });
    im.addEventListener("error", () => b.remove());
    t.src = asset(i % 2 ? "tape-green-gingham" : "tape-pink-hearts"); t.alt = ""; t.loading = "lazy"; pic.append(im); b.append(t, pic, el("span", "snap-cap", m.caption));
    const meta = [m.date, m.tag].filter(Boolean).join(" · "); if (meta) b.append(el("span", "snap-date", meta));
    if (!i) { const bow = el("img", "snap-bow"); bow.src = asset("red-bow"); bow.alt = ""; b.append(bow); }
    b.addEventListener("click", () => { show(i); openDialog(box); });
    strip.append(b);
  });
  if (!MEM.length) $("#wall").remove();
  if (MEM.length < 2) $$(".nav", box).forEach((n) => n.remove());
  else { $("#lbPrev").addEventListener("click", () => show(at - 1)); $("#lbNext").addEventListener("click", () => show(at + 1)); }
  box.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  let swipeX = null;
  const fig = $("figure", box);
  fig.addEventListener("pointerdown", (e) => { swipeX = e.target.closest("button") ? null : e.clientX; });
  fig.addEventListener("dragstart", (e) => e.preventDefault()); addEventListener("pointercancel", () => { swipeX = null; });
  addEventListener("pointerup", (e) => { if (swipeX === null) return; const d = e.clientX - swipeX; swipeX = null; if (box.open && Math.abs(d) > 45) show(at + (d < 0 ? 1 : -1)); });
  $("#pcPhoto").src = photo(CONFIG.POSTCARD_PHOTO.src); $("#pcPhoto").style.objectPosition = CONFIG.POSTCARD_PHOTO.cropFocus;

  /* ---------- scene 3: stickers, postcard, camera ---------- */
  const mat = $("#mat");
  STICKERS.forEach((s) => {
    const b = el("button", "sticker " + (s.cls || "") + (s.id.startsWith("chibi") ? " chibi" : "")), im = el("img");
    b.type = "button"; b.dataset.note = CONFIG.STICKER_NOTES[s.id] || "";
    im.loading = "lazy"; im.decoding = "async"; im.src = asset(s.id); im.alt = s.alt; im.draggable = false; b.append(im);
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
  // real photos first, illustrations mixed in between
  const real = CONFIG.MEMORIES.map((m) => ({ url: photo(m.src), caption: m.caption, bg: "#E9DFD0", fit: "cover", pos: m.cropFocus || "50% 50%", real: true })), reel = [];
  for (let i = 0; i < Math.max(real.length, CONFIG.POLAROIDS.length); i++) { if (real[i]) reel.push(real[i]); if (CONFIG.POLAROIDS[i]) reel.push(CONFIG.POLAROIDS[i]); }
  const polaroid = (i, fresh) => {
    const p = reel[i % reel.length], f = el("figure", "polaroid" + (fresh ? " new" : "") + (p.real ? " land" : "")), pic = el("div", "pic"), im = el("img");
    im.src = p.url || asset(p.img); im.alt = ""; pic.style.background = p.bg; pic.append(im);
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
  const KEY = "tiara_coupons_v2", C = CONFIG.COUPON_COPY;
  let saved = [];
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) saved = v; } catch { /* private mode */ }
  CONFIG.COUPONS.forEach((c, i) => {
    const b = el("button", "ticket"), t = el("span", "t-body"), m = el("span", "t-main"), s = el("span", "t-stub");
    b.type = "button"; m.append(el("strong", "", c.title.replace(/-/g, "-\u2060")), el("span", "", c.text)); s.append(el("b", "", i + 1), el("em", "", C.stub));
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
  const reply = $("#reply"), copyBtn = $("#copy"), own = $("#own"), R = CONFIG.REPLY;
  const send = async (text) => { const ok = await copyText(text); showToast(ok ? R.copied : R.failed, ok ? 3200 : 7000); };
  R.presets.forEach((p) => { const b = el("button", "preset", p); b.type = "button"; b.addEventListener("click", () => { $$(".preset").forEach((x) => x.classList.toggle("on", x === b)); send(p); }); $("#presets").append(b); });
  copyBtn.addEventListener("click", () => { const on = reply.hidden; reply.hidden = !on; copyBtn.setAttribute("aria-expanded", on); if (on) reply.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "nearest" }); queueTuck(); });
  $("#ownForm").addEventListener("submit", (e) => { e.preventDefault(); const t = own.value.trim(); if (!t) return own.focus(); $$(".preset").forEach((x) => x.classList.remove("on")); send(t); });

  /* ---------- Reze note + closing vow ---------- */
  const slip = $("#slip");
  CONFIG.REZE_NOTE.body.forEach((p) => $("#rezeBody").append(rich(el("p"), p)));
  CONFIG.CLOSING_VOW.forEach((p, k) => { const n = rich($("#vow" + (k + 1)), p); n.hidden = !p; });
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !body.classList.contains("sealed")) { o.disconnect(); slip.classList.add("on"); } }, { rootMargin: "0px 0px -12% 0px" }).observe(slip);

  /* ---------- progress hairline, chapters, and a dock that steps aside ---------- */
  const bar = $("#progress"), rail = $("#rail");
  ["Sampul", "Hero", "Surat", "Foto", "Janji", "Akhir"].forEach((name, k) => {
    const b = el("button"); b.type = "button"; b.append(el("span", "", name), el("i"));
    b.addEventListener("click", () => { if (!k) return reseal(); $(["", "#s1", "#s2", "#wall", "#s4", "#s5"][k])?.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }); });
    rail.append(b);
  });
  let tuckQueued = false;
  const tuck = () => {
    tuckQueued = false;
    const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max, 0, 1) : 0})`;
    body.classList.toggle("past", scrollY > innerHeight * .3);
    const left = dock.offsetLeft - 8, top = dock.offsetTop - 8;
    const hit = $$(".scene p,.scene h2,.ticket,.fin-actions button,.reply,#skip:not(.gone),.egg,#camera").some((n) => { const r = n.getBoundingClientRect(); return r.width && r.bottom > top && r.top < top + dock.offsetHeight + 16 && r.right > left && r.left < left + dock.offsetWidth + 16; });
    body.classList.toggle("tucked", hit && !body.classList.contains("panel") && !dock.matches(":focus-within:has(:focus-visible)"));
  };
  function queueTuck() { if (!tuckQueued) { tuckQueued = true; requestAnimationFrame(tuck); } }
  addEventListener("scroll", queueTuck, { passive: true }); addEventListener("resize", queueTuck); dock.addEventListener("focusin", queueTuck); setInterval(queueTuck, 400);

  /* ---------- dock ---------- */
  const dots = $("#dots");
  const setDot = (n) => { [...rail.children].forEach((b, i) => i === n ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); [...dots.children].forEach((d, i) => d.classList.toggle("on", i === n - 1)); dots.setAttribute("aria-label", `Bagian ${n} dari 5`); };
  setDot(1);
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const n = +e.target.dataset.scene; setDot(n); if (!body.classList.contains("sealed")) body.dataset.at = n; } }), { rootMargin: "-50% 0px -50% 0px" });
  $$("[data-scene]").forEach((s) => seen.observe(s));
})();
