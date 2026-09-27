export type Lang = "en" | "tr";

export const SITE = {
  name: "Yusuf Sevindik",
  email: "yusufsevindik.work@outlook.com",
  url: "https://yusufsevindik.vercel.app",
} as const;

// Web mail compose link, for visitors whose computer has no default mail app.
export const outlookCompose = (subject: string) =>
  `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(SITE.email)}&subject=${encodeURIComponent(subject)}`;

export const SERVICES = [
  { id: "ai-automation", icon: "spark" },
  { id: "lead-management", icon: "users" },
  { id: "marketing-automation", icon: "megaphone" },
  { id: "process-automation", icon: "flow" },
] as const;
export type ServiceId = (typeof SERVICES)[number]["id"];

export const PROFILES = [
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yusuf-sevindik-667b5242b/",
    icon: "network",
  },
  {
    id: "upwork",
    name: "Upwork",
    href: "https://www.upwork.com/freelancers/~0109c025d4ea9af651",
    icon: "briefcase",
  },
  { id: "gumroad", name: "Gumroad", href: "https://yusufsevindik.gumroad.com", icon: "bag" },
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/yusufsevindik2005-code",
    icon: "code",
  },
  { id: "fiverr", name: "Fiverr", href: "https://www.fiverr.com/yusufsevindik1", icon: "tag" },
] as const;
export type ProfileId = (typeof PROFILES)[number]["id"];

export const PATHS: Record<Lang, string> = { en: "/", tr: "/tr" };
