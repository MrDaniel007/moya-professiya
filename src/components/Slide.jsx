import { createContext, Fragment, useContext, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Bg } from "./Backgrounds";
import { Scene, SCENES } from "./Scenes";
import { itemFor, wrap } from "../transitions";
import { GITHUB_URL } from "../config";

const V = createContext(null); // варианты появления элементов текущего слайда
const CS = { glass: "k-orb", neon: "k-glow", solid: "k-blob", outline: "k-line" }; // стили карточек — без рамок

// Печать кода по буквам (для «живых» примеров)
function useType(text, ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const t = setInterval(() => setN((v) => (v < text.length ? v + 1 : v)), ms);
    return () => clearInterval(t);
  }, [text, ms]);
  return [text.slice(0, n), n >= text.length];
}
const Cursor = () => <span className="animate-pulse">▌</span>;

/* ---------- Мини-видео 1: было → стало ---------- */
const CODE = `.card {\n  background: #0f2a4a;\n  border-radius: 20px;\n  color: #7df;\n  box-shadow: 0 0 30px #0cf;\n}`;
function Demo() {
  const item = useContext(V), [code, done] = useType(CODE, 55);
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-8">
      <motion.pre variants={item} className="mono term acc min-h-[12rem] w-full max-w-80 text-sm">{code}<Cursor /></motion.pre>
      <motion.div variants={item} className="w-full max-w-72 p-6 text-left transition-all duration-1000"
        style={done ? { background: "#0f2a4a", borderRadius: 20, color: "#7df", boxShadow: "0 0 30px #0cf" } : { background: "#fff", color: "#000", borderRadius: 0 }}>
        <h3 className="text-lg">Мой сайт</h3>
        <p className="mt-2 text-sm">Просто текст про мою профессию.</p>
        <button className="mt-4 px-4 py-2 transition-all duration-1000" style={done ? { background: "#0cf", color: "#012", borderRadius: 999 } : { background: "#ddd" }}>Нажми</button>
      </motion.div>
    </div>
  );
}

/* ---------- Мини-видео 2: React / Python / Flutter ---------- */
const LANGS = [
  { n: "React", c: `function Hello() {\n  return <h1>Привет, мир!</h1>;\n}`, o: <h1 className="text-2xl font-bold">Привет, мир!</h1> },
  { n: "Python", c: `def hello():\n    return "Привет, сервер!"\n\nprint(hello())`, o: <code className="mono">&gt; Привет, сервер!</code> },
  { n: "Flutter", c: `Center(\n  child: Text("Привет, телефон!"),\n)`, o: <span className="text-xl">📱 Привет, телефон!</span> },
];
function Langs() {
  const item = useContext(V), [k, setK] = useState(0), l = LANGS[k];
  const [code, done] = useType(l.c, 45);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setK((v) => (v + 1) % LANGS.length), 2500);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <div className="mt-8 flex flex-wrap items-stretch justify-center gap-6">
      <motion.div variants={item} className="w-full max-w-[22rem]">
        <div className="mb-3 flex justify-center gap-2">
          {LANGS.map((x, j) => (
            <button key={j} onClick={() => setK(j)} className={`rounded-full px-4 py-1 text-sm ${j === k ? "text-slate-900" : "bg-white/10"}`}
              style={j === k ? { background: "hsl(var(--h) 90% 72%)" } : undefined}>{x.n}</button>
          ))}
        </div>
        <pre className="mono term acc min-h-[10rem] text-sm">{code}<Cursor /></pre>
      </motion.div>
      <motion.div variants={item} className="term grid w-full max-w-72 place-items-center text-center">{done ? l.o : <span className="opacity-40">…</span>}</motion.div>
    </div>
  );
}

/* ---------- Карточка и слайд ---------- */
const Card = ({ it: [ic, t, d], cs, style }) => (
  <motion.div variants={useContext(V)} style={style} className={`k ${cs} w-[41vw] max-w-64 md:w-64`}>
    <div className="mx-auto flex h-20 w-24 items-center justify-center text-4xl md:h-24 md:w-28 md:text-5xl">
  {typeof ic === "string" && SCENES[ic] ? <Scene k={ic} /> : ic}
</div>
    <h3 className="mt-3 text-sm font-medium md:text-lg">{t}</h3>
    {d && <p className="mt-1 text-xs opacity-80 md:mt-2 md:text-base">{d}</p>}
  </motion.div>
);

export default function Slide({ s, k, go }) {
  const item = useMemo(() => itemFor(k), [k]);
  const L = s.L || "cards", cs = CS[s.cs || "glass"], it = s.items || [];
  const hero = L === "hero", left = L === "list";
  const compact = ["programRows", "rolePanels", "webLayers", "medicalBoard", "signalPanels", "aiPipeline", "careerRoute", "professionValue", "teamCycle"].includes(L);

  
  return (
    <V.Provider value={item}>
      {s.video && <video src={s.video} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-40" />}
      <Bg kind={s.bg} h={s.h} />
      <section className="absolute inset-0 flex overflow-y-auto px-6 md:px-24">
        <motion.div variants={wrap} initial="hide" animate="show"
          className={`m-auto w-full max-w-6xl ${compact ? "py-2 md:py-3" : "py-8"} [text-shadow:0_2px_16px_#000a] ${left ? "max-w-4xl text-left" : "text-center"}`}>
          <motion.h1 variants={item} className={`grad font-bold leading-tight ${hero ? "text-4xl md:text-7xl" : compact ? "text-2xl md:text-4xl" : "text-2xl md:text-5xl"}`}>{s.t}</motion.h1>
          {s.sub && <motion.p variants={item} className="mx-auto mt-6 max-w-3xl text-lg text-sky-100/80 md:text-2xl">{s.sub}</motion.p>}
          {s.x && <motion.p variants={item} className={`${compact ? "mt-2 max-w-4xl text-[11px] leading-snug md:mt-3 md:text-sm" : "mt-6 max-w-3xl text-[15px] leading-relaxed md:text-xl"} text-sky-100/90 ${left ? "" : "mx-auto"}`}>{s.x}</motion.p>}

{L === "diagSteps" && (
  <div className="mt-8 flex flex-col items-stretch justify-center gap-4 md:flex-row md:items-start md:gap-3">
    {(s.items || []).map(([sc, title, desc], j) => (
      <Fragment key={j}>
        {j > 0 && (
          <div className="flex items-center justify-center gap-1.5 pt-2 md:pt-16 text-sky-300/75" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          </div>
        )}
        <motion.div variants={item} className="flex w-full max-w-[18rem] flex-col items-center">
          {/* Бордер одинакового размера — внутри ТОЛЬКО анимация */}
          <div className="flex h-40 w-full items-center justify-center rounded-2xl border border-sky-300/45 bg-slate-950/55 p-3 backdrop-blur-sm">
            <div className="h-full w-full [&>svg]:mx-auto [&>svg]:h-full [&>svg]:w-auto">
              <Scene k={sc} />
            </div>
          </div>
          {/* Текст снизу ЗА бордером */}
          <h3 className="mt-3 text-base font-semibold text-sky-200">{title}</h3>
          <p className="mt-1 text-center text-sm leading-snug text-sky-100/85">{desc}</p>
        </motion.div>
      </Fragment>
    ))}
  </div>
)}



{L === "coolLab" && (
  <motion.div
    variants={item}
    className="mx-auto mt-4 flex max-h-[56vh] w-full max-w-3xl items-center justify-center overflow-hidden rounded-2xl bg-slate-950/45 p-3 backdrop-blur-sm"
  >
    <div className="h-full w-full [&>svg]:max-h-[50vh] [&>svg]:w-auto [&>svg]:mx-auto">
      <Scene k={s.scene || "pcGlassCool"} />
    </div>
  </motion.div>
)}


{L === "pcSplit" && (
            <div className="mt-8 grid grid-cols-1 items-center gap-6 md:grid-cols-[0.95fr_1.25fr]">
              <motion.div variants={item} className="rounded-2xl bg-slate-950/45 p-5 text-left backdrop-blur-sm">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-300">Системник в работе</span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-sky-200">
                    <i className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                    PWR
                  </span>
                </div>
                <div className="mx-auto max-w-[17rem]">
                  <Scene k={s.pcScene || "pcRig"} />
                </div>
              </motion.div>

              <div className="space-y-3.5 text-left">
                {(s.parts || []).map(([sc, title, desc], j) => (
                  <motion.div
                    key={j}
                    variants={item}
                    className="flex items-center gap-4 rounded-2xl bg-slate-950/55 px-5 py-3.5 backdrop-blur-sm"
                   
                  >
                    <div className="h-16 w-24 shrink-0"> 
                      
                      <Scene k={sc} />
                    </div>
                    <div >
                      <h3 className="text-lg font-semibold text-sky-200">{title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-sky-100/85 md:text-base">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}


          {L === "split" && s.left && s.right && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
              {[s.left, "VS", s.right].map((side, j) =>
                side === "VS" ? (
                  <div key="vs" className="flex items-center justify-center">
                    <span className="rounded-full border border-sky-300/40 bg-slate-950/70 px-3.5 py-1.5 text-xs font-bold tracking-widest text-sky-200">
                      VS
                    </span>
                  </div>
                ) : (
                  <motion.div
                    key={j}
                    variants={item}
                    className="c c-glass flex flex-col justify-between rounded-2xl p-5 text-left"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-200">
                        {side.badge}
                      </span>
                      <div className="mx-auto my-4 h-36 w-48">
                        <Scene k={side.scene} />
                      </div>
                      <h3 className="text-lg font-semibold text-white md:text-xl">{side.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-sky-100/85 md:text-base">{side.desc}</p>
                    </div>
                  </motion.div>
                )
              )}
            </div>
          )}


          

          {L === "programRows" && (
            <div className="mx-auto mt-4 max-w-4xl space-y-2 text-left md:mt-5">
              {it.map(([num, title, desc], j) => (
                <motion.div key={num} variants={item} className="relative flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-sky-950/90 via-slate-950/75 to-indigo-950/80 px-3 py-2.5 shadow-[0_12px_30px_#02061788] md:gap-6 md:px-6 md:py-3">
                  <span className="font-mono text-3xl font-bold text-sky-300/90 md:text-4xl">{num}</span>
                  <div className="min-w-0 flex-1"><h3 className="text-base font-semibold text-white md:text-xl">{title}</h3><p className="mt-1 text-sm leading-relaxed text-sky-100/80 md:text-base">{desc}</p></div>
                  <div className="hidden h-10 w-1 rounded-full bg-gradient-to-b from-sky-300 to-violet-500 md:block" />
                </motion.div>
              ))}
            </div>
          )}

          {L === "rolePanels" && (
            <div className="mx-auto mt-3 grid max-w-5xl grid-cols-1 gap-3 text-left sm:grid-cols-2 md:mt-4">
              {it.map(([num, title, desc], j) => (
                <motion.div key={num} variants={item} whileHover={{ y: -4, rotateX: 2 }} className={`relative flex min-h-[108px] items-center gap-4 overflow-hidden rounded-2xl p-3.5 shadow-[0_16px_35px_#02061788] md:min-h-[118px] md:p-4 ${j % 2 ? "bg-gradient-to-br from-violet-950/90 via-slate-950/80 to-indigo-950/70" : "bg-gradient-to-br from-cyan-950/90 via-slate-950/80 to-blue-950/70"}`}>
                  <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-slate-900/80 shadow-[inset_0_0_22px_#67e8f955]">
                    <span className="text-3xl">{["🖥️", "⚙️", "📱", "🛡️"][j]}</span>
                    <motion.i className="absolute inset-1 rounded-xl border border-cyan-300/50" animate={{ scale: [1, 1.08, 1], opacity: [.25, .8, .25] }} transition={{ duration: 2.6, repeat: Infinity, delay: j * .35 }}/>
                    <motion.span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_14px_#67e8f9]" animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: j * .2 }}/>
                  </div>
                  <div className="min-w-0 flex-1"><div className="mb-1 font-mono text-[9px] tracking-[.2em] text-cyan-200/60">ROLE / {num}</div><h3 className="text-base font-bold text-sky-100 md:text-lg">{title}</h3><p className="mt-1 text-xs leading-relaxed text-slate-200/85 md:text-sm">{desc}</p></div>
                  <motion.div className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-cyan-300 via-violet-400 to-transparent" animate={{ width: ["8%", "100%", "8%"] }} transition={{ duration: 4.2, repeat: Infinity, delay: j * .45 }}/>
                </motion.div>
              ))}
            </div>
          )}

          {L === "webLayers" && (
            <div className="mx-auto mt-3 grid max-w-5xl items-center gap-4 text-left md:mt-4 md:grid-cols-[.9fr_1.1fr]">
              <motion.div variants={item} className="relative overflow-hidden rounded-2xl bg-slate-950/80 p-3 shadow-[0_22px_55px_#020617bb]" style={{ perspective: 900 }}>
                <div className="flex items-center gap-1.5 rounded-t-lg bg-slate-800/90 px-3 py-2"><i className="h-2 w-2 rounded-full bg-rose-400"/><i className="h-2 w-2 rounded-full bg-amber-300"/><i className="h-2 w-2 rounded-full bg-emerald-400"/><span className="ml-2 text-[9px] text-slate-300">my-site.example</span></div>
                <motion.div className="relative min-h-[190px] rounded-b-lg bg-gradient-to-br from-slate-100 to-sky-100 p-4 text-slate-900" animate={{ rotateY: [0, 2, 0], y: [0, -2, 0] }} transition={{ duration: 5, repeat: Infinity }}>
                  <div className="flex items-center justify-between"><b className="text-sm">МОЙ САЙТ</b><span className="text-[9px]">Главная　О нас　Контакты</span></div>
                  <motion.div className="mt-5 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-500 p-4 text-white shadow-lg" animate={{ scale: [1, 1.025, 1] }} transition={{ duration: 3, repeat: Infinity }}><div className="text-lg font-bold">Привет, мир!</div><p className="mt-1 text-xs">Удобный интерфейс начинается со структуры.</p><motion.div className="mt-3 w-fit rounded-full bg-white px-3 py-1 text-[10px] font-bold text-blue-800" animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>Подробнее →</motion.div></motion.div>
                  <div className="mt-3 grid grid-cols-3 gap-2"><div className="h-5 rounded bg-slate-300"/><div className="h-5 rounded bg-slate-300"/><div className="h-5 rounded bg-slate-300"/></div>
                  <motion.div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent" animate={{ x: ["-120%", "360%"] }} transition={{ duration: 3.8, repeat: Infinity, ease: "linear" }}/>
                </motion.div>
                <p className="mt-2 text-center font-mono text-[9px] tracking-[.18em] text-cyan-200/65">BROWSER PREVIEW / LIVE</p>
              </motion.div>
              <div className="space-y-2.5">
                {it.map(([name, title, desc], j) => (
                  <motion.div key={name} variants={item} className="relative overflow-hidden rounded-xl bg-slate-950/70 px-4 py-3 shadow-lg" style={{ marginLeft: `${j * 2}%` }}>
                    <div className="flex items-center gap-3"><span className="w-24 shrink-0 font-mono text-lg font-black text-sky-300 md:w-32 md:text-xl">{name}</span><div className="min-w-0 flex-1"><h3 className="font-semibold text-white md:text-lg">{title}</h3><p className="text-xs leading-relaxed text-sky-100/80 md:text-sm">{desc}</p></div><motion.span className="h-3 w-3 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_14px_#67e8f9]" animate={{ scale: [.7, 1.25, .7], opacity: [.45, 1, .45] }} transition={{ duration: 1.8, repeat: Infinity, delay: j * .5 }}/></div>
                    <motion.div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-300 to-violet-400" animate={{ width: ["10%", "100%", "10%"] }} transition={{ duration: 3.5, repeat: Infinity, delay: j * .4 }}/>
                  </motion.div>
                ))}
                <p className="px-2 text-[11px] leading-relaxed text-sky-100/65">Нажатие на кнопку → JavaScript обрабатывает действие → интерфейс обновляется.</p>
              </div>
            </div>
          )}

          {L === "medicalBoard" && (
            <div className="mx-auto mt-4 grid max-w-5xl grid-cols-1 items-center gap-3 text-left md:mt-5 md:grid-cols-[.82fr_1.18fr]">
              <motion.div variants={item} className="mx-auto w-full max-w-[290px] rounded-[2rem] bg-gradient-to-br from-cyan-300/20 to-slate-950/80 p-3 shadow-[0_18px_50px_#020617aa]"><div className="h-48 md:h-56 [&>svg]:h-full [&>svg]:w-full"><Scene k="xrayScan"/></div><p className="text-center font-mono text-[10px] tracking-[.25em] text-cyan-200/70">IMAGING / SCAN COMPLETE</p></motion.div>
              <div className="grid grid-cols-1 gap-2.5">
              {it.map(([num, title, desc], j) => (
                <motion.div key={num} variants={item} className="relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-950/85 to-slate-950/65 px-4 py-3">
                  <div className="flex items-center gap-3"><span className="font-mono text-xl font-bold text-emerald-300">{num}</span><div className="min-w-0"><h3 className="text-base font-bold text-white md:text-lg">{title}</h3><p className="text-xs leading-relaxed text-emerald-50/75 md:text-sm">{desc}</p></div><span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_14px_#6ee7b7] animate-pulse"/></div>
                  <div className="mt-2 h-[2px] bg-gradient-to-r from-emerald-300/80 to-transparent"/>
                </motion.div>
              ))}
              </div>
            </div>
          )}

          {L === "signalPanels" && (
            <div className="mx-auto mt-4 grid max-w-5xl grid-cols-1 items-center gap-4 text-left md:mt-5 md:grid-cols-[1.05fr_.95fr]">
              <motion.div variants={item} className="rounded-[2rem] bg-gradient-to-br from-slate-700/40 via-slate-950/75 to-cyan-950/50 p-3 shadow-[0_20px_55px_#020617bb]"><div className="h-48 md:h-56 [&>svg]:h-full [&>svg]:w-full"><Scene k="sensorVehicle"/></div><div className="flex justify-between px-2 font-mono text-[9px] tracking-[.2em] text-cyan-200/65"><span>FIELD SENSOR ARRAY</span><span className="animate-pulse">● ACTIVE</span></div></motion.div>
              <div className="space-y-2.5">{it.map(([num, title, desc], j) => <motion.div key={num} variants={item} className="relative overflow-hidden rounded-xl bg-slate-950/65 px-4 py-3 shadow-lg"><div className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-300/10 font-mono text-sm text-cyan-200">{num}</span><div className="min-w-0"><h3 className="font-bold text-white">{title}</h3><p className="text-xs leading-relaxed text-cyan-50/75 md:text-sm">{desc}</p></div><i className="ml-auto h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9] animate-pulse"/></div><div className="mt-2 h-px bg-gradient-to-r from-cyan-300/60 to-transparent"/></motion.div>)}</div>
            </div>
          )}

          {L === "aiPipeline" && (
            <div className="mx-auto mt-3 grid max-w-5xl items-center gap-4 text-left md:mt-4 md:grid-cols-[.85fr_1.15fr]">
              <motion.div variants={item} className="relative mx-auto grid w-full max-w-[280px] place-items-center rounded-[2rem] bg-gradient-to-br from-violet-500/15 via-slate-950/90 to-cyan-500/10 p-4 shadow-[0_20px_55px_#020617bb]">
                <svg viewBox="0 0 220 190" className="w-full" role="img" aria-label="Анимированная схема искусственной нейросети">
                  <defs><radialGradient id="brainGlow"><stop stopColor="#c4b5fd" stopOpacity=".9"/><stop offset="1" stopColor="#7c3aed" stopOpacity="0"/></radialGradient><linearGradient id="brainStroke"><stop stopColor="#a78bfa"/><stop offset="1" stopColor="#67e8f9"/></linearGradient></defs>
                  <ellipse cx="110" cy="94" rx="76" ry="72" fill="url(#brainGlow)" opacity=".28"><animate attributeName="opacity" values=".15;.5;.15" dur="3s" repeatCount="indefinite"/></ellipse>
                  <path d="M108 42 C78 20 48 45 57 70 C28 82 42 119 67 121 C68 151 98 158 110 137 M112 42 C142 20 172 45 163 70 C192 82 178 119 153 121 C152 151 122 158 110 137" fill="none" stroke="url(#brainStroke)" strokeWidth="5" strokeLinecap="round"/>
                  <path d="M110 42 V139 M75 64 L105 82 L79 105 L108 125 M145 64 L115 82 L141 105 L112 125" fill="none" stroke="#c4b5fd" strokeWidth="2" strokeOpacity=".8"/>
                  {[[75,64],[105,82],[79,105],[108,125],[145,64],[115,82],[141,105],[112,125],[110,42],[110,139]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="4" fill="#a5f3fc"><animate attributeName="r" values="2.5;5;2.5" dur={`${1.4+i*.12}s`} repeatCount="indefinite"/><animate attributeName="opacity" values=".45;1;.45" dur={`${1.6+i*.1}s`} repeatCount="indefinite"/></circle>)}
                  <path d="M15 94 H47 M173 94 H205 M110 8 V28 M110 158 V180" stroke="#67e8f9" strokeDasharray="4 5" strokeWidth="2"><animate attributeName="stroke-dashoffset" values="0;18" dur="1.2s" repeatCount="indefinite"/></path>
                  <circle cx="110" cy="94" r="68" fill="none" stroke="#8b5cf6" strokeOpacity=".35" strokeDasharray="3 7"><animateTransform attributeName="transform" type="rotate" from="0 110 94" to="360 110 94" dur="18s" repeatCount="indefinite"/></circle>
                </svg>
                <motion.div className="absolute bottom-3 rounded-full bg-violet-300/10 px-4 py-1 font-mono text-[10px] tracking-[.2em] text-violet-100" animate={{ opacity: [.5, 1, .5] }} transition={{ duration: 2, repeat: Infinity }}>NEURAL CORE / ACTIVE</motion.div>
              </motion.div>
              <div className="space-y-2.5">
                {it.map(([num, title, desc], j) => (
                  <motion.div key={num} variants={item} className="relative overflow-hidden rounded-xl bg-gradient-to-r from-violet-950/80 via-slate-950/80 to-cyan-950/60 px-4 py-3 shadow-lg">
                    <div className="flex items-center gap-3"><span className="font-mono text-2xl font-bold text-violet-300">{num}</span><div className="min-w-0"><h3 className="font-bold text-white">{title}</h3><p className="text-xs leading-relaxed text-violet-100/75 md:text-sm">{desc}</p></div></div>
                    <motion.div className="mt-2 h-[2px] bg-gradient-to-r from-violet-300 via-cyan-300 to-transparent" animate={{ scaleX: [.15, 1, .15] }} style={{ transformOrigin: "left" }} transition={{ duration: 3, repeat: Infinity, delay: j * .55 }}/>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {L === "applicationGrid" && (
            <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {it.map(([key, title, desc], j) => (
                <motion.div key={key} variants={item} className="rounded-2xl border border-white/15 bg-slate-950/45 p-3 backdrop-blur-md md:p-4">
                  <div className="mx-auto h-20 w-24 md:h-24 md:w-28"><Scene k={key}/></div><h3 className="mt-2 text-sm font-bold text-white md:text-lg">{title}</h3><p className="mt-1 text-xs leading-relaxed text-sky-100/75 md:text-sm">{desc}</p>
                </motion.div>
              ))}
            </div>
          )}

          {L === "careerRoute" && (
            <div className="mx-auto mt-3 max-w-5xl md:mt-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                {it.map(([num, title, desc], j) => (
                  <motion.div key={num} variants={item} whileHover={{ y: -5 }} className="relative min-w-0 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950/95 to-blue-950/70 p-3.5 text-left shadow-[0_12px_28px_#02061788] md:p-4">
                    <div className="mb-2 flex items-center justify-between"><span className="font-mono text-xs text-sky-200/70">PATH / {num}</span><motion.span className="text-3xl" animate={{ y: [0, -4, 0], rotate: [0, 3, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: j * .35 }}>{["🔧", "🖥️", "🌐", "💻"][j]}</motion.span></div>
                    <h3 className="break-words text-sm font-bold leading-snug text-white md:text-base">{title}</h3><p className="mt-2 text-xs leading-relaxed text-sky-100/75 md:text-sm">{desc}</p>
                    <motion.div className="mt-3 h-1 rounded-full bg-gradient-to-r from-sky-300 to-violet-400" animate={{ scaleX: [.25, 1, .25] }} style={{ transformOrigin: "left" }} transition={{ duration: 3.2, repeat: Infinity, delay: j * .4 }}/>
                  </motion.div>
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] text-sky-100/60">Это возможные направления дальнейшего обучения и работы.</p>
            </div>
          )}

          {L === "professionValue" && (
            <div className="mx-auto mt-3 grid max-w-5xl grid-cols-1 gap-3 md:mt-4 md:grid-cols-[.85fr_1.15fr]">
              <motion.div variants={item} className="relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-amber-950/80 via-slate-950/90 to-indigo-950/80 p-4 text-left shadow-[0_18px_42px_#020617aa] md:min-h-[260px] md:p-5">
                <span className="relative z-10 text-[10px] font-semibold uppercase tracking-[.25em] text-amber-200/70">Технологии настоящего и будущего</span>
                <div className="absolute inset-0 grid place-items-center opacity-80"><svg viewBox="0 0 240 190" className="h-full w-full" aria-hidden="true"><defs><radialGradient id="futureCore"><stop stopColor="#fef3c7" stopOpacity=".9"/><stop offset=".35" stopColor="#f59e0b" stopOpacity=".4"/><stop offset="1" stopColor="#f59e0b" stopOpacity="0"/></radialGradient></defs><circle cx="120" cy="95" r="75" fill="url(#futureCore)"/><g fill="none" stroke="#fcd34d" strokeOpacity=".7"><ellipse cx="120" cy="95" rx="94" ry="32"/><ellipse cx="120" cy="95" rx="94" ry="32" transform="rotate(60 120 95)"/><ellipse cx="120" cy="95" rx="94" ry="32" transform="rotate(120 120 95)"/></g><circle cx="120" cy="95" r="10" fill="#fde68a"/><circle cx="120" cy="95" r="3" fill="#fff"/><circle cx="26" cy="95" r="4" fill="#67e8f9"/><circle cx="167" cy="13" r="4" fill="#c4b5fd"/><circle cx="165" cy="177" r="4" fill="#67e8f9"/></svg></div>
                <p className="relative z-10 mt-auto text-xl font-bold leading-snug text-white md:text-2xl">ИТ помогает важным системам работать надёжно — сегодня и в будущем.</p><span className="relative z-10 font-mono text-xs text-amber-200">SKILLS • PRACTICE • RESPONSIBILITY</span>
              </motion.div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {it.map(([num, title, desc], j) => <motion.div key={num} variants={item} className="rounded-xl bg-slate-950/70 p-3.5 text-left shadow-lg md:p-4"><div className="flex items-center justify-between"><span className="font-mono text-sm text-amber-200">{num} / VALUE</span><motion.span className="text-xl" animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }} transition={{ duration: 2.8, repeat: Infinity, delay: j * .3 }}>{["⚡", "🌍", "🚀", "🧠"][j]}</motion.span></div><h3 className="mt-1.5 text-sm font-bold text-white md:text-base">{title}</h3><p className="mt-1 text-xs leading-snug text-sky-100/75 md:text-sm">{desc}</p></motion.div>)}
              </div>
            </div>
          )}

          {L === "teamCycle" && (
            <div className="mx-auto mt-3 grid max-w-5xl grid-cols-1 gap-2.5 sm:grid-cols-2 md:mt-4 md:grid-cols-4">
              {it.map(([num, title, desc], j) => <motion.div key={num} variants={item} whileHover={{ y: -4 }} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950/90 to-cyan-950/65 px-4 py-3 text-left shadow-lg"><div className="flex items-center justify-between"><span className="font-mono text-2xl font-bold text-sky-300/90">{num}</span><motion.span className="text-2xl" animate={{ y: [0, -3, 0] }} transition={{ duration: 1.9, repeat: Infinity, delay: j * .25 }}>{["🧭", "🧩", "🔍", "🎤"][j]}</motion.span></div><h3 className="mt-1 font-bold text-white md:text-base">{title}</h3><p className="mt-1 text-xs leading-relaxed text-sky-100/75">{desc}</p><motion.div className="mt-3 h-[2px] bg-gradient-to-r from-sky-300 to-violet-400" animate={{ scaleX: [.2, 1, .2] }} style={{ transformOrigin: "left" }} transition={{ duration: 3, repeat: Infinity, delay: j * .35 }}/></motion.div>)}
            </div>
          )}

          {L === "teamShowcase" && (
            <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
              {it.map(([ic, name, role], j) => <motion.div key={name} variants={item} className="relative overflow-hidden rounded-2xl border border-cyan-200/20 bg-slate-950/55 p-4 text-left backdrop-blur-md">
                <div className="mb-4 flex items-center justify-between"><span className="text-3xl">{ic}</span><span className="font-mono text-xs text-cyan-200/60">TEAM 0{j + 1}</span></div><h3 className="text-sm font-bold leading-snug text-white md:text-base">{name}</h3><p className="mt-2 text-xs leading-relaxed text-cyan-100/75 md:text-sm">{role}</p><div className="mt-4 h-1 rounded-full bg-gradient-to-r from-cyan-300/80 to-violet-400/10"/>
              </motion.div>)}
            </div>
          )}

          {L === "cards" && (
            <div className="mt-8 flex flex-wrap items-stretch justify-center gap-3 md:mt-10 md:gap-4">
              {it.map((x, j) => (
                <Fragment key={j}>
                  {j > 0 && s.sep && <motion.span variants={item} className="acc self-center text-3xl font-bold md:text-5xl">{s.sep}</motion.span>}
                  <Card it={x} cs={cs} 
                  style={s.cardStyles?.[j]} />
                </Fragment>
              ))}
            </div>
          )}

          {L === "flow" && (
            <div className="mt-10 flex flex-col items-center md:flex-row md:justify-center">
              {it.map((x, j) => (
                <Fragment key={j}>
                  {j > 0 && <div className="ln"><b /><b /><b /></div>}
                  <Card it={x} cs={cs} />
                </Fragment>
              ))}
            </div>
          )}

          {L === "stairs" && (
            <div className="mt-10 flex flex-wrap items-end justify-center gap-3 md:gap-5">
              {it.map((x, j) => <Card key={j} it={x} cs={cs} style={{ marginBottom: j * 36 }} />)}
            </div>
          )}

          {L === "list" && (
            <div className="mt-6 space-y-4">
              {it.map(([ic, t, d], j) => (
                <motion.div key={j} variants={item} className={`k ${cs} row items-center gap-5`}>
                  <span className="ic">{ic}</span>
                  <div><h3 className="text-base md:text-2xl">{t}</h3><p className="text-sm opacity-80 md:text-base">{d}</p></div>
                </motion.div>
              ))}
            </div>
          )}

          {L === "scenes" && (
            <div className="mt-8 flex flex-wrap items-start justify-center gap-3 md:gap-10">
              {it.map(([key, t, d], j) => (
                <motion.div key={j} variants={item} className="w-[27vw] max-w-56 text-center md:w-56">
                  <Scene k={key} />
                  <h3 className="mt-2 text-xs font-medium md:text-lg">{t}</h3>
                  {d && <p className="mt-1 hidden text-sm opacity-80 md:block">{d}</p>}
                </motion.div>
              ))}
            </div>
          )}

          {L === "demo" && <Demo />}
          {L === "langs" && <Langs />}

          {s.foot && <motion.p variants={item} className="acc mt-8 text-base md:text-xl">{s.foot}</motion.p>}

          {s.qr && (
            <motion.div variants={item} className="mt-6 flex flex-col items-center gap-3">
              <div className="rounded-2xl bg-white p-3"><QRCodeSVG value={GITHUB_URL} size={150} /></div>
              <p className="acc text-sm md:text-base">Мы сами написали этот проект — код на GitHub</p>
            </motion.div>
          )}
          {s.btn && (
            <motion.button variants={item} onClick={() => go(0)}
              className="mt-6 rounded-full px-8 py-3 font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={{ background: `hsl(${s.h} 90% 72%)` }}>В начало</motion.button>
          )}
        </motion.div>
      </section>
    </V.Provider>
  );
}
