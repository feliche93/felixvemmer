export type Project = {
  id: string
  name: string
  url: string
  /** What it does, in one line. */
  text: string
  /** The home page can wear this project's look (`data-skin` in app.css). */
  skin?: { intro: string }
}

export const projects: Project[] = [
  {
    id: "viral",
    name: "viral.app",
    url: "https://viral.app",
    text: "Brands use it to hire, track and pay UGC creators on TikTok, Instagram and YouTube.",
    skin: {
      intro:
        "Brands use it to hire, track and pay UGC creators. I'm the co-founder who builds the product.",
    },
  },
  {
    id: "backlinkgpt",
    name: "BacklinkGPT",
    url: "https://backlinkgpt.com",
    text: "Earns backlinks from the guides your customers find on Google and in AI answers.",
    skin: {
      intro:
        "It helps you earn backlinks from the guides your customers find on Google and in AI answers.",
    },
  },
  {
    id: "stornokabinen",
    name: "Stornokabinen",
    url: "https://stornokabinen-kreuzfahrt.de",
    text: "A free German marketplace where people pass on cruises they can't take.",
    skin: {
      intro:
        "A free marketplace where people pass on cruises they can't take, often below the original price.",
    },
  },
  {
    id: "giftideas",
    name: "Gift Ideas AI",
    url: "https://giftideasai.com",
    text: "Tell it who you're shopping for and it finds gift ideas in seconds. No signup.",
  },
  {
    id: "crafthub",
    name: "The Craft Hub",
    url: "https://thecrafthub.de",
    text: "Books craft workshops in Berlin, from open classes to team events.",
  },
  {
    id: "n8engine",
    name: "n8engine",
    url: "https://n8engine.com",
    text: "Community nodes, templates and creators for people who automate with n8n.",
  },
  {
    id: "pv",
    name: "PV-Anlagenrechner",
    url: "https://pvanlagenrechner.de",
    text: "Checks in a few minutes whether a ground-mounted solar plant pays off. In German.",
  },
]

export const openSource = [
  {
    name: "n8n-nodes-vercel-ai-sdk",
    url: "https://github.com/feliche93/n8n-nodes-vercel-ai-sdk",
    text: "The Vercel AI SDK as a node for n8n",
  },
  {
    name: "n8n-nodes-polar-sh",
    url: "https://github.com/feliche93/n8n-nodes-polar-sh",
    text: "Polar payments as a node for n8n",
  },
  {
    name: "gmail-r2-backup",
    url: "https://github.com/feliche93/gmail-r2-backup",
    text: "Backs up a Gmail account to Cloudflare R2",
  },
  {
    name: "hermes-my-inbox",
    url: "https://github.com/feliche93/hermes-my-inbox",
    text: "One inbox for everything your scheduled Hermes agents report",
  },
]
