import { useState, useRef, useCallback, useEffect } from "react";

// ─── FONT INJECT ─────────────────────────────────────────────────────────────
const FONT_STYLE = ``;

// ─── DATA ────────────────────────────────────────────────────────────────────

const JENIS_DESAIN = [
  "Infografis Edukatif (materi pembelajaran)",
  "Infografis Proses / Alur (langkah-langkah)",
  "Infografis Perbandingan (dua sisi)",
  "Infografis Statistik (Data & Grafik)",
  "Infografis Informatif (Listicle)",
  "Infografis Anak-Anak (kids educational)",
  "Infografis Lucu & Menggemaskan",
  "Poster Event / Webinar",
  "Postingan Media Sosial (single)",
  "Iklan Produk / Promosi",
  "Poster Quotes Minimalis",
  "Curriculum Vitae Profesional",
  "Newsletter / Majalah Digital",
  "Slide Presentasi Korporat",
  "Visual Pitch Deck Startup",
  "Thumbnail YouTube",
];

const KARAKTER_VISUAL = [
  "Diserahkan AI (auto select)",
  "Ustadz / Cendekiawan Islam",
  "Profesional Bisnis Korporat",
  "Muslimah Modern",
  "Anak Muda Gen Z",
  "Mahasiswa",
  "Pengusaha UMKM",
  "Content Creator",
  "Asisten AI Futuristik",
  "Siluet Minimalis",
  "Tanpa Karakter",
  "Ilustrasi Kartun Lucu",
  "Karakter 3D Clay",
  "Karakter Anime / Chibi",
  "Anak Kecil Ceria",
  "Keluarga Muslim",
  "Hewan Lucu (Cute Animals)",
];

const IMG_3D_EXAMPLE = "/images/img-01.jpg"

const IMG_FLAT_EXAMPLE = "/images/img-02.jpg"

const IMG_ISO_EXAMPLE = "/images/img-03.jpg"

const IMG_NEO_EXAMPLE = "/images/img-04.jpg"

const IMG_NEON_EXAMPLE = "/images/img-05.jpg"

const IMG_MEMPHIS_EXAMPLE = "/images/img-06.jpg"

const IMG_COMIC_EXAMPLE = "/images/img-07.jpg"

const IMG_WATERCOLOR_EXAMPLE = "/images/img-08.jpg"

const IMG_LINEART_EXAMPLE = "/images/img-09.jpg"

const IMG_PAPERCUT_EXAMPLE = "/images/img-10.jpg"

const IMG_CLAY_EXAMPLE = "/images/img-11.jpg"

const IMG_CINEMATIC_EXAMPLE = "/images/img-12.jpg"

const IMG_CHALK_EXAMPLE = "/images/img-13.jpg"

const IMG_UKIYO_EXAMPLE = "/images/img-14.jpg"

const IMG_DUOTONE_EXAMPLE = "/images/img-15.jpg"

const GAYA_VISUAL = [
  {
    label: "3D Media Campuran — Detail Tinggi",
    value: "3D mixed media with ultra-high detail rendering",
    review: [
      "Rendering volumetrik 3D berdimensi tinggi dengan tekstur bahan nyata",
      "Pencahayaan sinematik dramatis: bayangan dalam, highlight tajam, ambient glow",
      "Kombinasi elemen foto realistis, digital art, dan efek pasca-produksi",
    ],
    gallery: [
      { src: IMG_3D_EXAMPLE, alt: "Contoh poster 3D Media Campuran" },
    ],
  },
  {
    label: "Flat Vector Minimalis",
    value: "Minimalist flat vector illustration style",
    review: [
      "Bentuk geometris bersih tanpa gradien, bayangan, atau efek 3D",
      "Palet warna terbatas (2–4 warna), komposisi bernapas luas",
      "Tipografi sans-serif tebal, hirarki visual jelas melalui ukuran & ruang",
    ],
    gallery: [
      { src: IMG_FLAT_EXAMPLE, alt: "Contoh poster Flat Vector Minimalis" },
    ],
  },
  {
    label: "Seni Digital 3D Isometrik",
    value: "Isometric 3D digital art with clean perspective",
    review: [
      "Perspektif isometrik 45° konsisten di seluruh elemen visual",
      "Elemen mikro detail: jendela, tanaman, karakter kecil dalam scene",
      "Palet hangat atau pastel dengan bayangan lembut untuk kedalaman",
    ],
    gallery: [
      { src: IMG_ISO_EXAMPLE, alt: "Contoh poster Seni Digital 3D Isometrik" },
    ],
  },
  {
    label: "Gradien Neomorfik Abstrak",
    value: "Abstract neomorphic gradient design with soft UI elements",
    review: [
      "Permukaan emboss/deboss lembut dengan highlight dan shadow mono-warna",
      "Gradien halus berlapis pada background dan komponen UI",
      "Bentuk organik tumpang tindih dengan efek glassmorphism transparan",
    ],
    gallery: [
      { src: IMG_NEO_EXAMPLE, alt: "Contoh poster Gradien Neomorfik Abstrak" },
    ],
  },
  {
    label: "Neon Synthwave Cyberpunk",
    value: "Neon synthwave cyberpunk aesthetic with glowing effects",
    review: [
      "Latar gelap pekat (hitam/ungu tua) dengan neon cyan, magenta, kuning",
      "Glow effect intens: garis bersinar, teks neon, refleksi di lantai basah",
      "Grid perspektif retro-futuristik, elemen glitch, dan scanline overlay",
    ],
    gallery: [
      { src: IMG_NEON_EXAMPLE, alt: "Contoh poster Neon Synthwave Cyberpunk" },
    ],
  },
  {
    label: "Ilustrasi Memphis Korporat",
    value: "Corporate Memphis illustration style with bold shapes",
    review: [
      "Bentuk geometris bold, warna terang, garis tangan bergelombang",
      "Figur manusia sederhana tanpa fitur wajah detail, pose dinamis",
      "Komposisi playful-profesional, cocok untuk konteks bisnis modern",
    ],
    gallery: [
      { src: IMG_MEMPHIS_EXAMPLE, alt: "Contoh poster Ilustrasi Memphis Korporat" },
    ],
  },
  {
    label: "Komik Retro Vintage (Titik Halftone)",
    value: "Retro vintage comic book style with Ben-Day halftone dots",
    review: [
      "Titik halftone Ben-Day klasik pada bayangan dan gradien",
      "Warna tegas (CMYK primer), outline tebal hitam, panel komik",
      "Tipografi display retro, speech bubble, efek onomatopoeia",
    ],
    gallery: [
      { src: IMG_COMIC_EXAMPLE, alt: "Contoh poster Komik Retro Vintage" },
    ],
  },
  {
    label: "Cat Air Lembut & Tinta Tipis",
    value: "Soft watercolor illustration with delicate fine ink outlines",
    review: [
      "Bleed warna transparan lembut di atas kertas bertekstur",
      "Outline tinta tipis organik, tidak sempurna, terasa tangan",
      "Palet pastel hangat dengan aksen tinta gelap untuk hierarki",
    ],
    gallery: [
      { src: IMG_WATERCOLOR_EXAMPLE, alt: "Contoh poster Cat Air Lembut & Tinta Tipis" },
    ],
  },
  {
    label: "Seni Garis Elegan & Sentuhan Emas",
    value: "Elegant line art with golden foil highlights and luxury feel",
    review: [
      "Garis tipis presisi di atas latar gelap atau putih bersih",
      "Aksen emas metalik (foil) pada detail key visual dan border",
      "Komposisi simetris, nuansa premium, tipografi serif elegan",
    ],
    gallery: [
      { src: IMG_LINEART_EXAMPLE, alt: "Contoh poster Seni Garis Elegan & Sentuhan Emas" },
    ],
  },
  {
    label: "Potongan Kertas 3D Berlapis",
    value: "Paper cutout craft 3D layered effect with depth shadows",
    review: [
      "Lapisan kertas bertumpuk dengan bayangan drop shadow lunak per lapisan",
      "Tekstur permukaan kertas organik, tepi sedikit tidak rata",
      "Kedalaman visual dari 5–8 lapisan dengan gradien warna antar lapisan",
    ],
    gallery: [
      { src: IMG_PAPERCUT_EXAMPLE, alt: "Contoh poster Potongan Kertas 3D Berlapis" },
    ],
  },
  {
    label: "Render Tanah Liat 3D (Claymation)",
    value: "Claymation clay render 3D with soft plastic surfaces",
    review: [
      "Permukaan plastisin halus dengan spec highlight putih bulat",
      "Warna jenuh cerah, bentuk membulat tidak sempurna seperti tanah liat",
      "Pencahayaan studio lembut, latar studio putih atau warna solid cerah",
    ],
    gallery: [
      { src: IMG_CLAY_EXAMPLE, alt: "Contoh poster Render Tanah Liat 3D Claymation" },
    ],
  },
  {
    label: "Foto Realistis Sinematik (Bokeh)",
    value: "Photorealistic cinematic with bokeh depth-of-field lighting",
    review: [
      "Kedalaman bidang (DOF) nyata: subjek tajam, latar bokeh mulus",
      "Pencahayaan sinematik: golden hour, rim light, anamorphic lens flare",
      "Detail foto hyper-realistis: pori kulit, tekstur kain, refleksi",
    ],
    gallery: [
      { src: IMG_CINEMATIC_EXAMPLE, alt: "Contoh poster Foto Realistis Sinematik Bokeh" },
    ],
  },
  {
    label: "Sketsa Papan Tulis Kapur",
    value: "Chalkboard sketch art style with handwritten chalk texture",
    review: [
      "Latar hijau/hitam papan tulis dengan tekstur chalk dusty",
      "Goresan kapur putih dan warna kapur pastel yang tidak sempurna",
      "Tipografi handwritten chalk, ikon dan ilustrasi sketsa tangan",
    ],
    gallery: [
      { src: IMG_CHALK_EXAMPLE, alt: "Contoh poster Sketsa Papan Tulis Kapur" },
    ],
  },
  {
    label: "Ukiyo-e Cetak Kayu Jepang",
    value: "Ukiyo-e Japanese woodblock print style with flat color areas",
    review: [
      "Area warna flat tanpa gradien, outline tebal khas woodblock print",
      "Palet tradisional Jepang: biru indigo, merah vermilion, hitam sumi",
      "Komposisi asimetris zen, elemen alam Jepang, tipografi kanji dekoratif",
    ],
    gallery: [
      { src: IMG_UKIYO_EXAMPLE, alt: "Contoh poster Ukiyo-e Cetak Kayu Jepang" },
    ],
  },
  {
    label: "Duotone Editorial Kontras Tinggi",
    value: "Duotone high-contrast editorial style with graphic impact",
    review: [
      "Dua warna dominan kontras tinggi (misal: hitam + cyan atau ungu + kuning)",
      "Foto atau ilustrasi diolah ke mode duotone / halftone editorial",
      "Tipografi editorial bold, layout magazine, white space dramatis",
    ],
    gallery: [
      { src: IMG_DUOTONE_EXAMPLE, alt: "Contoh poster Duotone Editorial Kontras Tinggi" },
    ],
  },
];

const TEMA_WARNA = [
  "Diserahkan AI (auto select)",
  "Deep Cosmic Galaxy — ungu dalam, indigo, merah muda nebula",
  "Emerald Oasis — hijau sage, zamrud, aksen emas",
  "Warm Terracotta — oranye terbakar, krem hangat, hijau zaitun",
  "Pastel Wonderland — lavender lembut, mint pucat, candy pink",
  "Corporate Executive — biru navy, abu baja, biru elektrik",
  "Monochrome Minimalis — hitam tinta, slate, putih bersih",
  "Retro Sunset — kuning mustard, tangerine, merah ceri tua",
  "Cyber-punk Neon — magenta, cyan bercahaya, hitam obsidian",
  "Earth Tone Harmony — hijau hutan, coklat pasir, putih awan",
];

const TIPOGRAFI = [
  "Diserahkan AI (auto select)",
  "Modern Sans-serif — Geist, DM Sans, Plus Jakarta",
  "Serif Elegan — Playfair Display, Cormorant, Italiana",
  "Display Geometrik — Raleway, Archivo Black, Bebas Neue",
  "Rounded Humanis — Nunito, Poppins, Quicksand",
  "Monospace Teknis — JetBrains Mono, Fira Code, Space Mono",
  "Tulisan Tangan — Caveat, Patrick Hand, Pacifico",
  "Editorial Tebal — Anton, Oswald, Black Han Sans",
];

const RASIO_ASPEK = [
  { value: "Diserahkan AI (auto select)", label: "Auto", desc: "AI pilihkan", w: 1, h: 1, icon: "auto" },
  { value: "Square 1:1", label: "1 : 1", desc: "Instagram / Profil", w: 1, h: 1 },
  { value: "Portrait 4:5", label: "4 : 5", desc: "Instagram Feed", w: 4, h: 5 },
  { value: "Portrait 9:16", label: "9 : 16", desc: "Reels / TikTok / Story", w: 9, h: 16 },
  { value: "Landscape 16:9", label: "16 : 9", desc: "YouTube / Presentasi", w: 16, h: 9 },
  { value: "Landscape 3:2", label: "3 : 2", desc: "Foto / Cover", w: 3, h: 2 },
  { value: "Wide 2:1", label: "2 : 1", desc: "Banner / Header Web", w: 2, h: 1 },
  { value: "A4 Portrait", label: "A4↑", desc: "Dokumen / CV / Poster", w: 210, h: 297 },
  { value: "A4 Landscape", label: "A4→", desc: "Slide / Presentasi Cetak", w: 297, h: 210 },
];

const LEVEL_DETAIL = [
  "Seimbang (Balanced)",
  "Minimal & Bersih (cepat dipahami)",
  "Detail Tinggi (kaya informasi)",
  "Ultra Detail Maksimal",
];

const BAHASA_TEKS = [
  "Indonesia",
  "English",
  "Bilingual (Indonesia + English)",
  "Arabic",
  "No text (visual only)",
];

// ─── ANIMATED BACKGROUND ─────────────────────────────────────────────────────

function AnimatedBackground() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    particlesRef.current = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.6 + 0.1,
      pulse: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      t += 0.004;

      const orbs = [
        { x: 0.15 + Math.sin(t * 0.7) * 0.06, y: 0.2 + Math.cos(t * 0.5) * 0.08, r: 0.38, c: [139, 92, 246] },
        { x: 0.82 + Math.cos(t * 0.6) * 0.07, y: 0.75 + Math.sin(t * 0.8) * 0.07, r: 0.32, c: [79, 70, 229] },
        { x: 0.5 + Math.sin(t * 0.4) * 0.1, y: 0.45 + Math.cos(t * 0.6) * 0.1, r: 0.28, c: [168, 85, 247] },
        { x: 0.72 + Math.cos(t * 0.9) * 0.05, y: 0.15 + Math.sin(t * 0.5) * 0.06, r: 0.22, c: [99, 102, 241] },
        { x: 0.1 + Math.sin(t * 0.5) * 0.04, y: 0.8 + Math.cos(t * 0.7) * 0.05, r: 0.2, c: [124, 58, 237] },
      ];

      orbs.forEach(({ x, y, r, c }) => {
        const gx = x * w, gy = y * h, gr = r * Math.max(w, h);
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        grad.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},0.18)`);
        grad.addColorStop(0.5, `rgba(${c[0]},${c[1]},${c[2]},0.07)`);
        grad.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(gx, gy, gr, 0, Math.PI * 2);
        ctx.fill();
      });

      const parts = particlesRef.current;
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.pulse += 0.02;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        const alpha = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196,181,253,${alpha})`; ctx.fill();
      });

      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x, dy = parts[i].y - parts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath(); ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(parts[j].x, parts[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${0.12 * (1 - dist / 90)})`; ctx.lineWidth = 0.6; ctx.stroke();
          }
        }
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}

// ─── LOGO ────────────────────────────────────────────────────────────────────

function ASALogo() {
  return (
    <div className="relative flex-shrink-0" style={{ width: 52, height: 52 }}>
      <style>{`
        @keyframes spinRing { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes starPulse { 0%,100%{filter:drop-shadow(0 0 5px #a78bfa)} 50%{filter:drop-shadow(0 0 14px #c4b5fd) drop-shadow(0 0 24px #7c3aed)} }
      `}</style>
      {/* Spinning conic ring */}
      <div style={{
        position:"absolute", inset:-3, borderRadius:"50%",
        background:"conic-gradient(from 0deg,#7c3aed,#818cf8,#c4b5fd,#4f46e5,#7c3aed)",
        animation:"spinRing 5s linear infinite", opacity:0.55,
      }}/>
      {/* Dark inner circle */}
      <div style={{position:"absolute",inset:3,borderRadius:"50%",background:"#070112"}}/>
      {/* 4-point star */}
      <svg viewBox="0 0 52 52" fill="none" style={{position:"absolute",inset:0,width:"100%",height:"100%",animation:"starPulse 3s ease-in-out infinite"}}>
        <defs>
          <linearGradient id="s1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0d7ff"/>
            <stop offset="45%" stopColor="#a78bfa"/>
            <stop offset="100%" stopColor="#6366f1"/>
          </linearGradient>
          <linearGradient id="s2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.95"/>
          </linearGradient>
        </defs>
        {/* Vertical lobe */}
        <path d="M26 9 C26 9 28.2 20.5 32.5 26 C28.2 31.5 26 43 26 43 C26 43 23.8 31.5 19.5 26 C23.8 20.5 26 9 26 9Z" fill="url(#s1)"/>
        {/* Horizontal lobe */}
        <path d="M9 26 C9 26 20.5 23.8 26 19.5 C31.5 23.8 43 26 43 26 C43 26 31.5 28.2 26 32.5 C20.5 28.2 9 26 9 26Z" fill="url(#s2)"/>
        {/* Center bright core */}
        <circle cx="26" cy="26" r="3" fill="white" opacity="0.9"/>
        {/* Tip sparkles */}
        <circle cx="26" cy="11" r="1.3" fill="#ede9fe" opacity="0.75"/>
        <circle cx="26" cy="41" r="1.3" fill="#ede9fe" opacity="0.75"/>
        <circle cx="11" cy="26" r="1.3" fill="#c4b5fd" opacity="0.75"/>
        <circle cx="41" cy="26" r="1.3" fill="#c4b5fd" opacity="0.75"/>
      </svg>
    </div>
  );
}

// ─── UI COMPONENTS ────────────────────────────────────────────────────────────

function Select({ id, label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#a78bfa" }}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id} value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none cursor-pointer transition-all"
          style={{
            padding: "10px 32px 10px 12px", borderRadius: 12, fontSize: 13,
            background: "rgba(15,10,30,0.7)", border: "1px solid rgba(139,92,246,0.25)",
            color: "#e2e8f0", outline: "none",
          }}
          onFocus={(e) => { e.target.style.borderColor = "rgba(167,139,250,0.6)"; e.target.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.15)"; }}
          onBlur={(e) => { e.target.style.borderColor = "rgba(139,92,246,0.25)"; e.target.style.boxShadow = "none"; }}
        >
          {options.map((opt, i) => (
            <option key={i} value={typeof opt === "object" ? opt.value : opt}
              style={{ background: "#0f0a1e", color: "#e2e8f0" }}>
              {i + 1}. {typeof opt === "object" ? opt.label : opt}
            </option>
          ))}
        </select>
        <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Checkbox({ id, label, checked, onChange }) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer select-none">
      <div style={{
        width: 16, height: 16, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s",
        background: checked ? "linear-gradient(135deg,#7c3aed,#6366f1)" : "rgba(15,10,30,0.7)",
        border: checked ? "1px solid #7c3aed" : "1px solid rgba(139,92,246,0.3)",
        boxShadow: checked ? "0 0 10px rgba(124,58,237,0.45)" : "none",
        flexShrink: 0,
      }}>
        {checked && (
          <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <input type="checkbox" id={id} className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span style={{ fontSize: 12, fontWeight: 600, color: checked ? "#c4b5fd" : "#64748b", transition: "color 0.2s" }}>{label}</span>
    </label>
  );
}

function RasioAspekPicker({ value, onChange }) {
  return (
    <div className="flex flex-col" style={{ gap: 8 }}>
      <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#a78bfa" }}>
        Rasio Aspek
      </label>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {RASIO_ASPEK.map((r) => {
          const selected = value === r.value;
          // Normalize dimensions for preview box max ~36x36
          const maxDim = 34;
          const ratio = r.w / r.h;
          let pw, ph;
          if (r.icon === "auto") { pw = 28; ph = 28; }
          else if (ratio >= 1) { pw = maxDim; ph = Math.round(maxDim / ratio); }
          else { ph = maxDim; pw = Math.round(maxDim * ratio); }
          // Clamp
          pw = Math.max(pw, 12); ph = Math.max(ph, 12);

          return (
            <button
              key={r.value}
              onClick={() => onChange(r.value)}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: 7, padding: "10px 6px 8px", borderRadius: 12, cursor: "pointer",
                border: selected ? "1.5px solid #a78bfa" : "1px solid rgba(139,92,246,0.18)",
                background: selected ? "rgba(124,58,237,0.18)" : "rgba(15,10,30,0.55)",
                boxShadow: selected ? "0 0 16px rgba(124,58,237,0.3)" : "none",
                transition: "all 0.18s", minHeight: 80,
              }}
              onMouseEnter={(e) => { if (!selected) { e.currentTarget.style.background = "rgba(124,58,237,0.1)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.4)"; } }}
              onMouseLeave={(e) => { if (!selected) { e.currentTarget.style.background = "rgba(15,10,30,0.55)"; e.currentTarget.style.borderColor = "rgba(139,92,246,0.18)"; } }}
            >
              {/* Preview shape */}
              <div style={{ height: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {r.icon === "auto" ? (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke={selected ? "#a78bfa" : "#475569"} strokeWidth="1.5" strokeDasharray="3 2"/>
                    <path d="M12 8v4l3 3" stroke={selected ? "#c4b5fd" : "#64748b"} strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ) : (
                  <div style={{
                    width: pw, height: ph,
                    borderRadius: 3,
                    background: selected
                      ? "linear-gradient(135deg, rgba(124,58,237,0.5), rgba(99,102,241,0.4))"
                      : "rgba(100,116,139,0.25)",
                    border: selected ? "1.5px solid #a78bfa" : "1px solid rgba(139,92,246,0.3)",
                    boxShadow: selected ? "0 0 8px rgba(124,58,237,0.4)" : "none",
                    transition: "all 0.18s",
                  }}/>
                )}
              </div>
              {/* Label */}
              <span style={{ fontSize: 11, fontWeight: 700, color: selected ? "#c4b5fd" : "#64748b", letterSpacing: "0.03em", lineHeight: 1 }}>
                {r.label}
              </span>
              {/* Desc */}
              <span style={{ fontSize: 9, color: selected ? "#a78bfa" : "#475569", textAlign: "center", lineHeight: 1.3, letterSpacing: "0.01em" }}>
                {r.desc}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SectionCard({ number, title, children }) {
  return (
    <div style={{
      position: "relative", borderRadius: 20, overflow: "hidden",
      background: "rgba(10,6,25,0.75)", border: "1px solid rgba(139,92,246,0.18)",
      backdropFilter: "blur(20px)", boxShadow: "0 4px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(167,139,250,0.08)",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(167,139,250,0.4),transparent)" }} />
      <div style={{ padding: "20px 20px 20px" }}>
        <div className="flex items-center gap-3" style={{ marginBottom: 20 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "white",
            fontSize: 11, fontWeight: 900, fontFamily: "monospace",
            boxShadow: "0 2px 12px rgba(124,58,237,0.5)",
          }}>{number}</div>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#c4b5fd" }}>
            {title}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── PROMPT BUILDER ───────────────────────────────────────────────────────────

function buildPrompt(state) {
  const { jenisDesain, judulUtama, isiKonten, karakterVisual, modMuslim, modFaceless,
    gayaVisual, temaWarna, tipografi, rasioAspek, levelDetail, bahasaTeks, brandWatermark } = state;

  const gaya = GAYA_VISUAL.find((g) => g.value === gayaVisual);
  const gayaLabel = gaya ? gaya.label : gayaVisual;

  let characterDesc = karakterVisual;
  if (modMuslim && !characterDesc.toLowerCase().includes("muslim") && !characterDesc.toLowerCase().includes("islamic"))
    characterDesc += ", wearing Islamic/Muslim attire";
  if (modFaceless)
    characterDesc += ", no visible face (faceless), shown from behind or silhouette only";

  const brandHint = brandWatermark.trim()
    ? `\n\nBRAND / WATERMARK: Add subtle branded watermark "${brandWatermark.trim()}" in corner`
    : "";

  return `Create a high-quality ${jenisDesain} design with the following specifications:

TITLE: "${judulUtama || "[No title provided]"}"

CONTENT BRIEF:
${isiKonten || "[No content brief provided]"}

VISUAL STYLE: ${gayaLabel} — ${gayaVisual}

CHARACTER / SUBJECT: ${characterDesc}

COLOR THEME: ${temaWarna}

TYPOGRAPHY: ${tipografi}

ASPECT RATIO: ${rasioAspek}

DETAIL LEVEL: ${levelDetail}

TEXT LANGUAGE: ${bahasaTeks}

DESIGN REQUIREMENTS:
- Professional, polished, and visually striking layout
- Strong typographic hierarchy with clear headline, subhead, and body text zones
- Balanced composition that guides the eye naturally through the content
- Cohesive color application consistent with the chosen theme
- High visual impact appropriate for digital and/or print use

OUTPUT: Render as a single, complete, production-ready design image.${brandHint}`.trim();
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function ASAToolsDesign() {
  const [state, setState] = useState({
    jenisDesain: JENIS_DESAIN[7],
    judulUtama: "",
    isiKonten: "",
    karakterVisual: KARAKTER_VISUAL[0],
    modMuslim: false,
    modFaceless: false,
    gayaVisual: GAYA_VISUAL[0].value,
    temaWarna: TEMA_WARNA[0],
    tipografi: TIPOGRAFI[0],
    rasioAspek: RASIO_ASPEK[0].value,
    levelDetail: LEVEL_DETAIL[0],
    bahasaTeks: BAHASA_TEKS[0],
    brandWatermark: "",
  });

  const [prompt, setPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [generating, setGenerating] = useState(false);

  // Inject Saira Stencil One font
  const set = useCallback((key) => (val) => setState((s) => ({ ...s, [key]: val })), []);
  const currentGaya = GAYA_VISUAL.find((g) => g.value === state.gayaVisual) || GAYA_VISUAL[0];

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const p = buildPrompt(state);
      setPrompt(p); setCharCount(p.length); setGenerated(true); setGenerating(false);
    }, 600);
  };

  const handleCopy = () => {
    if (!prompt) return;
    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = prompt;
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(prompt)
        .then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })
        .catch(() => fallbackCopy());
    } else {
      fallbackCopy();
    }
  };

  const inputStyle = {
    padding: "10px 12px", borderRadius: 12, fontSize: 13,
    background: "rgba(15,10,30,0.7)", border: "1px solid rgba(139,92,246,0.25)",
    color: "#e2e8f0", outline: "none", width: "100%", boxSizing: "border-box",
    fontFamily: "inherit",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#050210", color: "#e2e8f0", fontFamily: "'DM Sans','Inter',sans-serif", overflowX: "hidden", position: "relative" }}>
      <style>{FONT_STYLE}</style>
      <AnimatedBackground />

      <div style={{ position: "relative", zIndex: 10, maxWidth: 720, margin: "0 auto", padding: "32px 16px 48px" }}>

        {/* ── HEADER ── */}
        <header style={{ marginBottom: 36 }}>
          <div className="flex items-start gap-4" style={{ marginBottom: 16 }}>
            <ASALogo />
            <div style={{ paddingTop: 2 }}>
              <h1 style={{
                fontSize: 30, lineHeight: 1.1, margin: 0,
                fontFamily: '"Arial Black", "Arial Bold", "Helvetica Neue", Impact, sans-serif',
                fontWeight: 900,
                backgroundImage: "linear-gradient(120deg, #ffffff 0%, #c4b5fd 40%, #818cf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.01em",
                display: "inline-block",
              }}>
                ASA Tools Design
              </h1>
              <p style={{ margin: "5px 0 0", fontSize: 12, color: "#7c3aed", fontWeight: 500, letterSpacing: "0.04em" }}>
                Bantu kamu bikin prompt desain AI yang keren ✦
              </p>
            </div>
          </div>

          <div style={{ height: 1, background: "linear-gradient(90deg,rgba(124,58,237,0.5),rgba(99,102,241,0.3),transparent)", marginBottom: 14 }} />

          <p style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.7, margin: 0 }}>
            Isi form di bawah, klik <span style={{ color: "#a78bfa", fontWeight: 600 }}>Generate</span>, dan salin promptnya langsung ke Midjourney, DALL-E, atau platform AI favoritmu.
          </p>
        </header>

        {/* ── SECTIONS ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* 01 */}
          <SectionCard number="01" title="Subjek & Konten">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
              <Select id="jenis-desain" label="Jenis Desain" options={JENIS_DESAIN} value={state.jenisDesain} onChange={set("jenisDesain")} />
              <div className="flex flex-col" style={{ gap: 6 }}>
                <label htmlFor="judul" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#a78bfa" }}>Judul Utama</label>
                <input id="judul" type="text" placeholder="Apa topik desain mu?" value={state.judulUtama}
                  onChange={(e) => setState((s) => ({ ...s, judulUtama: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(167,139,250,0.6)"; e.target.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(139,92,246,0.25)"; e.target.style.boxShadow = "none"; }}
                />
              </div>
              <div className="flex flex-col" style={{ gap: 6, gridColumn: "1 / -1" }}>
                <label htmlFor="isi" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#a78bfa" }}>Isi Konten</label>
                <textarea id="isi" rows={3} placeholder="Poin-poin informasi atau brief konten..." value={state.isiKonten}
                  onChange={(e) => setState((s) => ({ ...s, isiKonten: e.target.value }))}
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(167,139,250,0.6)"; e.target.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(139,92,246,0.25)"; e.target.style.boxShadow = "none"; }}
                />
              </div>
            </div>
          </SectionCard>

          {/* 02 */}
          <SectionCard number="02" title="Estetika & Visual">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
              <div className="flex flex-col" style={{ gap: 10 }}>
                <Select id="karakter" label="Karakter Visual" options={KARAKTER_VISUAL} value={state.karakterVisual} onChange={set("karakterVisual")} />
                <div className="flex" style={{ gap: 20, paddingLeft: 2 }}>
                  <Checkbox id="muslim" label="Mode Muslim" checked={state.modMuslim} onChange={set("modMuslim")} />
                  <Checkbox id="faceless" label="Mode Faceless" checked={state.modFaceless} onChange={set("modFaceless")} />
                </div>
              </div>

              <div className="flex flex-col" style={{ gap: 10 }}>
                <Select id="gaya" label="Gaya Visual" options={GAYA_VISUAL} value={state.gayaVisual} onChange={set("gayaVisual")} />
                <div style={{ padding: 12, borderRadius: 12, background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.15)" }}>
                  <div className="flex items-center" style={{ gap: 6, marginBottom: 8 }}>
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#a78bfa" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(167,139,250,0.6)" }}>
                      Karakteristik Gaya
                    </span>
                  </div>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
                    {currentGaya.review.map((r, i) => (
                      <li key={i} className="flex items-start" style={{ gap: 8, fontSize: 11, color: "#94a3b8", lineHeight: 1.55 }}>
                        <span style={{ color: "#7c3aed", marginTop: 1, flexShrink: 0 }}>›</span>{r}
                      </li>
                    ))}
                  </ul>

                  {/* ── GALERI MINI ── */}
                  {currentGaya.gallery && currentGaya.gallery.length > 0 && (
                    <div style={{ marginTop: 12, borderTop: "1px solid rgba(124,58,237,0.15)", paddingTop: 10 }}>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(167,139,250,0.5)", marginBottom: 8 }}>
                        ✦ Contoh Hasil
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: currentGaya.gallery.length === 1 ? "1fr" : "repeat(3, 1fr)", gap: 6 }}>
                        {currentGaya.gallery.map((img, i) => (
                          <div key={i} style={{
                            borderRadius: 10, overflow: "hidden",
                            aspectRatio: "1/1",
                            border: "1px solid rgba(124,58,237,0.3)",
                            background: "#0a0618",
                            position: "relative",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            boxShadow: "0 4px 20px rgba(124,58,237,0.15)",
                          }}>
                            {img.src ? (
                              <img
                                src={img.src}
                                alt={img.alt}
                                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                              />
                            ) : (
                              <div style={{ textAlign: "center", padding: 4 }}>
                                <div style={{ width: 28, height: 28, borderRadius: 6, background: img.accent || "#a78bfa", opacity: 0.4, margin: "0 auto 4px" }} />
                                <span style={{ fontSize: 8, color: img.accent || "#a78bfa", opacity: 0.7, fontWeight: 600 }}>{img.label}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Select id="warna" label="Tema Warna" options={TEMA_WARNA} value={state.temaWarna} onChange={set("temaWarna")} />
              <Select id="tipografi" label="Tipografi" options={TIPOGRAFI} value={state.tipografi} onChange={set("tipografi")} />
            </div>
          </SectionCard>

          {/* 03 */}
          <SectionCard number="03" title="Format & Output">
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Rasio aspek — full width visual picker */}
              <RasioAspekPicker value={state.rasioAspek} onChange={set("rasioAspek")} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                <Select id="detail" label="Level Detail" options={LEVEL_DETAIL} value={state.levelDetail} onChange={set("levelDetail")} />
                <Select id="bahasa" label="Bahasa Teks" options={BAHASA_TEKS} value={state.bahasaTeks} onChange={set("bahasaTeks")} />
                {/* Brand / Watermark input */}
                <div className="flex flex-col" style={{ gap: 6 }}>
                  <label htmlFor="brand" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#a78bfa" }}>
                    Watermark / Brand <span style={{ color: "#475569", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(opsional)</span>
                  </label>
                  <input id="brand" type="text"
                    placeholder="Contoh: @namakamu atau NamaBrand"
                    value={state.brandWatermark}
                    onChange={(e) => setState((s) => ({ ...s, brandWatermark: e.target.value }))}
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(167,139,250,0.6)"; e.target.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.15)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(139,92,246,0.25)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
              </div>
            </div>
          </SectionCard>

          {/* ── GENERATE BUTTON ── */}
          <button
            onClick={handleGenerate} disabled={generating}
            style={{
              width: "100%", padding: "15px 24px", borderRadius: 16, fontSize: 13,
              fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase",
              cursor: generating ? "not-allowed" : "pointer", border: "1px solid rgba(167,139,250,0.2)",
              background: generating ? "rgba(124,58,237,0.3)" : "linear-gradient(135deg,#7c3aed 0%,#4f46e5 50%,#6366f1 100%)",
              color: "white", transition: "all 0.2s",
              boxShadow: generating ? "none" : "0 0 40px rgba(124,58,237,0.4), 0 4px 16px rgba(0,0,0,0.4)",
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => { if (!generating) e.currentTarget.style.boxShadow = "0 0 60px rgba(124,58,237,0.65), 0 4px 20px rgba(0,0,0,0.5)"; }}
            onMouseLeave={(e) => { if (!generating) e.currentTarget.style.boxShadow = "0 0 40px rgba(124,58,237,0.4), 0 4px 16px rgba(0,0,0,0.4)"; }}
          >
            <span className="flex items-center justify-center" style={{ gap: 8 }}>
              {generating ? (
                <>
                  <svg className="animate-spin" width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity="0.75" />
                  </svg>
                  Generating...
                </>
              ) : (
                <>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Prompt
                </>
              )}
            </span>
          </button>

          {/* ── PROMPT OUTPUT ── */}
          {generated && prompt && (
            <div style={{
              borderRadius: 20, overflow: "hidden",
              background: "rgba(8,4,20,0.88)", border: "1px solid rgba(124,58,237,0.25)",
              backdropFilter: "blur(20px)", boxShadow: "0 0 40px rgba(124,58,237,0.15)",
            }}>
              <div className="flex items-center justify-between" style={{ padding: "12px 16px", borderBottom: "1px solid rgba(124,58,237,0.12)" }}>
                <div className="flex items-center" style={{ gap: 8 }}>
                  <div className="animate-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "#7c3aed", boxShadow: "0 0 8px #7c3aed" }} />
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#a78bfa" }}>
                    Prompt Siap ✦
                  </span>
                </div>
                <div className="flex items-center" style={{ gap: 12 }}>
                  <span style={{ fontSize: 10, fontFamily: "monospace", color: "#475569" }}>{charCount} chars</span>
                  <button onClick={handleCopy}
                    className="flex items-center" style={{
                      gap: 6, padding: "6px 12px", borderRadius: 8, fontSize: 11, fontWeight: 700,
                      letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s",
                      fontFamily: "inherit",
                      ...(copied
                        ? { background: "rgba(34,197,94,0.15)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)" }
                        : { background: "rgba(124,58,237,0.15)", color: "#c4b5fd", border: "1px solid rgba(124,58,237,0.3)" }
                      ),
                    }}
                    onMouseEnter={(e) => { if (!copied) e.currentTarget.style.background = "rgba(124,58,237,0.28)"; }}
                    onMouseLeave={(e) => { if (!copied) e.currentTarget.style.background = "rgba(124,58,237,0.15)"; }}
                  >
                    {copied ? (
                      <>
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><polyline points="20 6 9 17 4 12" /></svg>
                        Copied!
                      </>
                    ) : (
                      <>
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                        </svg>
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div style={{ padding: 16 }}>
                <pre style={{ fontSize: 12, color: "#94a3b8", whiteSpace: "pre-wrap", lineHeight: 1.7, fontFamily: "monospace", margin: 0 }}>
                  {prompt}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* ── FOOTER ── */}
        <footer style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid rgba(124,58,237,0.1)", textAlign: "center" }}>
          <p style={{ fontSize: 11, color: "#1e293b", letterSpacing: "0.05em" }}>
            ASA Tools Design © 2025 —{" "}
            <span style={{ color: "rgba(124,58,237,0.5)" }}>Design Engineer by Shiddieq</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
