import { useEffect, useState } from "react";

const roadmap = [
  {
    year: "2026",
    quarter: "Q1 - Q2",
    category: "Karier",
    icon: "◈",
    title: "Adaptasi  Kerja",
    desc: "Fokus adaptasi di Mandiri Utama Finance. Memahami codebase, alur bisnis, dan improve skill ",
    tags: ["Adaptation", "Clean Code", "Debugging", "Backend"],
    side: "left",
  },
  {
    year: "2026",
    quarter: "Q3 - Q4",
    category: "Pendidikan",
    icon: "◈",
    title: "Upgrade Skill Bahasa Inggris",
    desc: "Fokus meningkatkan kemampuan Bahasa Inggris untuk bekerja. Mengikuti kursus/sertifikasi seperti TOEFL atau IELTS serta aktif latihan conversation.",
    tags: ["English", "TOEFL/IELTS", "Communication"],
    side: "right",
  },
  {
    year: "2027",
    quarter: "Q1 - Q2",
    category: "Karier",
    icon: "◈",
    title: "Mulai Side Project & Remote Job",
    desc: "Mulai aktif mencari side project  atau part-time remote untuk menambah pengalaman dan income.",
    tags: ["Freelance", "Remote Job", "Income"],
    side: "left",
  },
  {
    year: "2027",
    quarter: "Q3 - Q4",
    category: "Finansial",
    icon: "◈",
    title: "Bangun Kestabilan Finansial",
    desc: "Mengatur keuangan dengan disiplin, membangun dana darurat hingga 6 bulan pengeluaran, serta mulai menabung dan investasi secara konsisten.",
    tags: ["Saving", "Emergency Fund", "Investing"],
    side: "right",
  },
  {
    year: "2028",
    quarter: "Q1 - Q2",
    category: "Pendidikan",
    icon: "◈",
    title: "Lanjut Kuliah S2",
    desc: "Melanjutkan pendidikan S2 Atau Aktif cari beasiswa S2.",
    tags: ["S2", "Software Engineering", "System Design"],
    side: "left",
  },
  {
    year: "2028",
    quarter: "Q3 - Q4",
    category: "Karier",
    icon: "◈",
    title: "Menjadi Mid-Level Developer",
    desc: "Mencapai level mid developer dengan kemampuan handle project lebih kompleks, meningkatkan kualitas code, serta aktif membangun personal branding melalui GitHub dan LinkedIn.",
    tags: ["Mid Level", "Code Quality", "Personal Branding"],
    side: "right",
  },
];

export default function Profile() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 80);
  }, []);

  const fade = (delay = "delay-0") =>
    `transition-all duration-700 ${delay} ${
      loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`;

  return (
    <div className="bg-[#080808] text-[#f0ede6] min-h-screen overflow-x-hidden">
      <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=DM+Mono:wght@300;400;500&family=Jost:wght@300;400;500&display=swap');

      * { 
        font-family: 'Jost', sans-serif; 
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      .f-display { font-family: 'Libre Baskerville', serif; }
      .f-mono    { font-family: 'DM Mono', monospace; }

      @keyframes ticker { 
        0% { transform: translateX(0); } 
        100% { transform: translateX(-50%); } 
      }

      .ticker-inner { animation: ticker 18s linear infinite; }

      @keyframes blink { 
        0%,100%{opacity:1} 
        50%{opacity:0} 
      }

      .blink { animation: blink 1.2s infinite; }

      .progress-bar { 
        transition: width 1.5s cubic-bezier(.4,0,.2,1) 1s; 
      }
    `}</style>
      <div className="border-b border-[#181818] overflow-hidden py-2 bg-[#0d0d0d]">
        <div className="ticker-inner flex whitespace-nowrap">
          {Array(6)
            .fill("HOSEA NAINGGOLAN  ◆  2026-2028  ◆  ROADMAP  ◆  ")
            .map((t, i) => (
              <span
                key={i}
                className="f-mono text-[10px] text-[#ffffff] tracking-widest uppercase px-4"
              >
                {t}
              </span>
            ))}
        </div>
      </div>
      <nav
        className={`flex justify-between items-center px-10 py-7 border-b border-[#161616] ${fade(
          "delay-100"
        )}`}
      >
        <div>
          <p className="f-mono text-xs tracking-[0.25em] text-[#ffff] uppercase">
            Hosea Nainggolan
          </p>
          <p className="f-mono text-[9px] text-[#333] mt-0.5">
            23 th · Gunadarma
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="blink w-1.5 h-1.5 rounded-full bg-[#ffffff] inline-block" />
          <span className="f-mono text-[10px] text-[#fcfcfc] tracking-wider">
            2026 — 2028
          </span>
        </div>
      </nav>
      <section className="px-10 pt-20 pb-16 border-b border-[#161616]">
        <p className="text-base text-[#ffff] font-light leading-relaxed">
          / Visi 2 Tahun ke Depan
        </p>
        <h1
          className={`f-display text-[clamp(42px,8vw,96px)] font-bold leading-[0.88] tracking-tight mb-10 ${fade(
            "delay-300"
          )}`}
        >
          <span className="block">Rencana Dua Tahun</span>
        </h1>
        <div className={`max-w-xl ${fade("delay-500")}`}></div>
      </section>

      <section className="px-10 py-16 border-b border-[#161616]">
        <p
          className={`f-mono text-[10px] tracking-[0.3em] text-[#ffff] uppercase mb-16 ${fade(
            "delay-[700]"
          )}`}
        >
          / Timeline Rencana
        </p>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#181818] -translate-x-1/2 max-sm:left-3" />
          <div className="flex flex-col gap-16">
            {roadmap.map((item, i) => (
              <div
                key={i}
                className={`relative grid grid-cols-2 gap-8 max-sm:grid-cols-1 max-sm:pl-10 ${fade(
                  `delay-[${700 + i * 120}ms]`
                )}`}
              >
                <div className="absolute left-1/2 top-6 -translate-x-1/2 w-2.5 h-2.5 rounded-full border border-[#3a3a3a] bg-[#080808] z-10 max-sm:left-3" />

                {item.side === "left" ? (
                  <>
                    <div className="text-right pr-10 max-sm:text-left max-sm:pr-0">
                      <p className="f-mono text-[9px] text-[#e8e8e8] tracking-widest uppercase mb-1">
                        {item.year} · {item.quarter}
                      </p>
                      <span className="inline-block f-mono text-[9px] tracking-widest uppercase px-2 py-0.5 border border-[#222] text-[#ffff] mb-3">
                        {item.category}
                      </span>
                      <h3 className="f-display text-xl font-bold leading-tight mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#fffcfc] font-light leading-relaxed">
                        {item.desc}
                      </p>
                      <div className="flex gap-2 mt-4 flex-wrap justify-end max-sm:justify-start">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="f-mono text-[8px] tracking-widest text-[#ffffff] uppercase border border-[#1a1a1a] px-2 py-1"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div />
                  </>
                ) : (
                  <>
                    <div />
                    <div className="pl-10 max-sm:pl-0">
                      <p className="f-mono text-[9px] text-[#ffff] tracking-widest uppercase mb-1">
                        {item.year} · {item.quarter}
                      </p>
                      <span className="inline-block f-mono text-[9px] tracking-widest uppercase px-2 py-0.5 border border-[#222] text-[#ffff] mb-3">
                        {item.category}
                      </span>
                      <h3 className="f-display text-xl font-bold leading-tight mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#ffffff] font-light leading-relaxed">
                        {item.desc}
                      </p>
                      <div className="flex gap-2 mt-4 flex-wrap">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="f-mono text-[8px] tracking-widest text-[#ffff] uppercase border border-[#1a1a1a] px-2 py-1"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className={`px-10 py-14 border-b border-[#161616] ${fade(
          "delay-[900]"
        )}`}
      >
        <p className="f-mono text-[15px] tracking-[0.3em] text-[#ffff] uppercase mb-10">
          / Target Progress
        </p>
        <div className="grid grid-cols-2 gap-x-16 gap-y-8 max-sm:grid-cols-1">
          {[
            { label: "Karir", pct: 80 },
            { label: "Kestabilan Finansial", pct: 70 },
            { label: "Pendidikan", pct: 80 },
            { label: "Kesehatan ", pct: 90 },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-light text-[#ffff]">
                  {item.label}
                </span>
                <span className="f-mono text-[11px] text-[#ffff]">
                  {item.pct}%
                </span>
              </div>
              <div className="h-px bg-[#181818] w-full relative overflow-hidden">
                <div
                  className="progress-bar absolute top-0 left-0 h-full bg-[#f0ede6]"
                  style={{ width: loaded ? `${item.pct}%` : "0%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
      <section
        className={`px-10 py-20 border-b border-[#161616] text-center ${fade(
          "delay-[1000]"
        )}`}
      >
        <p className="f-mono text-[10px] tracking-[0.4em] text-[#333] uppercase mb-8">
          / Komitmen
        </p>
      </section>
      <footer
        className={`flex justify-between items-center px-10 py-8 ${fade(
          "delay-[1100]"
        )}`}
      >
        <span className="f-mono text-[9px] text-[#2e2e2e] tracking-widest uppercase">
          Hosea Nainggolan
        </span>
        <div className="flex gap-3 items-center">
          <span className="f-mono text-[9px] text-[#ffffff]">23 th</span>
          <span className="w-px h-3 bg-[#252525]" />
          <span className="f-mono text-[9px] text-[#ffffff]">
            Hosea Nainggolan
          </span>
          <span className="w-px h-3 bg-[#252525]" />
          <span className="f-mono text-[9px] text-[#ffffff]">2026–2028</span>
        </div>
      </footer>
    </div>
  );
}
