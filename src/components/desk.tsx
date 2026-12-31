import type { ReactNode } from "react"

const DARK = "#1c1a30"
const METAL = "#c9c9d6"
const METAL_SHADE = "#a7a6b8"

/** Three windows of code on the big screen: x offset and the length of each line. */
const WINDOWS = [
  { x: 0, lines: [54, 82, 66, 90, 40, 74, 58, 30] },
  { x: 148, lines: [70, 44, 88, 60, 78, 36, 84, 52] },
  { x: 296, lines: [38, 76, 58, 86, 48, 68, 28, 80] },
]
const CODE_COLORS = ["#958fff", "#ff9d72", "#f7c65c", "#6fd3a8"]
const PETS = [
  "#ff743d",
  "#6fd3a8",
  "#958fff",
  "#f7c65c",
  "#3a3757",
  "#ff743d",
  "#958fff",
  "#3a3757",
  "#6fd3a8",
]
/** "HI :)" on the pixel display, one string per row. */
const PIXELS = ["1.1.1....1.", "1.1.1.1...1", "111.1.....1", "1.1.1.1...1", "1.1.1....1."]

function Thing({
  id,
  active,
  onPick,
  children,
}: {
  id: string
  active: string | null
  onPick: (id: string | null) => void
  children: ReactNode
}) {
  const dimmed = active !== null && active !== id
  return (
    // The list below the drawing is the accessible way to the same texts.
    // biome-ignore lint/a11y/noStaticElementInteractions: see above
    <g
      onPointerEnter={() => onPick(id)}
      onPointerLeave={(event) => event.pointerType === "mouse" && onPick(null)}
      onClick={() => onPick(id)}
      className="cursor-pointer transition-[opacity,translate] duration-300"
      style={{ opacity: dimmed ? 0.28 : 1, translate: active === id ? "0 -5px" : undefined }}
    >
      {children}
    </g>
  )
}

/** The desk. Every `Thing` id is an item in src/data/hardware.ts. */
export function Desk({
  active,
  onPick,
}: {
  active: string | null
  onPick: (id: string | null) => void
}) {
  const shared = { active, onPick }
  return (
    <svg viewBox="0 60 1000 500" className="h-auto w-full select-none" aria-hidden="true">
      <defs>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffc870" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffc870" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Desk */}
      <path d="M120 540V478h20v62zM860 540V478h20v62z" fill={METAL_SHADE} />
      <path d="M92 392h816l72 86H20z" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
      <path d="M20 478h960v12a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8z" fill="var(--line)" />

      {/* What the light bar lights up */}
      <ellipse cx="500" cy="436" rx="300" ry="40" fill="url(#glow)" />

      <Thing id="monitor" {...shared}>
        <path d="M472 330h56l8 66h-72z" fill={METAL_SHADE} />
        <ellipse cx="500" cy="400" rx="92" ry="9" fill={METAL} />
        <rect x="262" y="112" width="476" height="222" rx="13" fill={DARK} />
        <rect x="271" y="121" width="458" height="204" rx="6" fill="#0e0d19" />
        {WINDOWS.map(({ x, lines }) => (
          <g key={x} transform={`translate(${279 + x} 129)`}>
            <rect width="146" height="188" rx="6" fill="#1a1830" />
            <circle cx="11" cy="11" r="3" fill="#3a3757" />
            <circle cx="21" cy="11" r="3" fill="#3a3757" />
            {lines.map((length, row) => (
              <rect
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed drawing
                key={row}
                x={12 + (row % 3) * 9}
                y={29 + row * 19}
                width={length}
                height="6"
                rx="3"
                fill={CODE_COLORS[(row + x) % CODE_COLORS.length]}
                opacity=".85"
              />
            ))}
          </g>
        ))}
      </Thing>

      <Thing id="lightbar" {...shared}>
        <rect x="404" y="97" width="192" height="13" rx="6.500" fill={DARK} stroke="var(--line)" />
        <rect x="414" y="107" width="172" height="3" rx="1.500" fill="#ffe3b8" />
      </Thing>

      <Thing id="tidbyt" {...shared}>
        <rect x="112" y="344" width="104" height="56" rx="7" fill="#9b6b43" />
        <rect x="118" y="350" width="92" height="44" rx="3" fill="#0c0b14" />
        {PIXELS.flatMap((line, row) =>
          [...line].map((pixel, column) =>
            pixel === "1" ? (
              <rect
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed drawing
                key={`${row}-${column}`}
                x={125 + column * 7.2}
                y={355 + row * 7}
                width="5.400"
                height="5.400"
                rx="1"
                fill={column < 5 ? "#ff9d72" : "#6fd3a8"}
              />
            ) : null,
          ),
        )}
      </Thing>

      <Thing id="kvm" {...shared}>
        <rect x="240" y="334" width="42" height="26" rx="6" fill={DARK} stroke="var(--line)" />
        <rect x="246" y="339" width="22" height="16" rx="2.500" fill="#5a9cff" />
        <circle cx="275" cy="347" r="2" fill="#6fd3a8" />
      </Thing>

      <Thing id="mac" {...shared}>
        <rect x="228" y="360" width="88" height="42" rx="9" fill={METAL} />
        <rect x="228" y="393" width="88" height="9" rx="4" fill={METAL_SHADE} />
        <rect x="241" y="377" width="4" height="10" rx="2" fill={DARK} />
        <rect x="251" y="377" width="4" height="10" rx="2" fill={DARK} />
        <circle cx="303" cy="382" r="2.200" fill="#fff" />
      </Thing>

      <Thing id="mic" {...shared}>
        <path d="M752 356v30M740 400h24" stroke={DARK} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="752" cy="400" rx="25" ry="6" fill={DARK} stroke="var(--line)" />
        <rect x="734" y="290" width="36" height="78" rx="17" fill={METAL} />
        <path d="M734 323h36v-16a17 17 0 0 0-36 0z" fill={METAL_SHADE} />
        <path d="M738 302h28M736 310h32M735 318h34" stroke={METAL} strokeWidth="1.500" />
        <circle cx="752" cy="341" r="4.500" fill={DARK} />
      </Thing>

      <Thing id="laptop" {...shared}>
        <rect x="792" y="322" width="112" height="74" rx="7" fill={METAL_SHADE} />
        <rect x="797" y="327" width="102" height="64" rx="3" fill={DARK} />
        <path
          d="M812 372c14-30 28 8 42-16s20-6 30-14"
          fill="none"
          stroke="#958fff"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M780 396h136l6 7a3 3 0 0 1-3 4H777a3 3 0 0 1-3-4z" fill={METAL} />
      </Thing>

      <Thing id="keypad" {...shared}>
        <path d="M272 420h74l-7 44h-80z" fill={DARK} stroke="var(--line)" />
        {PETS.map((color, index) => {
          const row = Math.floor(index / 3)
          const column = index % 3
          return (
            <rect
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed drawing
              key={index}
              x={279 - row * 3.4 + column * 21.5}
              y={425 + row * 12.5}
              width="17"
              height="9.500"
              rx="2.500"
              fill={color}
            />
          )
        })}
      </Thing>

      <Thing id="keyboard" {...shared}>
        <path
          d="M388 420h216l10 44H376z"
          fill={METAL}
          stroke={METAL_SHADE}
          strokeLinejoin="round"
        />
        {[0, 1, 2, 3].map((row) => (
          <path
            key={row}
            d={`M${394 - row * 2.2} ${427 + row * 10}h${204 + row * 4.4}`}
            stroke="#fff"
            strokeWidth="6.500"
            strokeDasharray={row === 3 ? "26 4 96 4" : "12.600 3.600"}
          />
        ))}
      </Thing>

      <Thing id="mouse" {...shared}>
        <ellipse cx="662" cy="444" rx="25" ry="19" fill={DARK} stroke="var(--line)" />
        <path d="M662 427v10" stroke={METAL} strokeWidth="4" strokeLinecap="round" />
      </Thing>
    </svg>
  )
}
