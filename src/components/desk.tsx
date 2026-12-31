import type { ReactNode } from "react"
import {
  JetKvm,
  Keyboard,
  Keypad,
  LightBar,
  MacBook,
  MacStudio,
  Monitor,
  Mouse,
  Paint,
  Tidbyt,
  Yeti,
} from "./desk-things"

/** What stands on the desk, from back to front. Every id is an item in src/data/hardware.ts. */
const THINGS: {
  id: string
  at: string
  shade: [x: number, y: number, width: number]
  draw: ReactNode
}[] = [
  { id: "monitor", at: "translate(260 100)", shade: [500, 401, 240], draw: <Monitor /> },
  { id: "lightbar", at: "translate(388 86)", shade: [0, 0, 0], draw: <LightBar /> },
  { id: "tidbyt", at: "translate(122 344)", shade: [182, 408, 150], draw: <Tidbyt /> },
  { id: "mac", at: "translate(270 362) scale(.166)", shade: [322, 411, 130], draw: <MacStudio /> },
  { id: "kvm", at: "translate(298 327)", shade: [0, 0, 0], draw: <JetKvm /> },
  { id: "mic", at: "translate(748 256) scale(.205)", shade: [779, 410, 84], draw: <Yeti /> },
  { id: "laptop", at: "translate(812 316)", shade: [870, 411, 144], draw: <MacBook /> },
  {
    id: "keypad",
    at: "translate(286 436) scale(.15 .112)",
    shade: [326, 508, 106],
    draw: <Keypad />,
  },
  {
    id: "keyboard",
    at: "translate(390 436) scale(.367 .255)",
    shade: [500, 503, 262],
    draw: <Keyboard />,
  },
  {
    id: "mouse",
    at: "translate(634 424) scale(.145 .112)",
    shade: [680, 508, 98],
    draw: <Mouse />,
  },
]

/** Felix's desk as a drawing. */
export function Desk({
  active,
  onPick,
}: {
  active: string | null
  onPick: (id: string | null) => void
}) {
  return (
    <svg viewBox="0 72 1000 536" className="h-auto w-full select-none" aria-hidden="true">
      <Paint />

      {/* Legs with their feet, the desk goes up and down */}
      {[122, 846].map((x) => (
        <g key={x}>
          <path d={`M${x} 536h32v40h-32z`} fill="#3a3b41" />
          <path d={`M${x + 5} 536h22v58h-22z`} fill="#55565d" />
          <path d={`M${x - 26} 592h84l8 12h-100z`} fill="#3a3b41" />
        </g>
      ))}
      <path d="M72 388h856l66 134H6z" fill="url(#desk-wood)" />
      <path
        d="M66 402q300 10 520 2t348 4M52 430q210-8 430 3t462-5M36 462q260 12 520 0t398 6M20 496q330-10 560 4t396-6"
        fill="none"
        stroke="var(--wood-grain)"
        strokeWidth="1.200"
      />
      <path d="M6 522h988v11q0 5-5 5H11q-5 0-5-5z" fill="var(--wood-edge)" />
      <rect x="716" y="536" width="66" height="15" rx="4" fill="#1b1c20" />
      <text x="727" y="547" fontSize="9.500" fontWeight="600" fill="#ffb27d">
        74.5
      </text>
      <path d="M755 543.500h4M764 543.500h4M773 543.500h3" stroke="#8a8b92" strokeWidth="3" />

      {/* What the light bar lights up */}
      <ellipse cx="500" cy="462" rx="330" ry="60" fill="url(#desk-glow)" />

      {/* The keypad's cable goes to the screen */}
      <path
        d="M326 440c-2-26 34-32 110-46"
        fill="none"
        stroke="#1b1c20"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {THINGS.map(({ id, at, shade: [x, y, width], draw }) => (
        // The list below the drawing is the accessible way to the same texts.
        // biome-ignore lint/a11y/noStaticElementInteractions: see above
        <g
          key={id}
          onPointerEnter={() => onPick(id)}
          onPointerLeave={(event) => event.pointerType === "mouse" && onPick(null)}
          onClick={() => onPick(id)}
          className="cursor-pointer transition-opacity duration-300"
          style={{ opacity: active !== null && active !== id ? 0.3 : 1 }}
        >
          {width > 0 && <ellipse cx={x} cy={y} rx={width / 2} ry={7} fill="url(#desk-shade)" />}
          <g
            className="transition-[translate] duration-300"
            style={{ translate: active === id ? "0 -5px" : undefined }}
          >
            <g transform={at}>{draw}</g>
          </g>
        </g>
      ))}
    </svg>
  )
}
