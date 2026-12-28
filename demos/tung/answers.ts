// Tung's prepared answers. Each says plainly what the real app would do and that this is a demo.
import { drafts, news, plan, outreach, type Draft } from "./data"
import type { Doc } from "@convex/_generated/dataModel"

export type Answer = { text: string; draft?: Draft; choices?: string[] }

export function answer(said: string, b: Doc<"brands"> | undefined): Answer {
  const t = said.toLowerCase(), name = b?.name ?? "your business"
  const mine = <T extends { brandId: string }>(l: T[]) => l.filter((x) => x.brandId === b?._id)
  const sample = (kind: Draft["kind"]) => mine(drafts).find((d) => d.kind === kind)
  const has = (...words: string[]) => words.some((w) => new RegExp(`\\b${w}`).test(t))

  const video = (): Answer => {
    const d = sample("video")
    return {
      text: `In the real app I would now write a short script for **${name}**, show it to you, and make the video after your OK.\n\nThis is a demo with sample data, so nothing new is made.${d ? " Here is one of the sample videos, so you can see what comes out:" : ""}`,
      draft: d, choices: [`Make a carousel for ${name}`, "What is planned this week?"],
    }
  }
  const carousel = (): Answer => {
    const d = sample("carousel")
    return {
      text: `In the real app I would design the slides in the looks you hearted under Templates, write the caption, and put it in Posts for your OK.\n\nThis is a demo with sample data, so nothing new is made.${d ? " Here is one from the sample posts:" : ""}`,
      draft: d, choices: [`Make a video ad for ${name}`, "What is planned this week?"],
    }
  }
  if (/^(make|create|try|write)\b.*\b(video|reel)/.test(t) || has("surprise")) return video()
  if (has("carousel", "slide")) return carousel()
  if (has("email", "newsletter", "outreach", "creator", "people to", "write to")) {
    const mails = mine(outreach).filter((o) => o.status === "review")
    return {
      text: `In the real app I look for newsletters, creators and communities that fit **${name}** and write a first email to each. You read it, change it and press Send. Nothing is sent by itself.\n\n${mails.length ? `There ${mails.length === 1 ? "is 1 sample email" : `are ${mails.length} sample emails`} for ${name} under Apps, Emails:\n${mails.map((m) => `• ${m.toName}: “${m.subject}”`).join("\n")}` : "This is a demo with sample data, so no new emails are written here."}`,
      choices: [`Make a video ad for ${name}`, "What can you do?"],
    }
  }
  if (has("plan", "week", "calendar", "schedule")) {
    const next = mine(plan).filter((p) => p.status === "planned").sort((a, z) => a.day - z.day).slice(0, 4)
    const day = (d: number) => new Date(d + 12 * 3_600_000).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
    return {
      text: next.length ? `Here is what the sample plan for **${name}** says next:\n\n${next.map((p) => `• ${day(p.day)}: ${p.kind === "video_ad" ? "video" : "carousel"}, “${p.topic}”`).join("\n")}\n\nIn the real app I make each one the day before and it waits in Posts for your OK. You can skip any of them in the Calendar.`
        : `Nothing is planned for **${name}** in this demo. In the real app I would fill the next 7 days, with one line on why for each post.`,
      choices: ["What's trending?", `Make a video ad for ${name}`],
    }
  }
  if (has("trend", "viral", "idea")) {
    const ideas = mine(news).filter((x) => !x.used).slice(0, 2)
    return {
      text: `${ideas.length ? `Two sample ideas for **${name}**:\n\n${ideas.map((x) => `• **${x.title}.** ${x.angle}`).join("\n")}` : `There are no sample ideas for **${name}**.`}\n\nIn the real app I check your website and what is trending every morning, and only keep what fits you. The rest of the ideas are in Posts, under Recommended.`,
      choices: [`Make a video ad for ${name}`, "What is planned this week?"],
    }
  }
  if (has("video", "reel", "clip", "post")) return video()
  if (/what (can|do) you|who are you|how (do|does)|\bhelp\b/.test(t) || /^(hi|hello|hey|namaste)\b/.test(t)) return {
    text: `I'm Tung, a marketing intern. I can:\n\n• read your website and fill in the brand kit\n• make videos and carousels, with captions\n• plan your week and put approved posts on the calendar\n• keep a series going, like one post every Friday\n• find people to email and write the first message\n\nNothing goes out until you approve it. This is a demo with sample data, so here I only show you around.`,
    choices: [`Make a video ad for ${name}`, "What is planned this week?", "What's trending?"],
  }
  return {
    text: `This is a demo with sample data. In the real app I would read the brand kit of **${name}** first, then do it or ask you one short question.\n\nFor prices, or to use me for your own business, ask Traction Labs on this website.`,
    choices: [`Make a video ad for ${name}`, "What is planned this week?", "What can you do?"],
  }
}
