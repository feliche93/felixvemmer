export type HardwareItem = { id: string; name: string; what: string; text: string; url?: string }

/** Things with an `id` that `desk.tsx` draws. */
export const onDesk: HardwareItem[] = [
  {
    id: "mac",
    name: "Mac Studio",
    what: "M5 Max, 128 GB",
    text: "My main computer. It is always on, so my coding agents can keep working.",
  },
  {
    id: "monitor",
    name: "Dell UltraSharp U4021QW",
    what: "40-inch monitor",
    text: "Fits three windows side by side, so it is perfect for web development. A friend recommended it.",
  },
  {
    id: "keypad",
    name: "Logitech MX Creative Keypad",
    what: "Nine keys with screens",
    text: "Every key is one of my coding agents, drawn as a pixel pet. I see who is working and who is waiting for me, and a press opens that session. I wrote the plugin for it.",
  },
  {
    id: "keyboard",
    name: "Apple Magic Keyboard",
    what: "With Touch ID",
    text: "I like the Mac typing feel, the battery lasts for ages, and Touch ID replaces most passwords.",
  },
  {
    id: "mouse",
    name: "Logitech MX Master 3S",
    what: "Mouse",
    text: "Feels great in the hand and is tuned for Mac gestures such as Mission Control.",
  },
  {
    id: "kvm",
    name: "JetKVM",
    what: "Remote control for the Mac Studio",
    text: "Puts the Mac Studio's screen on my laptop when I'm away from the desk. I use it with BlitzKVM, an open-source Mac app.",
    url: "https://github.com/wottpal/blitzkvm",
  },
  {
    id: "tidbyt",
    name: "Tidbyt",
    what: "Pixel display",
    text: "64 by 32 pixels in a wooden box. I draw my own tiles for it.",
  },
  {
    id: "mic",
    name: "Blue Yeti",
    what: "USB microphone",
    text: "For calls and recordings.",
  },
  {
    id: "lightbar",
    name: "Xiaomi monitor light bar",
    what: "Light for late evenings",
    text: "No reflections on the screen, and a wireless knob for warmth and brightness. It only just fits a monitor this big.",
  },
  {
    id: "laptop",
    name: "MacBook Pro",
    what: "Laptop",
    text: "For everywhere that isn't the desk.",
  },
]

export const around: HardwareItem[] = [
  { id: "airpods", name: "AirPods Pro", what: "Headphones", text: "" },
  { id: "watch", name: "Apple Watch", what: "Watch", text: "" },
  { id: "charger", name: "Anker 3-in-1 Cube", what: "Travel charger", text: "" },
  {
    id: "chair",
    name: "Sedus se:do Pro Light",
    what: "Chair, same as at my old N26 office",
    text: "",
  },
  { id: "desk", name: "Sanodesk Basic Line", what: "Standing desk", text: "" },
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
