import type { Metadata } from "next";
export const site = {
  name: "Evelyn Oviangbede",
  url: "https://www.evelynovi.com",
  email: "oviangbedeevelyn@gmail.com",
  linkedin: "https://www.linkedin.com/in/evelynovi/",
  github: "https://github.com/EvelynOvi",
  description: "Software engineer working with .NET, Azure, and distributed systems. Explore Evelyn Oviangbede's projects, professional experience, and technical skills.",
};
export function pageMetadata(title: string, description: string, path: string, imagePath = "/social.png"): Metadata {
  const image = { url: `${site.url}${imagePath}`, width: 1200, height: 630, type: "image/png", alt: `${site.name}. ${title}. .NET, Azure, and distributed systems.` };
  return { title, description, alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: `${site.url}${path}`, siteName: site.name, type: "website", locale: "en_NG", images: [image] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
