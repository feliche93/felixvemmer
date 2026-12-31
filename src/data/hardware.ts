/** `public/products/<id>.webp` is the picture, 760 by 570. */
export type HardwareItem = {
  id: string
  name: string
  what: string
  text?: string
  /** Product number on amazon.de. `label` says so when it is not the exact product I have. */
  amazon?: { asin: string; label?: string }
  links?: { href: string; label: string }[]
}

const AMAZON_TAG = "felixvemmerpersonalblog-21"

export function amazonUrl(asin: string) {
  return `https://www.amazon.de/dp/${asin}?tag=${AMAZON_TAG}&language=en_GB`
}

/** Things with an `id` that `desk.tsx` draws. */
export const onDesk: HardwareItem[] = [
  {
    id: "mac",
    name: "Mac Studio",
    what: "M5 Max, 128 GB",
    text: "My main computer. It is always on, so my coding agents can keep working.",
    amazon: { asin: "B0HGS3C159", label: "The 36 GB version on Amazon" },
  },
  {
    id: "monitor",
    name: "Dell UltraSharp U4021QW",
    what: "40-inch monitor",
    text: "Fits three windows side by side, so it is perfect for web development. A friend recommended it.",
    amazon: { asin: "B0CXDRPKGJ", label: "Its successor on Amazon" },
  },
  {
    id: "keypad",
    name: "Logitech MX Creative Keypad",
    what: "Nine keys with screens",
    text: "Every key is one of my coding agents, drawn as a pixel pet. I see who is working and who is waiting for me, and a press opens that session. I wrote the plugin for it.",
    amazon: { asin: "B0H8NLDXBN" },
  },
  {
    id: "keyboard",
    name: "Apple Magic Keyboard",
    what: "With Touch ID",
    text: "I like the Mac typing feel, the battery lasts for ages, and Touch ID replaces most passwords.",
    amazon: { asin: "B0DL6WQ554" },
  },
  {
    id: "mouse",
    name: "Logitech MX Master 3S",
    what: "Mouse",
    text: "Feels great in the hand and is tuned for Mac gestures such as Mission Control.",
    amazon: { asin: "B0FHHV6YR5" },
  },
  {
    id: "kvm",
    name: "JetKVM",
    what: "Remote control for the Mac Studio",
    text: "Puts the Mac Studio's screen on my laptop when I'm away from the desk. I use it with BlitzKVM, an open-source Mac app.",
    links: [
      { href: "https://jetkvm.com", label: "jetkvm.com" },
      { href: "https://github.com/wottpal/blitzkvm", label: "BlitzKVM on GitHub" },
    ],
  },
  {
    id: "tidbyt",
    name: "Tidbyt",
    what: "Pixel display",
    text: "64 by 32 pixels in a wooden box. I draw my own tiles for it.",
    links: [{ href: "https://tidbyt.com", label: "tidbyt.com" }],
  },
  {
    id: "mic",
    name: "Blue Yeti",
    what: "USB microphone",
    text: "For calls and recordings.",
    amazon: { asin: "B002VA464S" },
  },
  {
    id: "lightbar",
    name: "Xiaomi monitor light bar",
    what: "Light for late evenings",
    text: "No reflections on the screen, and a wireless knob for warmth and brightness. It only just fits a monitor this big.",
    amazon: { asin: "B08W2C5W59" },
  },
  {
    id: "laptop",
    name: "MacBook Pro",
    what: "Laptop",
    text: "For everywhere that isn't the desk.",
    amazon: { asin: "B0HPGP1WKQ", label: "The current one on Amazon" },
  },
]

export const around: HardwareItem[] = [
  {
    id: "airpods",
    name: "AirPods Pro",
    what: "Headphones",
    amazon: { asin: "B0FQF32239", label: "The current ones on Amazon" },
  },
  {
    id: "watch",
    name: "Apple Watch",
    what: "Watch",
    amazon: { asin: "B0HJ9VSTQT", label: "The current one on Amazon" },
  },
  {
    id: "charger",
    name: "Anker 3-in-1 Cube",
    what: "Travel charger",
    amazon: { asin: "B0BMLRKK4B" },
  },
  {
    id: "chair",
    name: "Sedus se:do Pro Light",
    what: "Chair, same as at my old N26 office",
    amazon: { asin: "B085GNPT98" },
  },
  {
    id: "desk",
    name: "Sanodesk Basic Line",
    what: "Standing desk",
    amazon: { asin: "B0F9NXFF48", label: "A similar one on Amazon" },
  },
]

export const software = [
  { name: "T3 Code", text: "app for coding agents" },
  { name: "Claude Code", text: "coding agent" },
  { name: "Ghostty", text: "terminal" },
  { name: "Raycast", text: "launcher and shortcuts" },
  { name: "superwhisper", text: "dictation" },
  { name: "CleanShot X", text: "screenshots and recordings" },
  { name: "Linear", text: "issues" },
  { name: "Things", text: "to-dos" },
  { name: "Beeper", text: "all chats in one app" },
  { name: "1Password", text: "passwords" },
  { name: "Tailscale", text: "connects my machines" },
]

export const siteStack = [
  "TanStack Start",
  "React",
  "Tailwind CSS",
  "MDX",
  "Better Auth",
  "Drizzle",
  "Postgres",
  "Coolify on my own server",
]
