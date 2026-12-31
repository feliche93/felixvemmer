/**
 * The things on the desk, drawn after the makers' product photos. Each one has its own coordinates
 * with 0/0 at its top left corner; `desk.tsx` scales it and puts it in its place.
 * The gradients they use (`url(#desk-…)`) are defined in `Paint`.
 */

/** One path out of rows of text: every `mark` becomes a square of 1 by 1. */
function pixels(rows: string[], mark: string) {
  return rows
    .flatMap((row, y) => [...row].map((char, x) => (char === mark ? `M${x} ${y}h1v1h-1z` : "")))
    .join("")
}

type Stop = [offset: number, color: string]

function Gradient({ id, stops, down }: { id: string; stops: Stop[]; down?: boolean }) {
  return (
    <linearGradient id={`desk-${id}`} x2={down ? 0 : 1} y2={down ? 1 : 0}>
      {stops.map(([offset, color]) => (
        <stop key={offset} offset={offset} stopColor={color} />
      ))}
    </linearGradient>
  )
}

export function Paint() {
  return (
    <defs>
      <radialGradient id="desk-glow">
        <stop offset="0" stopColor="#ffdf9e" stopOpacity=".55" />
        <stop offset="1" stopColor="#ffdf9e" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="desk-shade">
        <stop offset="0" stopColor="#120a04" stopOpacity=".5" />
        <stop offset=".6" stopColor="#120a04" stopOpacity=".28" />
        <stop offset="1" stopColor="#120a04" stopOpacity="0" />
      </radialGradient>
      <Gradient
        id="wood"
        down
        stops={[
          [0, "var(--wood-far)"],
          [1, "var(--wood-near)"],
        ]}
      />
      {/* Brushed aluminium, darker towards the rounded sides */}
      <Gradient
        id="metal"
        stops={[
          [0, "#8f9095"],
          [0.05, "#e4e5e8"],
          [0.1, "#c3c4c8"],
          [0.5, "#d3d4d7"],
          [0.9, "#bfc0c4"],
          [0.95, "#e2e3e6"],
          [1, "#85868b"],
        ]}
      />
      <Gradient
        id="tube"
        stops={[
          [0, "#8d8e92"],
          [0.22, "#f0f0f1"],
          [0.5, "#cfd0d3"],
          [0.8, "#a9aaae"],
          [1, "#77787d"],
        ]}
      />
      <Gradient
        id="tube-black"
        stops={[
          [0, "#1a1b1e"],
          [0.2, "#73757c"],
          [0.45, "#3a3c41"],
          [0.8, "#222327"],
          [1, "#4a4c52"],
        ]}
      />
      <Gradient
        id="aluminium"
        down
        stops={[
          [0, "#e9eaec"],
          [1, "#b4b5ba"],
        ]}
      />
      <Gradient
        id="black"
        down
        stops={[
          [0, "#4a4b50"],
          [0.35, "#26272b"],
          [1, "#131417"],
        ]}
      />
      <Gradient
        id="wheel"
        stops={[
          [0, "#55565a"],
          [0.3, "#f4f4f5"],
          [0.7, "#a6a7ab"],
          [1, "#45464a"],
        ]}
      />
      <linearGradient id="desk-mouse" x1=".1" y1="0" x2=".75" y2="1">
        <stop offset="0" stopColor="#3b3d42" />
        <stop offset=".45" stopColor="#2a2c30" />
        <stop offset=".72" stopColor="#45484e" />
        <stop offset="1" stopColor="#1d1e21" />
      </linearGradient>
      <linearGradient id="desk-wallpaper" x2="1" y2="1">
        <stop offset="0" stopColor="#2c2a78" />
        <stop offset=".5" stopColor="#7a5bd6" />
        <stop offset="1" stopColor="#ff9d72" />
      </linearGradient>
      <linearGradient id="desk-beech" x2="0" y2="1">
        <stop offset="0" stopColor="#e6b67d" />
        <stop offset="1" stopColor="#c48b4f" />
      </linearGradient>
      <pattern id="desk-mesh" width="9" height="9" patternUnits="userSpaceOnUse">
        <path d="M0 0l9 9M9 0L0 9" stroke="#8b8d94" strokeWidth="1.800" />
      </pattern>
      <pattern id="desk-vents" width="9" height="8" patternUnits="userSpaceOnUse">
        <circle cx="2.500" cy="2.200" r="1.700" fill="#2f3034" />
        <circle cx="7" cy="6.200" r="1.700" fill="#2f3034" />
      </pattern>
      <pattern id="desk-leds" width="1" height="1" patternUnits="userSpaceOnUse">
        <rect x=".18" y=".18" width=".64" height=".64" rx=".2" fill="#24242c" />
      </pattern>
      <clipPath id="desk-screen">
        <path d="M6 5Q240 9 474 5V202H6z" />
      </clipPath>
    </defs>
  )
}

const CODE = [
  { indent: 0, words: ["#ff9d72 26", "#e9e7ff 44", "#6fd3a8 30"] },
  { indent: 0, words: ["#ff9d72 26", "#e9e7ff 30", "#6fd3a8 48"] },
  { indent: 0, words: [] },
  { indent: 0, words: ["#958fff 34", "#f7c65c 38", "#e9e7ff 20"] },
  { indent: 1, words: ["#958fff 20", "#e9e7ff 30", "#f7c65c 26"] },
  { indent: 1, words: ["#ff9d72 24", "#e9e7ff 12"] },
  { indent: 2, words: ["#6fd3a8 22", "#e9e7ff 46"] },
  { indent: 3, words: ["#6fd3a8 16", "#f7c65c 40", "#e9e7ff 14"] },
  { indent: 3, words: ["#6fd3a8 30", "#e9e7ff 34"] },
  { indent: 2, words: ["#6fd3a8 26"] },
  { indent: 1, words: ["#e9e7ff 10"] },
  { indent: 0, words: ["#e9e7ff 8"] },
]
const TERMINAL = [
  "#6fd3a8 70",
  "#8a87a8 96",
  "#8a87a8 58",
  "#ff9d72 84",
  "#8a87a8 104",
  "#8a87a8 40",
  "#6fd3a8 62",
  "#8a87a8 90",
]

function Lights({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy="7" r="2" fill="#ff6058" />
      <circle cx={x + 7} cy="7" r="2" fill="#ffbe2f" />
      <circle cx={x + 14} cy="7" r="2" fill="#2aca44" />
    </g>
  )
}

/** Dell U4021QW with an editor, this website and a coding agent on it. 480 by 302. */
export function Monitor() {
  return (
    <>
      <path d="M224 210h32v72h-32z" fill="url(#desk-tube)" />
      <path d="M224 210h32v9h-32z" fill="#000" opacity=".3" />
      <path d="M178 277h124l37 11-30 14H171l-30-14z" fill="url(#desk-aluminium)" />
      <path d="M141 288l30 14h138l30-14v3l-30 14H171l-30-14z" fill="#7d7e84" />
      <path d="M4 0Q240 5 476 0q4 0 4 4v204q0 4-4 4H4q-4 0-4-4V4q0-4 4-4z" fill="#17181b" />
      <path d="M4 1Q240 6 476 1" fill="none" stroke="#5a5b61" strokeWidth="1.200" />
      <g clipPath="url(#desk-screen)">
        <rect width="480" height="212" fill="url(#desk-wallpaper)" />
        <circle cx="400" cy="230" r="150" fill="#ff9d72" opacity=".35" />
        <circle cx="70" cy="-20" r="130" fill="#5a54d6" opacity=".6" />
        <rect y="5" width="480" height="9" fill="#0e0d19" opacity=".35" />
        <path
          d="M14 10h8M28 10h14M48 10h12M66 10h12M430 10h8M444 10h20"
          stroke="#fff"
          opacity=".8"
        />

        <g transform="translate(14 21)">
          <rect width="150" height="164" rx="5" fill="#171527" />
          <rect width="32" height="164" rx="5" fill="#1f1c35" />
          <Lights x={8} />
          {[24, 34, 44, 54, 64, 74, 84].map((y, index) => (
            <rect
              key={y}
              x={index > 1 && index < 5 ? 10 : 6}
              y={y}
              width={index % 2 ? 14 : 19}
              height="3"
              rx="1.500"
              fill={index === 3 ? "#958fff" : "#4b4770"}
            />
          ))}
          {CODE.map(({ indent, words }, row) => {
            let x = 40 + indent * 8
            return words.map((word) => {
              const [color, length] = word.split(" ")
              const start = x
              x += Number(length) * 0.72 + 4
              return (
                <rect
                  key={start}
                  x={start}
                  y={22 + row * 11}
                  width={Number(length) * 0.72}
                  height="4"
                  rx="2"
                  fill={color}
                />
              )
            })
          })}
        </g>

        <g transform="translate(170 21)">
          <rect width="150" height="164" rx="5" fill="#f7f7fc" />
          <path d="M0 14V5a5 5 0 0 1 5-5h140a5 5 0 0 1 5 5v9z" fill="#e3e2f1" />
          <Lights x={8} />
          <rect x="42" y="3.500" width="72" height="7" rx="3.500" fill="#fff" />
          <text x="78" y="8.900" fontSize="4.800" textAnchor="middle" fill="#5b5976">
            felixvemmer.com
          </text>
          <text x="12" y="50" fontSize="19" fontWeight="600" fill="#14132b">
            I build
          </text>
          <text x="12" y="70" fontSize="19" fontWeight="600" fill="#14132b">
            products<tspan fill="#5a54d6">.</tspan>
          </text>
          <circle cx="122" cy="50" r="17" fill="#fff" stroke="#e3e2f1" />
          <path
            d="M110 50a12 12 0 0 1 24 0M115 50a7 7 0 0 1 14 0"
            fill="none"
            stroke="#5a54d6"
            strokeWidth="2.400"
            strokeLinecap="round"
          />
          <path d="M12 82h92M12 89h70" stroke="#a3a0bf" strokeWidth="3" strokeLinecap="round" />
          <rect x="12" y="99" width="36" height="10" rx="5" fill="#5a54d6" />
          <rect x="52" y="99" width="32" height="10" rx="5" fill="#fff" stroke="#dad8ee" />
          <path d="M12 125h126M12 140h126M12 155h126" stroke="#e3e2f1" />
          <path
            d="M12 119h58M12 133h76M12 148h48"
            stroke="#14132b"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        <g transform="translate(326 21)">
          <rect width="140" height="164" rx="5" fill="#0e0d19" />
          <Lights x={8} />
          {TERMINAL.map((line, row) => {
            const [color, length] = line.split(" ")
            return (
              <rect
                key={line}
                x="16"
                y={24 + row * 11}
                width={length}
                height="4"
                rx="2"
                fill={color}
              />
            )
          })}
          <path
            d="M8 24l4 2-4 2M8 57l4 2-4 2M8 90l4 2-4 2"
            fill="none"
            stroke="#ff9d72"
            strokeWidth="1.500"
          />
          <rect x="8" y="124" width="124" height="28" rx="4" fill="#171527" stroke="#3a3757" />
          <path d="M15 138h44" stroke="#eeedf9" strokeWidth="3.500" strokeLinecap="round" />
          <rect x="63" y="134" width="4" height="8" fill="#958fff" />
        </g>
      </g>
      <text x="240" y="209.400" fontSize="5" textAnchor="middle" fontWeight="700" fill="#c9c9d2">
        DELL
      </text>
    </>
  )
}

/** Xiaomi light bar on the top edge of the screen. 224 by 26. */
export function LightBar() {
  return (
    <>
      <path d="M98 8h28l3 18H95z" fill="url(#desk-black)" />
      <rect width="224" height="13" rx="5" fill="url(#desk-black)" />
      <path d="M9 0v13M215 0v13" stroke="#0b0b0d" strokeWidth="1" />
      <path d="M6 2.500h212" stroke="#8a8b92" strokeWidth="1" strokeLinecap="round" opacity=".7" />
      <rect x="12" y="10.500" width="200" height="3.500" rx="1.700" fill="#fff0cf" />
    </>
  )
}

/** 32 by 16 lights: `y` yellow, `w` white, `g` green, `o` orange. */
const LEDS = [
  "................................",
  "......y.........................",
  "..y.......y.....................",
  ".....yyy........................",
  "....yyyyy....w.w.www......g.....",
  "...yyyyyyy...w.w..w....g...g....",
  ".y.yyyyyyy.y.www..w........g....",
  "...yyyyyyy...w.w..w....g...g....",
  "....yyyyy....w.w.www......g.....",
  ".....yyy........................",
  "..y.......y...................o.",
  "......y...................o...o.",
  "....................o...o.o.o.o.",
  "..............o...o.o.o.o.o.o.o.",
  "..............o.o.o.o.o.o.o.o.o.",
  "................................",
]
const LED_COLORS = { y: "#ffd34d", w: "#f4f4ff", g: "#6fd3a8", o: "#ff9d72" }

/** Tidbyt: a wooden box with a pixel display. 114 by 64. */
export function Tidbyt() {
  return (
    <>
      <path d="M7 0h100l7 6H0z" fill="#efc892" />
      <rect y="4" width="114" height="60" rx="2.500" fill="url(#desk-beech)" />
      <path
        d="M3 6.500q50-1.500 108 .5M3 61q60-2 108 0M3 12v44M111 10v48"
        stroke="#a8713b"
        strokeWidth=".7"
        fill="none"
        opacity=".7"
      />
      <rect x="6" y="8" width="102" height="50" rx="1.500" fill="#0b0b10" />
      <g transform="translate(9 9.500) scale(3 2.940)">
        <rect width="32" height="16" fill="url(#desk-leds)" />
        {Object.entries(LED_COLORS).map(([mark, color]) => (
          <path key={mark} d={pixels(LEDS, mark)} fill={color} stroke="#0b0b10" strokeWidth=".22" />
        ))}
      </g>
      <path d="M6 8h102L70 58H6z" fill="#fff" opacity=".05" />
    </>
  )
}

/** Mac Studio from the front. 620 by 300. */
export function MacStudio() {
  return (
    <>
      <path d="M42 272h536l-34 26H76z" fill="#8b8c91" />
      <path d="M42 272h536l-34 26H76z" fill="url(#desk-vents)" />
      <path
        d="M0 26Q0 0 26 0h568q26 0 26 26v236q0 14-14 14H14q-14 0-14-14z"
        fill="url(#desk-metal)"
      />
      <path d="M22 3h576" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".75" />
      <path d="M4 270h612" stroke="#77787d" strokeWidth="4" opacity=".6" />
      <rect x="96" y="210" width="12" height="30" rx="6" fill="#1b1c1f" />
      <rect x="143" y="210" width="12" height="30" rx="6" fill="#1b1c1f" />
      <rect x="190" y="220" width="88" height="10" rx="5" fill="#1b1c1f" />
      <circle cx="518" cy="225" r="7" fill="#fff" />
    </>
  )
}

/** JetKVM with its little touch screen. 46 by 36. */
export function JetKvm() {
  return (
    <>
      <path d="M7 4l4-4h24l4 4z" fill="#85868c" />
      <rect y="3" width="46" height="33" rx="8" fill="url(#desk-black)" />
      <rect
        x=".6"
        y="3.600"
        width="44.800"
        height="31.800"
        rx="7.500"
        fill="none"
        stroke="#7d7e85"
      />
      <rect x="4" y="6.500" width="38" height="26" rx="5.500" fill="#07070a" />
      <rect x="8" y="10" width="4.500" height="4.500" rx="1.200" fill="#3b7bff" />
      <path d="M15 12.300h9" stroke="#fff" strokeWidth="1.800" />
      <text x="8" y="22.500" fontSize="6" fontWeight="600" fill="#fff" textLength="29">
        192.168.1.8
      </text>
      <path d="M8 25h30" stroke="#33343a" strokeWidth=".7" />
      <path d="M8 28.500h9M22 28.500h9" stroke="#4ade80" strokeWidth="1.800" />
    </>
  )
}

/** Blue Yeti in black, on its stand. 300 by 758. */
export function Yeti() {
  return (
    <>
      {/* Base and stand */}
      <path d="M4 718v18c0 12 66 22 146 22s146-10 146-22v-18z" fill="#08080a" />
      <ellipse cx="150" cy="716" rx="146" ry="32" fill="url(#desk-tube-black)" />
      <ellipse cx="150" cy="702" rx="86" ry="15" fill="#3d3f44" />
      <path
        d="M41 312v205c30 6 52 14 54 34-1 14-32 18-32 46v104h38v-42c0-90 98-90 98 0v42h38V597c0-28-32-32-33-46 2-20 24-28 54-34V312h-18v136H59V312z"
        fill="url(#desk-tube-black)"
      />
      <path d="M59 448h182v12H59z" fill="#000" opacity=".5" />
      {/* Body */}
      <path d="M59 150h182v290q0 20-20 20H79q-20 0-20-20z" fill="url(#desk-tube-black)" />
      <path d="M68 100C68 32 98 2 150 2s82 30 82 98v36H68z" fill="#34363a" />
      <path d="M68 100C68 32 98 2 150 2s82 30 82 98v36H68z" fill="url(#desk-mesh)" />
      <path
        d="M68 100C68 32 98 2 150 2s82 30 82 98v36H68z"
        fill="url(#desk-tube-black)"
        opacity=".45"
      />
      <rect
        x="58"
        y="130"
        width="184"
        height="27"
        rx="9"
        fill="url(#desk-tube-black)"
        stroke="#6a6c72"
        strokeWidth="2"
      />
      {/* Knobs on both sides */}
      <rect x="14" y="310" width="42" height="56" rx="8" fill="url(#desk-black)" />
      <rect x="244" y="310" width="42" height="56" rx="8" fill="url(#desk-black)" />
      <path
        d="M22 314v48M30 314v48M38 314v48M262 314v48M270 314v48M278 314v48"
        stroke="#6a6c72"
        strokeWidth="3"
      />
      {/* Front */}
      <ellipse cx="146" cy="212" rx="29" ry="21" fill="#1b1c1f" stroke="#a3a4a9" strokeWidth="4" />
      <text x="146" y="221" fontSize="25" fontWeight="700" textAnchor="middle" fill="#c9cacf">
        Blue
      </text>
      <circle cx="146" cy="266" r="12" fill="#2a2b2f" stroke="#7d7e83" strokeWidth="3" />
      <circle cx="146" cy="266" r="5" fill="#e5342b" />
      <circle cx="146" cy="333" r="24" fill="#8a8b91" />
      <circle cx="146" cy="331" r="20" fill="url(#desk-black)" />
      <path d="M146 313v13" stroke="#e4e5e8" strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

/** MacBook Pro, open. 116 by 96. */
export function MacBook() {
  return (
    <>
      <rect x="6" width="104" height="72" rx="5" fill="#a8a9ae" />
      <rect x="7.500" y="1.500" width="101" height="70" rx="4" fill="#0b0b0e" />
      <rect x="10" y="4" width="96" height="63" rx="2" fill="url(#desk-wallpaper)" />
      <path d="M50 4h16v3q0 1.500-1.500 1.500h-13Q50 8.500 50 7z" fill="#0b0b0e" />
      <rect x="17" y="14" width="52" height="38" rx="3" fill="#fff" />
      <path d="M22 21h22M22 26h14" stroke="#14132b" strokeWidth="2.500" strokeLinecap="round" />
      <path
        d="M22 45c8-3 11-10 18-9s8-6 14-6 6-3 10-5"
        fill="none"
        stroke="#ff743d"
        strokeWidth="2.200"
        strokeLinecap="round"
      />
      <rect x="62" y="28" width="36" height="28" rx="3" fill="#171527" />
      <path
        d="M67 35h18M67 40h24M67 45h12"
        stroke="#958fff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="38" y="59" width="40" height="6" rx="2" fill="#fff" opacity=".45" />
      <path
        d="M41 62h3M47 62h3M53 62h3M59 62h3M65 62h3M71 62h3"
        stroke="#fff"
        strokeWidth="3.200"
        strokeLinecap="round"
      />
      {/* Hinge, keys and trackpad */}
      <path d="M8 72h100l8 19H0z" fill="url(#desk-aluminium)" />
      <path d="M15 74.500h86l4 8.500H11z" fill="#17181b" />
      <path
        d="M16 77h84M14 80.500h88"
        stroke="#5e5f66"
        strokeWidth=".8"
        strokeDasharray="4.600 1.200"
      />
      <path d="M43 84.500h30l1.200 5H41.800z" fill="#d4d5d9" stroke="#a0a1a6" strokeWidth=".5" />
      <path d="M0 91h116v2.500q0 2.500-2.500 2.500H2.500Q0 96 0 93.500z" fill="#8d8e93" />
      <path d="M49 91h18q0 2-2 2H51q-2 0-2-2z" fill="#6c6d72" />
    </>
  )
}

const CAT = ["#.....#", "##...##", "#######", "#o###o#", "#######", ".#####.", ".#...#."]
const GHOST = [".#####.", "#######", "#o###o#", "#######", "#######", "#######", "#.#.#.#"]
const ROBOT = ["...#...", ".#####.", ".#o#o#.", "#######", ".#####.", ".#####.", ".#...#."]
/** One coding agent per key. The orange key is waiting for an answer. */
const PETS = [
  { pet: CAT, color: "#ff9d72" },
  { pet: GHOST, color: "#8b85ff" },
  { pet: ROBOT, color: "#6fd3a8" },
  { pet: ROBOT, color: "#f7c65c" },
  { pet: CAT, color: "#1c1206", back: "#ff8b3d" },
  { pet: GHOST, color: "#6cc7ff" },
  { pet: GHOST, color: "#ff8fb3" },
  { pet: ROBOT, color: "#b9b5ff" },
  { pet: CAT, color: "#6fd3a8" },
]

/** Logitech MX keypad: nine small screens, and a pixel pet on each. 530 by 625. */
export function Keypad() {
  return (
    <>
      <rect y="34" width="530" height="625" rx="80" fill="#0d0d0f" />
      <rect width="530" height="625" rx="80" fill="#3c3d40" />
      <rect
        x="5"
        y="5"
        width="520"
        height="615"
        rx="76"
        fill="none"
        stroke="#77787d"
        strokeWidth="6"
      />
      {PETS.map(({ pet, color, back }, index) => {
        const x = 72 + (index % 3) * 134
        const y = 66 + Math.floor(index / 3) * 136
        return (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <rect x="-6" y="-6" width="130" height="130" rx="22" fill="#111113" />
            <rect width="118" height="118" rx="17" fill={back ?? "#050507"} />
            <g transform="translate(17 17) scale(12)">
              <path d={pixels(pet, "#")} fill={color} />
              <path d={pixels(pet, "o")} fill={back ? "#fff" : "#050507"} />
            </g>
            <path
              d="M14 108h90"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              opacity=".28"
            />
          </g>
        )
      })}
      {[72, 206].map((x) => (
        <rect
          key={x}
          x={x}
          y="478"
          width="118"
          height="76"
          rx="22"
          fill="#2a2b2e"
          stroke="#141416"
          strokeWidth="6"
        />
      ))}
      <path
        d="M136 502l-12 14 12 14M260 502l12 14-12 14"
        fill="none"
        stroke="#9a9ba1"
        strokeWidth="6"
      />
      <text x="408" y="534" fontSize="48" textAnchor="middle" fill="#7d7e84">
        logi
      </text>
    </>
  )
}

/** Widths in keys, 14.5 per row, and a letter where one is worth drawing. */
const KEY_ROWS: [width: number, label?: string][][] = [
  [[1.5, "esc"], ...Array.from({ length: 12 }, (): [number] => [1]), [1, "id"]],
  [...[..."1234567890-="].map((key): [number, string] => [1, key]), [2.5, "⌫"]],
  [[1.5, "⇥"], ...[..."QWERTYUIOP[]"].map((key): [number, string] => [1, key]), [1, "\\"]],
  [[1.75, "⇪"], ...[..."ASDFGHJKL;'"].map((key): [number, string] => [1, key]), [1.75, "↵"]],
  [[2.25, "⇧"], ...[..."ZXCVBNM,./"].map((key): [number, string] => [1, key]), [2.25, "⇧"]],
  [[1], [1], [1], [1.25, "⌘"], [5], [1.25, "⌘"], [1], [1, "‹"], [1, "⌄"], [1, "›"]],
]
const KEY = 40

/** Apple Magic Keyboard with Touch ID. 600 by 248. */
export function Keyboard() {
  return (
    <>
      <rect y="14" width="600" height="248" rx="22" fill="#77787d" />
      <rect width="600" height="248" rx="22" fill="url(#desk-aluminium)" />
      <rect
        x="2"
        y="2"
        width="596"
        height="244"
        rx="20"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        opacity=".7"
      />
      {KEY_ROWS.map((row, line) => {
        let left = 10
        return row.map(([width, label]) => {
          const x = left
          const y = 9 + line * 39
          left += width * KEY
          const middle = x + (width * KEY) / 2
          return (
            <g key={`${x}/${y}`}>
              <rect x={x + 2} y={y + 4} width={width * KEY - 4} height="34" rx="6" fill="#8f9096" />
              <rect x={x + 2} y={y} width={width * KEY - 4} height="34" rx="6" fill="#fbfbfd" />
              {label === "id" ? (
                <circle
                  cx={middle}
                  cy={y + 17}
                  r="10"
                  fill="#ececf0"
                  stroke="#a5a6ac"
                  strokeWidth="2.500"
                />
              ) : (
                label && (
                  <text
                    x={middle}
                    y={y + 23.5}
                    fontSize={label.length > 1 ? 13 : 18}
                    textAnchor="middle"
                    fill="#55565c"
                  >
                    {label}
                  </text>
                )
              )}
            </g>
          )
        })
      })}
    </>
  )
}

const MOUSE =
  "M250 2C300-4 350 8 382 14C432 24 482 42 512 64C536 86 540 150 546 300C557 370 566 470 562 540C554 650 470 755 365 757C258 750 118 660 58 592C50 560 54 480 66 400C74 350 90 318 112 306C150 294 175 290 186 262C194 238 204 225 204 210L206 60C208 20 225 5 250 2Z"

/** Logitech MX Master 3S from above: thumb rest, thumb wheel and the steel scroll wheel. 620 by 760. */
export function Mouse() {
  return (
    <>
      <path d={MOUSE} transform="translate(0 46)" fill="#08080a" />
      <path d={MOUSE} fill="url(#desk-mouse)" stroke="#5c5f66" strokeWidth="6" />
      {/* Rubber thumb rest with its waves */}
      <path
        d="M112 308C150 296 172 300 184 322L186 440C190 490 200 512 212 524C290 590 330 660 340 752C250 740 118 660 60 590C52 560 56 480 68 400C76 350 92 316 112 308Z"
        fill="#1f2124"
      />
      <path
        d="M108 330C100 440 140 590 268 716M134 316C122 430 168 570 298 708M160 318C150 420 190 548 322 700M84 380C80 470 110 590 226 706"
        fill="none"
        stroke="#4d5056"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M94 432v32" stroke="#08080a" strokeWidth="11" strokeLinecap="round" />
      {/* Light along the ridge and the back */}
      <path
        d="M206 508C290 566 336 650 348 748C300 640 250 580 206 508Z"
        fill="#9a9da4"
        opacity=".7"
      />
      <path
        d="M536 330C552 460 552 590 440 700"
        fill="none"
        stroke="#8a8d94"
        strokeWidth="14"
        strokeLinecap="round"
        opacity=".55"
      />
      <path
        d="M60 596C130 676 270 742 366 746C470 742 546 650 556 560"
        fill="none"
        stroke="#62656c"
        strokeWidth="13"
      />
      {/* Buttons */}
      <path
        d="M206 300L316 274Q328 270 328 256V98Q328 82 342 80H368V14M516 92L524 308Q524 326 510 322L420 296Q410 292 410 278V98Q410 82 396 80H368"
        fill="none"
        stroke="#0b0b0d"
        strokeWidth="9"
      />
      <path
        d="M216 292L212 70Q214 26 250 14"
        fill="none"
        stroke="#6d7077"
        strokeWidth="6"
        opacity=".7"
      />
      <rect x="334" y="88" width="70" height="150" rx="14" fill="#0b0b0d" />
      <rect x="344" y="100" width="50" height="116" rx="12" fill="url(#desk-wheel)" />
      <path
        d="M346 116h46M346 128h46M346 140h46M346 152h46M346 164h46M346 176h46M346 188h46M346 200h46"
        stroke="#3c3d41"
        strokeWidth="4"
      />
      <path d="M369 100v116" stroke="#f4f4f5" strokeWidth="7" />
      <rect
        x="350"
        y="270"
        width="38"
        height="58"
        rx="9"
        fill="#26282c"
        stroke="#0b0b0d"
        strokeWidth="8"
      />
      {/* Thumb wheel */}
      <rect x="176" y="308" width="36" height="118" rx="15" fill="#0b0b0d" />
      <rect x="181" y="316" width="26" height="102" rx="10" fill="url(#desk-wheel)" />
      <path
        d="M182 330h24M182 341h24M182 352h24M182 382h24M182 393h24M182 404h24"
        stroke="#4a4b50"
        strokeWidth="4"
      />
      <text x="222" y="270" fontSize="42" fill="#c3c4c9" transform="rotate(-9 222 270)">
        logi
      </text>
    </>
  )
}
