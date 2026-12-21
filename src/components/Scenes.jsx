/* Живые сценки (SVG + SMIL-анимация) и фоны-сцены: паяльник и сеть-мицелий */
const c = (h, l = 70, a = 1) => `hsl(${h} 95% ${l}% / ${a})`;
const A = (attr, values, dur, extra = {}) => <animate attributeName={attr} values={values} dur={dur} repeatCount="indefinite" {...extra} />;

const pt = (r, k) => [60 + r * Math.cos((k * Math.PI) / 4), 50 + r * Math.sin((k * Math.PI) / 4)];
const R8 = [...Array(8).keys()];

export const SCENES = {
diagCheck: () => (<>
    <defs>
      <linearGradient id="dcCase" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#090f1d" />
      </linearGradient>
      <linearGradient id="dcScreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#082f49" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
    </defs>

    {/* Системный блок ПК */}
    <rect x="8" y="14" width="54" height="72" rx="5" fill="url(#dcCase)" stroke="#38bdf8" strokeWidth="1.6" />
    <rect x="14" y="21" width="42" height="50" rx="2.5" fill="#0d2235" stroke="#1e3a5f" strokeWidth="1.1" />
    {/* Дорожки и компоненты внутри ПК */}
    <path d="M18 30 H48 M18 42 H44 M18 54 H50" stroke="#1e4976" strokeWidth="1" strokeDasharray="3 2" />
    <rect x="24" y="34" width="14" height="14" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    <rect x="43" y="27" width="5" height="22" rx="1" fill="#334155" stroke="#7dd3fc" strokeWidth=".7" />
    <circle cx="19" cy="78" r="2.2" fill="#38bdf8">
      <animate attributeName="opacity" values=".4;1;.4" dur="1.6s" repeatCount="indefinite" />
    </circle>

    {/* Обычное подключение ПК к монитору для проверки запуска и BIOS */}
    <path d="M56 54 C68 54 66 64 80 64" fill="none" stroke="#64748b" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M56 54 C68 54 66 64 80 64" fill="none" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="6 6">
      <animate attributeName="stroke-dashoffset" values="12;0" dur="1s" repeatCount="indefinite" />
    </path>
    <rect x="52" y="51" width="6" height="6" rx="1" fill="#94a3b8" />
    <rect x="78" y="61" width="5" height="6" rx="1" fill="#94a3b8" />

    {/* Монитор с понятными диагностическими статусами */}
    <rect x="78" y="17" width="38" height="43" rx="4" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.6" />
    <rect x="82" y="21" width="30" height="34" rx="2" fill="url(#dcScreen)" stroke="#0284c7" strokeWidth=".9" />
    <text x="85" y="28" fontSize="4.4" fill="#7dd3fc">BIOS CHECK</text>
    <path d="M85 33 H108 M85 38 H104 M85 43 H108" stroke="#1e4976" strokeWidth="1.2" />
    <circle cx="86" cy="49" r="1.7" fill="#22c55e"><animate attributeName="opacity" values=".35;1;.35" dur="1.5s" repeatCount="indefinite" /></circle>
    <text x="90" y="50.5" fontSize="4.2" fill="#86efac">SYSTEM OK</text>
    <path d="M97 60 V70 M89 70 H105" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="109" cy="64" r="1.8" fill="#38bdf8" />
  </>),

  diagFault: () => (<>
    <defs>
      <radialGradient id="dfBurn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#09090b" stopOpacity=".95" />
        <stop offset="55%" stopColor="#451a03" stopOpacity=".75" />
        <stop offset="100%" stopColor="#451a03" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="dfPcb" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0f2d2e" />
        <stop offset="100%" stopColor="#09191f" />
      </linearGradient>
    </defs>

    {/* Детальная печатная плата */}
    <rect x="14" y="16" width="92" height="68" rx="6" fill="url(#dfPcb)" stroke="#2dd4bf" strokeWidth="1.5" />
    {/* Отверстия крепления */}
    {[[21, 23], [99, 23], [21, 77], [99, 77]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="2.8" fill="#020617" stroke="#64748b" strokeWidth="1.2" />
    ))}

    {/* Медные дорожки */}
    <path d="M26 30 H48 L56 38 H84 M26 68 H44 L52 60 H90 M30 48 H94 M60 22 V78" fill="none" stroke="#1e5c52" strokeWidth="1.6" />
    <path d="M26 36 H42 M74 30 H92 M32 58 H48" fill="none" stroke="#14b8a6" strokeWidth="1" opacity=".55" />

    {/* Конденсаторы и чипы вокруг */}
    <rect x="24" y="28" width="12" height="10" rx="1.5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    <rect x="80" y="54" width="14" height="12" rx="1.5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    <circle cx="88" cy="34" r="5" fill="#334155" stroke="#94a3b8" strokeWidth="1" />{/* Обгорелая зона на плате */}
    <circle cx="58" cy="49" r="18" fill="url(#dfBurn)" />
    {/* Почерневший SMD-чип / резистор */}
    <rect x="49" y="42" width="18" height="14" rx="2" fill="#18181b" stroke="#ef4444" strokeWidth="1.6" />
    <rect x="46" y="45" width="3" height="3" fill="#52525b" />
    <rect x="46" y="50" width="3" height="3" fill="#52525b" />
    <rect x="67" y="45" width="3" height="3" fill="#52525b" />
    <rect x="67" y="50" width="3" height="3" fill="#52525b" />

    {/* Тлеющий очаг */}
    <circle cx="58" cy="49" r="3.2" fill="#f97316">
      <animate attributeName="opacity" values=".35;1;.35" dur="1.1s" repeatCount="indefinite" />
    </circle>

    {/* Тонкие струйки дыма */}
    <path d="M55 41 Q50 32 56 24 T53 10" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" opacity=".6" strokeDasharray="6 4">
      <animate attributeName="stroke-dashoffset" values="20;0" dur="2.1s" repeatCount="indefinite" />
    </path>
    <path d="M62 41 Q67 31 61 23 T64 11" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" opacity=".45" strokeDasharray="6 4">
      <animate attributeName="stroke-dashoffset" values="20;0" dur="2.4s" repeatCount="indefinite" />
    </path>
  </>),

  diagFix: () => (<>
    <defs>
      <linearGradient id="dxPcb" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0f2d2e" />
        <stop offset="100%" stopColor="#09191f" />
      </linearGradient>
      <linearGradient id="dxIron" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="50%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </defs>

    {/* Та же детальная плата, уже чистая */}
    <rect x="14" y="16" width="92" height="68" rx="6" fill="url(#dxPcb)" stroke="#38bdf8" strokeWidth="1.5" />
    {[[21, 23], [99, 23], [21, 77], [99, 77]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="2.8" fill="#020617" stroke="#64748b" strokeWidth="1.2" />
    ))}
    <path d="M26 30 H48 L56 38 H84 M26 68 H44 L52 60 H90 M30 48 H94" fill="none" stroke="#0d9488" strokeWidth="1.6" />
    <path d="M30 48 H94" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="6 8">
      <animate attributeName="stroke-dashoffset" values="14;0" dur="1.3s" repeatCount="indefinite" />
    </path>

    {/* Новый исправный элемент */}
    <rect x="49" y="42" width="18" height="14" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
    <rect x="46" y="45" width="3" height="3" fill="#e2e8f0" />
    <rect x="46" y="50" width="3" height="3" fill="#e2e8f0" />
    <rect x="67" y="45" width="3" height="3" fill="#e2e8f0" />
    <rect x="67" y="50" width="3" height="3" fill="#e2e8f0" />

    {/* Паяльник с ручкой, нагревателем и тонким жалом */}
    <g>
      <animateTransform attributeName="transform" type="translate" values="8 -7; 0 0; 8 -7" dur="2.2s" repeatCount="indefinite" />
      <path d="M110 14 L84 31" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
      <path d="M84 31 L71 39.5" stroke="url(#dxIron)" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M71 39.5 L63 45" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="62" cy="46" r="3.2" fill="#7dd3fc">
        <animate attributeName="opacity" values=".15;1;.15" dur="1.1s" repeatCount="indefinite" />
      </circle>
    </g>
  </>),


pcGlassCool: () => (<>
    <defs>
      <linearGradient id="pgGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity=".22" />
        <stop offset="55%" stopColor="#0ea5e9" stopOpacity=".06" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity=".58" />
      </linearGradient>
      <linearGradient id="pgMetal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e2e8f0" />
        <stop offset="50%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="pgHotFin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fdba74" />
        <stop offset="45%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#9a3412" />
      </linearGradient>
      <linearGradient id="pgColdAir" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
        <stop offset="60%" stopColor="#7dd3fc" stopOpacity=".95" />
        <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="pgWarmAir" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#fb923c" stopOpacity=".92" />
        <stop offset="65%" stopColor="#fdba74" stopOpacity=".5" />
        <stop offset="100%" stopColor="#fed7aa" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="pgRobotArm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f1f5f9" />
        <stop offset="55%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </defs>

    {/* Холодный поток слева */}
    {[34, 50, 66].map((y, k) => (
      <path key={`c${y}`} d={`M4 ${y} H24`} stroke="url(#pgColdAir)" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="7 7">
        <animate attributeName="stroke-dashoffset" values="14;0" dur={`${0.9 + k * 0.15}s`} repeatCount="indefinite" />
      </path>
    ))}

    {/* Тёплый поток справа */}
    {[34, 50, 66].map((y, k) => (
      <path key={`w${y}`} d={`M86 ${y} H114`} stroke="url(#pgWarmAir)" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="7 7">
        <animate attributeName="stroke-dashoffset" values="14;0" dur={`${0.9 + k * 0.15}s`} repeatCount="indefinite" />
      </path>
    ))}

    {/* Корпус ПК в профиль + стеклянная дверца */}
    <rect x="24" y="18" width="58" height="68" rx="6" fill="#09111f" stroke="#475569" strokeWidth="1.8" />
    <polygon points="82,18 96,25 96,79 82,86" fill="url(#pgGlass)" stroke="#7dd3fc" strokeWidth="1.2" />
    <line x1="86" y1="26" x2="92" y2="74" stroke="#e0f2fe" strokeWidth="1" opacity=".25" />

    {/* Материнская плата и дорожки */}
    <rect x="29" y="24" width="48" height="56" rx="3" fill="#0d2235" stroke="#1e3a5f" strokeWidth="1.1" />
    <path d="M34 33 H72 M34 74 H72" stroke="#1e4976" strokeWidth="1" strokeDasharray="3 2" />

    {/* Оранжевый радиатор с рёбрами и тепловыми трубками */}
    <g>
      <path d="M43 47 V54 M52 47 V54 M61 47 V54" stroke="#ea580c" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="37" y="42" width="32" height="5" rx="1" fill="#9a3412" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={38.5 + i * 4.3} y="30" width="2.4" height="12" rx="0.6" fill="url(#pgHotFin)">
          <animate attributeName="opacity" values=".6;1;.6" dur="2.1s" begin={`${i * 0.1}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </g>

    {/* Кулер с рамкой и лопастями */}
    <g transform="translate(53 68)">
      <circle r="11.5" fill="#070e1a" stroke="#38bdf8" strokeWidth="1.5" />
      <circle r="9.5" fill="none" stroke="#0284c7" strokeWidth=".7" opacity=".6" />
      <g>
        {[0, 1, 2, 3, 4, 5, 6].map((b) => (
          <path
            key={b}d="M0 0 C2.8 -3.5 4.2 -8.2 0.6 -9.8 C-2.2 -8.2 -1.8 -3.8 0 0 Z"
            fill="#7dd3fc"
            opacity=".9"
            transform={`rotate(${b * (360 / 7)})`}
          />
        ))}
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.65s" repeatCount="indefinite" />
      </g>
      <circle r="3.4" fill="#1e293b" stroke="#bae6fd" strokeWidth="1" />
      <circle r="1.3" fill="#38bdf8" />
    </g>

    {/* Чип и циклическое нанесение термопасты роботом */}
    <rect x="44" y="47" width="18" height="4.2" rx="0.8" fill="#334155" stroke="#64748b" strokeWidth=".6" />
    <path d="M64 47.5 Q60 45.8 55 47.5 T45 47.5" fill="none" stroke="#38bdf8" strokeWidth="2.1" strokeLinecap="round" strokeDasharray="22 22">
      <animate attributeName="stroke-dashoffset" values="22;0;0;-22" keyTimes="0;.35;.72;1" dur="4.8s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.72;1" dur="4.8s" repeatCount="indefinite" />
    </path>
    <circle cx="64" cy="47.5" r="1.5" fill="#7dd3fc">
      <animate attributeName="cy" values="42;47.5;47.5;42" keyTimes="0;.22;.7;1" dur="4.8s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.18;.72;1" dur="4.8s" repeatCount="indefinite" />
    </circle>

    {/* Стационарный робот-манипулятор на опоре: работает над зоной охлаждения */}
    <g>
      {/* Тяжёлая опорная стойка и основание */}
      <rect x="101" y="68" width="8" height="20" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
      <rect x="94" y="86" width="22" height="4" rx="2" fill="#64748b" />
      <circle cx="105" cy="68" r="5" fill="#1e293b" stroke="#7dd3fc" strokeWidth="1.5" />
      {/* Плечо и локоть совершают небольшое рабочее движение, не выходя за корпус */}
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-5 105 68; 4 105 68; -5 105 68" dur="4.8s" repeatCount="indefinite" />
        <path d="M105 68 L94 48 L89 50 L99 72 Z" fill="url(#pgRobotArm)" stroke="#cbd5e1" strokeWidth=".8" />
        <circle cx="92" cy="49" r="4.2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
        <path d="M92 49 L77 43 L75 48 L91 55 Z" fill="url(#pgRobotArm)" stroke="#94a3b8" strokeWidth=".8" />
        <circle cx="77" cy="45.5" r="3.2" fill="#334155" stroke="#7dd3fc" strokeWidth="1" />
        {/* Захват и наконечник над радиатором */}
        <path d="M77 45 L69 48 L66 45 M69 48 L66 51" fill="none" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M75 43 L68 39 L64 46" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <path d="M105 65 Q98 58 93 53" fill="none" stroke="#0ea5e9" strokeWidth="1.1" opacity=".8" />
      <circle cx="105" cy="68" r="1.5" fill="#e0f2fe" />
    </g>
  </>),

  xrayScan: () => (<>
    <defs>
      <linearGradient id="xrBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dbeafe" stopOpacity=".22"/><stop offset="1" stopColor="#38bdf8" stopOpacity=".04"/></linearGradient>
      <radialGradient id="xrGlow"><stop offset="0" stopColor="#67e8f9" stopOpacity=".45"/><stop offset="1" stopColor="#0ea5e9" stopOpacity="0"/></radialGradient>
    </defs>
    <rect x="13" y="8" width="94" height="84" rx="9" fill="#071827" stroke="#38bdf8" strokeOpacity=".5"/>
    <rect x="20" y="15" width="80" height="70" rx="5" fill="url(#xrBody)"/>
    <g opacity=".8" stroke="#7dd3fc" fill="none" strokeWidth="1.2">
      <path d="M43 26 Q60 17 77 26 L81 40 L75 51 L77 70 Q60 79 43 70 L45 51 L39 40Z"/>
      <path d="M48 32 L72 32 M45 42 H75 M46 56 H74 M50 67 H70" strokeDasharray="3 2"/>
      <circle cx="60" cy="46" r="9"/><path d="M60 37 V55 M51 46 H69"/>
    </g>
    <circle cx="60" cy="46" r="25" fill="url(#xrGlow)">
      <animate attributeName="r" values="12;28;12" dur="3.2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".15;.8;.15" dur="3.2s" repeatCount="indefinite"/>
    </circle>
    <path d="M22 22 H98 M22 78 H98" stroke="#38bdf8" strokeOpacity=".25" strokeDasharray="2 3"/>
    <path d="M22 18 H98" stroke="#a5f3fc" strokeWidth="2" opacity=".8">
      <animate attributeName="transform" type="translate" values="0 0;0 64;0 0" dur="3.2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".9;.25;.9" dur="3.2s" repeatCount="indefinite"/>
    </path>
    <text x="25" y="12" fontSize="4.5" fill="#a5f3fc">SCAN / LIVE</text>
    <circle cx="91" cy="12" r="2" fill="#4ade80"><animate attributeName="opacity" values="1;.2;1" dur="1s" repeatCount="indefinite"/></circle>
  </>),

  sensorVehicle: () => (<>
    <defs><linearGradient id="svArmor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#64748b"/><stop offset=".5" stopColor="#334155"/><stop offset="1" stopColor="#111827"/></linearGradient><radialGradient id="svRadar"><stop offset="0" stopColor="#67e8f9" stopOpacity=".45"/><stop offset="1" stopColor="#67e8f9" stopOpacity="0"/></radialGradient></defs>
    <ellipse cx="61" cy="82" rx="48" ry="8" fill="#020617" opacity=".7"/>
    <path d="M17 58 L27 43 L77 40 L99 55 L105 70 L16 70Z" fill="url(#svArmor)" stroke="#94a3b8" strokeWidth="1.4"/>
    <path d="M31 45 L43 32 L74 32 L88 44Z" fill="#475569" stroke="#cbd5e1" strokeWidth="1"/>
    <path d="M45 35 H72 L80 43 H37Z" fill="#0f2a3e" stroke="#67e8f9" strokeOpacity=".65"/>
    {[28,43,58,73,88].map((x,i)=><g key={i}><circle cx={x} cy="70" r="8" fill="#0b1220" stroke="#94a3b8" strokeWidth="1.4"/><circle cx={x} cy="70" r="3" fill="#64748b"/></g>)}
    <rect x="55" y="24" width="13" height="9" rx="2" fill="#64748b" stroke="#cbd5e1"/>
    <path d="M61 24 V13 M55 14 H67" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="61" cy="13" r="3" fill="#67e8f9"><animate attributeName="opacity" values=".3;1;.3" dur="1.3s" repeatCount="indefinite"/></circle>
    <circle cx="61" cy="13" r="5" fill="none" stroke="#67e8f9" opacity=".65"><animate attributeName="r" values="4;24;4" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0;.7" dur="3s" repeatCount="indefinite"/></circle>
    <path d="M61 13 L104 3 A46 46 0 0 1 108 47Z" fill="url(#svRadar)" opacity=".8"><animateTransform attributeName="transform" type="rotate" from="0 61 13" to="360 61 13" dur="5s" repeatCount="indefinite"/></path>
    <path d="M18 54 H8 M102 54 H113" stroke="#67e8f9" strokeWidth="2" strokeDasharray="3 3"><animate attributeName="stroke-dashoffset" values="0;12" dur="1s" repeatCount="indefinite"/></path>
    <rect x="84" y="48" width="11" height="5" rx="1" fill="#0e7490"><animate attributeName="opacity" values=".4;1;.4" dur="1.4s" repeatCount="indefinite"/></rect>
  </>),

  pcRig: () => (<>
    <rect x="12" y="9" width="96" height="84" rx="10" fill="#0b1324" stroke="#38bdf8" strokeWidth="2.2" />
    <rect x="19" y="17" width="55" height="66" rx="6" fill="#070d1a" stroke="#1e3a5f" strokeWidth="1.5" />
    {[36, 64].map((cy, k) => (
      <g key={cy} transform={`translate(46 ${cy})`}>
        <circle r="10.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.3" opacity=".9" />
        <g>
          {[0, 1, 2, 3].map((b) => <ellipse key={b} cy="-4.5" rx="2.2" ry="4.5" fill="#7dd3fc" transform={`rotate(${b * 90})`} />)}
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${0.8 + k * 0.2}s`} repeatCount="indefinite" />
        </g>
        <circle r="2.6" fill="#e0f2fe" />
      </g>
    ))}
    {/* Панель мониторинга справа от вентиляторов */}
    <rect x="80" y="18" width="21" height="65" rx="4" fill="#101c30" stroke="#64748b" strokeWidth="1.1" />
    <text x="90.5" y="27" textAnchor="middle" fontSize="4.5" fill="#bae6fd">STATUS</text>
    <circle cx="90.5" cy="38" r="4" fill="#22c55e"><animate attributeName="opacity" values=".45;1;.45" dur="1.8s" repeatCount="indefinite" /></circle>
    <text x="90.5" y="47" textAnchor="middle" fontSize="4.5" fill="#86efac">POWER</text>
    <circle cx="90.5" cy="57" r="4" fill="#ef4444"><animate attributeName="opacity" values="1;.45;1" dur="1.4s" repeatCount="indefinite" /></circle>
    <text x="90.5" y="66" textAnchor="middle" fontSize="4.5" fill="#fca5a5">TEMP</text>
    <rect x="84" y="73" width="13" height="3" rx="1.5" fill="#334155" />
    <rect x="84" y="73" width="8" height="3" rx="1.5" fill="#38bdf8"><animate attributeName="width" values="4;11;4" dur="2.2s" repeatCount="indefinite" /></rect>
    <circle cx="27" cy="87" r="2.2" fill="#38bdf8">{A("opacity", ".4;1;.4", "1.4s")}</circle>
  </>),

  cpuTasks: () => (<>
    <rect x="40" y="24" width="40" height="52" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
    <rect x="48" y="34" width="24" height="32" rx="4" fill="#0284c7" opacity=".45">{A("opacity", ".25;.75;.25", "1.5s")}</rect>
    <g>
      <rect x="4" y="28" width="24" height="14" rx="3" fill="#1e293b" stroke="#7dd3fc" strokeWidth="1.3" />
      <text x="16" y="38" textAnchor="middle" fontSize="6.5" fill="#e0f2fe">WEB</text>
      <animateTransform attributeName="transform" type="translate" values="0 0;16 14;0 0" dur="2.4s" repeatCount="indefinite" />
    </g>
    <g>
      <rect x="4" y="58" width="24" height="14" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
      <text x="16" y="68" textAnchor="middle" fontSize="6.5" fill="#7dd3fc">GAME</text>
      <animateTransform attributeName="transform" type="translate" values="0 0;16 -14;0 0" dur="2.8s" repeatCount="indefinite" />
    </g>
    <path d="M84 50 H112" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="110" cy="50" r="4" fill="#fef08a">{A("cx", "84;114", "1.1s")}</circle>
  </>),

  ramShelf: () => (<>
    <rect x="12" y="26" width="96" height="48" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    {[0, 1, 2, 3].map((k) => (
      <rect key={k} x={20 + k * 21} y="34" width="15" height="32" rx="3" fill="#172554" stroke="#7dd3fc" strokeWidth="1.3">
        {A("opacity", ".45;1;.45", `${1.2 + k * 0.25}s`)}
      </rect>
    ))}
    <rect x="20" y="60" width="78" height="4" rx="2" fill="#38bdf8" opacity=".7" />
  </>),

  ssdLibrary: () => (<>
    <rect x="18" y="16" width="84" height="68" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    {[0, 1, 2].map((k) => (
      <g key={k}>
        <rect x="28" y={26 + k * 18} width="64" height="11" rx="2.5" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.2" />
        <rect x="33" y={30 + k * 18} width={22 + k * 10} height="3" rx="1.5" fill="#7dd3fc" />
      </g>
    ))}
  </>),

  
  cvtCutaway: () => (<>
    <defs>
      <linearGradient id="cvtCase" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#090d16" />
      </linearGradient>
    </defs>
    <rect x="16" y="12" width="88" height="76" rx="8" fill="url(#cvtCase)" stroke="#38bdf8" strokeWidth="2.2" />
    <rect x="24" y="20" width="44" height="34" rx="4" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.5" />
    <circle cx="46" cy="37" r="11" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3">
      <animateTransform attributeName="transform" type="rotate" from="0 46 37" to="360 46 37" dur="2.2s" repeatCount="indefinite" />
    </circle>
    <rect x="74" y="22" width="22" height="44" rx="3" fill="#132238" stroke="#3de68f" strokeWidth="1.4" />
    {[0, 1, 2, 3].map((k) => (
      <rect key={k} x="78" y={27 + k * 9} width="14" height="5" rx="1" fill="#3de68f" opacity=".6">
        {A("opacity", ".35;1;.35", `${1.2 + k * 0.25}s`)}
      </rect>
    ))}
    <rect x="24" y="62" width="44" height="18" rx="3" fill="#172554" stroke="#60a5fa" strokeWidth="1.3" />
    <rect x="30" y="68" width="20" height="6" rx="1" fill="#fbbf24">
      {A("width", "8;32;8", "2.4s")}
    </rect>
  </>),

  netMeshAnim: () => (<>
    <defs>
      <radialGradient id="netHub" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity=".45" />
        <stop offset="100%" stopColor="#0891b2" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="50" r="24" fill="url(#netHub)" />
    {[
      [22, 24], [98, 24], [22, 76], [98, 76], [60, 14], [60, 86],
    ].map(([x, y], k) => (
      <g key={k}>
        <line x1="60" y1="50" x2={x} y2={y} stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="3 3" opacity=".7" />
        <circle r="3.4" fill="#fef08a">
          <animateMotion dur={`${1.8 + (k % 3) * 0.5}s`} repeatCount="indefinite" path={`M60 50 L${x} ${y}`} />
        </circle>
        <circle cx={x} cy={y} r="7" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
        <circle cx={x} cy={y} r="2.6" fill="#7dd3fc" />
      </g>
    ))}
    <circle cx="60" cy="50" r="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
    <circle cx="60" cy="50" r="4.5" fill="#3de68f">{A("r", "3.5;6;3.5", "1.6s")}</circle>
  </>),
  solderBall: () => (<>
    <defs>
      <radialGradient id="sbGlow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity=".28" />
        <stop offset="75%" stopColor="#0f172a" stopOpacity=".85" />
        <stop offset="100%" stopColor="#060b16" stopOpacity=".98" />
      </radialGradient>
      <clipPath id="sbClip">
        <circle cx="60" cy="50" r="39" />
      </clipPath>
    </defs>
    <circle cx="60" cy="50" r="40" fill="url(#sbGlow)" stroke="#7dd3fc" strokeWidth="2.2" />
    <g clipPath="url(#sbClip)">
      {[0, 1, 2, 3].map((k) => (
        <circle key={k} cx={52 + (k % 2 ? 9 : -4)} cy="54" r="4" fill="#e2e8f0" opacity="0">
          {A("cy", "54;12", "2.6s", { begin: `${k * 0.65}s` })}
          {A("r", "4;14", "2.6s", { begin: `${k * 0.65}s` })}
          {A("opacity", "0;.45;0", "2.6s", { begin: `${k * 0.65}s` })}
        </circle>
      ))}
      <g transform="translate(56 62) rotate(-38)">
        <path d="M-2.5 -10 L0 2 L2.5 -10Z" fill="#ff9f43" />
        <rect x="-3.5" y="-34" width="7" height="26" fill="#cbd5e1" />
        <rect x="-6.5" y="-68" width="13" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
      </g>
      <circle cx="56" cy="62" r="5" fill="#ff8a3d">
        {A("r", "3.5;6.5;3.5", "1.3s")}
        {A("opacity", ".6;1;.6", "1.3s")}
      </circle>
    </g>
    <path d="M34 26 A34 34 0 0 1 76 18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".35" />
  </>),

  powerChip: () => (<>
    <defs>
      <linearGradient id="pcCore" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="50" r="38" fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="6 6" opacity=".55">
      <animateTransform attributeName="transform" type="rotate" from="0 60 50" to="360 60 50" dur="8s" repeatCount="indefinite" />
    </circle>
    {[0, 1, 2, 3].map((k) => (
      <g key={k} stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round">
        <line x1={38 + k * 14} y1="10" x2={38 + k * 14} y2="24" />
        <line x1={38 + k * 14} y1="76" x2={38 + k * 14} y2="90" />
        <line x1="16" y1={32 + k * 12} x2="28" y2={32 + k * 12} />
        <line x1="92" y1={32 + k * 12} x2="104" y2={32 + k * 12} />
      </g>
    ))}
    <rect x="28" y="24" width="64" height="52" rx="8" fill="#0b1324" stroke="#fbbf24" strokeWidth="2.2" />
    <rect x="41" y="35" width="38" height="30" rx="5" fill="url(#pcCore)" opacity=".85">
      {A("opacity", ".55;1;.55", "1.4s")}
    </rect>
    <path d="M56 41 L49 52 H58 L54 61 L68 48 H59 Z" fill="#0b1324" />
  </>),

  goldPcb: () => (<>
    <defs>
      <linearGradient id="gpBeam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#fde047" stopOpacity="0" />
        <stop offset="50%" stopColor="#fef08a" stopOpacity=".95" />
        <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
      </linearGradient>
      <clipPath id="gpClip">
        <rect x="12" y="18" width="96" height="64" rx="8" />
      </clipPath>
    </defs>
    <rect x="12" y="18" width="96" height="64" rx="8" fill="#091b26" stroke="#eab308" strokeWidth="2" />
    <g clipPath="url(#gpClip)">
      <path d="M18 34 H44 L54 44 H102 M18 54 H34 M74 54 H102 M24 70 H58 L68 60 H98"
        fill="none" stroke="#facc15" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {[
        [18, 34], [54, 44], [102, 44], [24, 70], [68, 60], [98, 60],
      ].map(([cx, cy], k) => (
        <circle key={k} cx={cx} cy={cy} r="3.2" fill="#fde047" />
      ))}
      <rect x="40" y="42" width="28" height="18" rx="3" fill="#0f293a" stroke="#facc15" strokeWidth="1.6" />
      <rect x="-28" y="16" width="26" height="68" fill="url(#gpBeam)" opacity=".75">
        {A("x", "-30;126;-30", "3.4s", { keyTimes: "0;.55;1" })}
      </rect>
    </g>
  </>),
  charger: () => (<>
    <rect x="6" y="40" width="24" height="26" rx="5" fill="#e6ecf8" />
    <rect x="2" y="46" width="5" height="3" fill="#9fb0cf" /><rect x="2" y="57" width="5" height="3" fill="#9fb0cf" />
    <path d="M30 53 C54 53 46 82 72 82" stroke="#cfd8ea" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <rect x="70" y="16" width="38" height="72" rx="8" fill="#1d2a4d" />
    <rect x="74" y="22" width="30" height="58" rx="4" fill="#0a1226" />
    <rect x="79" y="62" width="20" height="10" rx="2" fill="#3de68f">{A("width", "3;20;20;3", "3.5s", { keyTimes: "0;.6;.9;1" })}</rect>
    <path d="M92 28 L84 44 H91 L87 56 L99 39 H92 Z" fill="#ffd84a">{A("opacity", ".3;1;.3", "1.2s")}</path>
  </>),
  car: () => (<>
    <defs><linearGradient id="bm" x1="0" x2="1"><stop offset="0" stopColor="#fff4b8" stopOpacity=".85" /><stop offset="1" stopColor="#fff4b8" stopOpacity="0" /></linearGradient></defs>
    <rect x="0" y="86" width="120" height="1.5" fill="#2a3556" />
    {[0, 30, 60, 90, 120].map((x) => <rect key={x} x={x} y="92" width="14" height="2" fill="#4b5b8a">{A("x", `${x};${x - 30}`, ".8s")}</rect>)}
    <path d="M100 62 L134 46 L134 82 Z" fill="url(#bm)">{A("opacity", ".55;1;.55", "1.6s")}</path>
    <path d="M12 76 L16 60 Q28 48 52 48 Q72 48 82 60 L100 64 Q106 66 106 76 Z" fill="#35d0ff" />
    <path d="M28 60 Q36 52 50 52 V62 H28Z M56 52 Q70 52 78 61 H56Z" fill="#0b1a36" />
    <circle cx="101" cy="66" r="3.2" fill="#fff8c8" />
    {[32, 86].map((x) => (
      <g key={x}><circle cx={x} cy="77" r="9" fill="#0b1226" />
        <g><circle cx={x} cy="77" r="4" fill="#8fa6d4" /><line x1={x - 4} y1="77" x2={x + 4} y2="77" stroke="#0b1226" strokeWidth="1.2" />
          <animateTransform attributeName="transform" type="rotate" from={`0 ${x} 77`} to={`360 ${x} 77`} dur=".7s" repeatCount="indefinite" /></g></g>
    ))}
  </>),
  rocket: () => (<>
    {[0, 1, 2, 3].map((k) => (
      <circle key={k} cx={60 + (k % 2 ? 6 : -6)} cy="76" r="4" fill="#cfd8ea" opacity="0">
        {A("cy", "76;100", "2s", { begin: `${k * 0.5}s` })}{A("r", "4;13", "2s", { begin: `${k * 0.5}s` })}{A("opacity", "0;.5;0", "2s", { begin: `${k * 0.5}s` })}
      </circle>
    ))}
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0;.8 -1.5;-.8 0;0 0" dur=".35s" repeatCount="indefinite" />
      <ellipse cx="60" cy="74" rx="7" ry="12" fill="#ff8a2e">{A("ry", "9;16;9", ".25s")}</ellipse>
      <ellipse cx="60" cy="72" rx="3.5" ry="8" fill="#fff1a8" />
      <path d="M60 6 C73 20 75 42 71 66 H49 C45 42 47 20 60 6Z" fill="#eaf0ff" />
      <path d="M49 54 L36 72 L49 67Z M71 54 L84 72 L71 67Z" fill="#ff4d6d" />
      <circle cx="60" cy="32" r="6.5" fill="#35d0ff" />
    </g>
  </>),
  bank: () => (<>
    <path d="M60 12 L102 34 H18 Z" fill="#7aa2ff" />
    {[28, 46, 64, 82].map((x) => <rect key={x} x={x} y="38" width="10" height="34" fill="#cddaff" />)}
    <rect x="14" y="72" width="92" height="9" rx="2" fill="#7aa2ff" />
    {[10, 60, 108].map((x, k) => (
      <g key={k}><circle cx={x} cy="70" r="7" fill="#ffd84a" /><text x={x} y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7a5a00">$</text>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -50" dur="3s" begin={`${k}s`} repeatCount="indefinite" />
        {A("opacity", "0;1;0", "3s", { begin: `${k}s` })}</g>
    ))}
  </>),
  home: () => (<>
    {[0, 1, 2].map((k) => <path key={k} d={`M${48 - k * 6} ${30 - k * 7} Q60 ${20 - k * 10} ${72 + k * 6} ${30 - k * 7}`} fill="none" stroke="#7df" strokeWidth="2" strokeLinecap="round" opacity="0">{A("opacity", "0;1;0", "2s", { begin: `${k * 0.35}s` })}</path>)}
    <path d="M60 40 L102 64 H18Z" fill="#ff9a62" />
    <rect x="26" y="64" width="68" height="30" fill="#ffd9bf" />
    {[34, 70].map((x, k) => <rect key={x} x={x} y="70" width="16" height="12" fill="#ffe46b">{A("opacity", "1;.35;1", `${2.4 + k}s`)}</rect>)}
    <rect x="56" y="74" width="8" height="20" fill="#b86a3b" />
  </>),
  sat: () => (<>
    <circle cx="60" cy="150" r="75" fill="#1c4fd8" opacity=".55" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="-4 2;4 -2;-4 2" dur="6s" repeatCount="indefinite" />
      <rect x="12" y="30" width="32" height="14" fill="#3a6bff" /><rect x="76" y="30" width="32" height="14" fill="#3a6bff" />
      <rect x="46" y="24" width="28" height="26" rx="4" fill="#d6deef" /><circle cx="60" cy="37" r="5" fill="#35d0ff" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${50 - k * 6} ${58 + k * 7} Q60 ${70 + k * 8} ${70 + k * 6} ${58 + k * 7}`} fill="none" stroke="#7df" strokeWidth="2" strokeLinecap="round" opacity="0">{A("opacity", "0;1;0", "2s", { begin: `${k * 0.35}s` })}</path>)}
    </g>
  </>),
  pc: () => (<>
    <defs><linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#35d0ff" /><stop offset="1" stopColor="#7a5cff" /></linearGradient></defs>
    <rect x="8" y="14" width="66" height="46" rx="5" fill="#1d2a4d" /><rect x="12" y="18" width="58" height="36" rx="2" fill="url(#scr)" />
    <rect x="36" y="60" width="10" height="10" fill="#1d2a4d" /><rect x="26" y="70" width="30" height="4" rx="2" fill="#1d2a4d" />
    {[0, 1, 2].map((k) => <rect key={k} x="18" y={24 + k * 9} width="20" height="3" rx="1.5" fill="#fff" opacity=".85">{A("width", `6;${20 + k * 8};6`, `${2 + k * 0.7}s`)}</rect>)}
    <rect x="82" y="12" width="30" height="64" rx="4" fill="#1d2a4d" />
    <g transform="translate(97 36)"><circle r="11" fill="#0a1226" />
      <g>{[0, 1, 2, 3].map((k) => <ellipse key={k} cy="-5" rx="2.6" ry="5" fill="#35d0ff" transform={`rotate(${k * 90})`} />)}
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".8s" repeatCount="indefinite" /></g></g>
    <circle cx="97" cy="62" r="2" fill="#3de68f">{A("opacity", "1;.2;1", "1.4s")}</circle>
  </>),
  web: () => (
    <g style={{ color: "hsl(var(--h) 95% 72%)" }} stroke="currentColor" fill="none" strokeWidth=".8">
      {R8.map((k) => <line key={k} x1="60" y1="50" x2={pt(44, k)[0]} y2={pt(44, k)[1]} opacity=".6" />)}
      {[10, 20, 30, 40].map((r) => <polygon key={r} points={R8.map((k) => pt(r, k).join(",")).join(" ")} opacity=".6" />)}
      {[10, 20, 30, 40].flatMap((r) => R8.map((k) => <circle key={`${r}${k}`} cx={pt(r, k)[0]} cy={pt(r, k)[1]} r="1.4" fill="currentColor" stroke="none">{A("opacity", ".2;1;.2", "2.4s", { begin: `${((r + k * 7) % 12) / 10}s` })}</circle>))}
      <circle r="2.4" fill="#fff" stroke="none"><animateMotion dur="4s" repeatCount="indefinite" path={`M60 50 L${pt(40, 1).join(" ")} L60 50 L${pt(40, 5).join(" ")} L60 50 L${pt(40, 3).join(" ")} L60 50`} /></circle>
    </g>
  ),
  code: () => (<>
    <rect x="6" y="10" width="108" height="78" rx="7" fill="#0a1226" />
    {["#ff5f57", "#ffbd2e", "#28c840"].map((f, k) => <circle key={k} cx={16 + k * 8} cy="19" r="2.4" fill={f} />)}
    {[[16, 30, 40, "#35d0ff"], [24, 40, 56, "#ffd84a"], [24, 50, 34, "#7dffb0"], [24, 60, 48, "#ff8ad1"], [16, 70, 26, "#35d0ff"]].map(([x, y, w, f], k) => (
      <rect key={k} x={x} y={y} height="4" rx="2" fill={f}>{A("width", `0;${w};${w}`, "4s", { keyTimes: "0;.5;1", begin: `${k * 0.5}s` })}</rect>
    ))}
    <rect x="16" y="78" width="5" height="6" fill="#fff">{A("opacity", "1;0;1", ".9s")}</rect>
  </>),
};

export const Scene = ({ k }) => <svg viewBox="0 0 120 100" className="h-auto w-full" aria-hidden="true">{SCENES[k]()}</svg>;

/* ---------- Паяльник: сам опускается к плате, паяет, дымит, искрит и поднимается ---------- */
export const Solder = ({ h }) => (
  <svg viewBox="0 0 400 200" className="pointer-events-none absolute bottom-0 right-0 w-full max-w-[900px]" aria-hidden="true">
    <defs>
      <filter id="bl"><feGaussianBlur stdDeviation="3" /></filter>
      <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#9aa3b5" /><stop offset=".5" stopColor="#eef1f7" /><stop offset="1" stopColor="#8b94a8" /></linearGradient>
    </defs>
    <rect x="0" y="168" width="400" height="32" fill={c(h, 14)} />
    <path d="M0 186H110L122 176H230M280 168V186H400" fill="none" stroke={c(h, 45, 0.6)} strokeWidth="2" />
    <rect x="40" y="154" width="48" height="16" rx="2" fill="#10131c" />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={44 + k * 7.5} y="170" width="3" height="4" fill="#d9b44a" />)}
    {[200, 240, 320, 360, 280].map((x) => <circle key={x} cx={x} cy="168" r="4.5" fill="#d9b44a" />)}
    <ellipse cx="280" cy="167" rx="6" ry="3" fill="url(#mt)" />
    <circle cx="280" cy="166" r="12" fill="#ff8a3d" filter="url(#bl)" opacity="0">{A("opacity", "0;0;.7;.7;0;0", "6s", { keyTimes: "0;.25;.32;.68;.75;1" })}</circle>
    <path d="M338 84 L284 160" stroke="#d3d9e6" strokeWidth="2.4" strokeLinecap="round" opacity="0">{A("opacity", "0;0;1;1;0;0", "6s", { keyTimes: "0;.3;.36;.62;.68;1" })}</path>
    {[0, 1, 2, 3].map((k) => (
      <circle key={k} cx={280 + (k % 2 ? 5 : -5)} cy="160" r="3" fill="#fff" opacity="0" filter="url(#bl)">
        {A("cy", "160;96", "3s", { begin: `${k * 0.75}s` })}{A("r", "3;11", "3s", { begin: `${k * 0.75}s` })}{A("opacity", "0;.35;0", "3s", { begin: `${k * 0.75}s` })}
      </circle>
    ))}
    {[[7, -7], [-7, -6], [2, -9]].map(([dx, dy], k) => (
      <line key={k} x1="280" y1="164" x2={280 + dx} y2={164 + dy} stroke="#ffd27a" strokeWidth="1.6" strokeLinecap="round" opacity="0">
        {A("opacity", "0;0;1;0;1;0;0", "6s", { keyTimes: "0;.3;.34;.4;.5;.56;1", begin: `${k * 0.12}s` })}
      </line>
    ))}
    <g transform="translate(280 166)">
      <g>
        <animateTransform attributeName="transform" type="translate" values="46 -64;0 0;0 0;46 -64" keyTimes="0;.25;.7;1" dur="6s" repeatCount="indefinite" />
        <g transform="rotate(35)">
          <path d="M-2.5 -12 L0 0 L2.5 -12Z" fill="#ffb066" />
          <rect x="-4" y="-52" width="8" height="42" fill="#aeb6c6" />
          <rect x="-6.5" y="-58" width="13" height="7" rx="1.5" fill="#5a6172" />
          <rect x="-9" y="-112" width="18" height="56" rx="9" fill="#1f2a44" />
          <rect x="-9" y="-96" width="18" height="5" fill={c(h, 60)} />
        </g>
        <circle r="5" fill="#ff8a3d" filter="url(#bl)">{A("opacity", ".55;1;.55", "1s")}</circle>
      </g>
    </g>
  </svg>
);

/* ---------- Сеть-мицелий: дата-центры, телефоны, спутники, светящиеся связи ---------- */
const DC = [[22, 22], [60, 14], [98, 22], [38, 62], [84, 64]];
const PH = [[8, 44, 0], [10, 78, 3], [60, 88, 4], [72, 40, 1], [110, 46, 2], [112, 80, 4], [32, 42, 0]];
const MESH = [[0, 1], [1, 2], [0, 3], [3, 4], [1, 4], [2, 4], [1, 3]];
const curve = ([x1, y1], [x2, y2], b) => `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * b} ${(y1 + y2) / 2 - (x2 - x1) * b} ${x2} ${y2}`;

export const Mycel = ({ h }) => {
  const links = [...MESH.map(([a, b]) => [DC[a], DC[b]]), ...PH.map(([x, y, d]) => [[x, y], DC[d]])];
  return (
    <div className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full" style={{ filter: `drop-shadow(0 0 3px ${c(h, 60)})` }} aria-hidden="true">
        {links.map(([a, b], k) => {
          const d = curve(a, b, k % 2 ? 0.18 : -0.18);
          return (
            <g key={k} fill="none">
              <path d={d} stroke={c(h, 55, 0.35)} strokeWidth=".35" />
              <path d={d} pathLength="100" stroke={c(h, 82)} strokeWidth=".7" strokeDasharray="5 95" style={{ animation: `dashrun ${3 + (k % 4)}s linear ${k * 0.3}s infinite` }} />
            </g>
          );
        })}
        {DC.map(([x, y], k) => (
          <g key={k} transform={`translate(${x - 4} ${y - 5})`}>
            <circle cx="4" cy="5" r="9" fill={c(h, 60, 0.15)} style={{ animation: `tw 3s ${k * 0.5}s infinite` }} />
            {[0, 1, 2].map((r) => <rect key={r} y={r * 3.4} width="8" height="2.8" rx=".6" fill={c(h, 72)} />)}
          </g>
        ))}
        {PH.map(([x, y], k) => <rect key={k} x={x - 1.6} y={y - 3} width="3.2" height="6" rx=".8" fill={c(h, 82)} style={{ animation: `tw 2.6s ${k * 0.4}s infinite` }} />)}
        {[["M4 12Q60 -6 116 12", 16], ["M4 94Q60 72 116 94", 22]].map(([d, t], k) => (
          <g key={k}>
            <path d={d} fill="none" stroke={c(h, 70, 0.2)} strokeWidth=".3" strokeDasharray="1 1.5" />
            <g>
              <rect x="-2.5" y="-1.5" width="5" height="3" rx=".6" fill="#dfe8ff" />
              <rect x="-7" y="-.8" width="4" height="1.6" fill={c(h, 60)} /><rect x="2.5" y="-.8" width="4" height="1.6" fill={c(h, 60)} />
              <animateMotion dur={`${t}s`} repeatCount="indefinite" path={d} />
            </g>
          </g>
        ))}
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center,rgba(2,3,10,.7),transparent 62%)" }} />
    </div>
  );
};
