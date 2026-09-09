import type { Metadata } from "next";
export const site = {
  name: "Evelyn Oviangbede",
  url: "https://evelyn-oviangbede.sunset-glade-2281.chatgpt.site",
  email: "oviangbedeevelyn@gmail.com",
  linkedin: "https://www.linkedin.com/in/evelynovi/",
  github: "https://github.com/EvelynOvi",
  description: "Software engineer working with .NET, Azure, and distributed systems. Explore Evelyn Oviangbede's work, experience, and academic interests.",
};
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: `${site.url}${path}`, siteName: site.name, type: "website", locale: "en_NG", images: [{ url: `${site.url}/social.png`, width: 1200, height: 630, alt: "Evelyn Oviangbede. Software Engineer. .NET, Azure, and distributed systems." }] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [`${site.url}/social.png`] },
  };
}
