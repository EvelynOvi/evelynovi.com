import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Read bundled assets at build time so social cards never depend on a font CDN.
const assets = Promise.all([
  readFile(join(process.cwd(), "app/fonts/lora/Lora-Regular.ttf")),
  readFile(join(process.cwd(), "app/fonts/dm-sans/DMSans-Regular.ttf")),
  readFile(join(process.cwd(), "public/evelyn-portrait.jpg")),
]);

export async function socialImage(project?: { name: string; organization: string }) {
  const [lora, dmSans, portrait] = await assets;

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#FAF8F5", color: "#232139", fontFamily: "DM Sans", padding: 52, gap: 48 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 672, padding: "12px 0" }}>
        <div style={{ display: "flex", color: "#654889", fontSize: 19, letterSpacing: 3 }}>EVELYN OVIANGBEDE · SOFTWARE ENGINEER</div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Lora", fontSize: 53, lineHeight: 1.16, letterSpacing: -2, marginTop: 56 }}>
          <div style={{ display: "flex" }}>{project ? project.name : "Thoughtful engineering."}</div>
          {!project && <div style={{ display: "flex", color: "#654889", marginTop: 10 }}>Dependable software.</div>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 23, lineHeight: 1.5, color: "#686171", marginTop: 28 }}>
          <div style={{ display: "flex" }}>{project ? `${project.organization} · Selected work` : "I build software that makes"}</div>
          {!project && <div style={{ display: "flex" }}>complex business workflows simpler.</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #E1DAE5", paddingTop: 22, marginTop: "auto", fontSize: 18 }}>
          <span style={{ color: "#654889" }}>{new URL(site.url).hostname.replace(/^www\./, "")}</span>
          <span style={{ color: "#686171" }}>.NET · Azure · Distributed systems</span>
        </div>
      </div>
      <div style={{ display: "flex", position: "relative", width: 376, height: 526, padding: "10px 16px 22px 0" }}>
        <div style={{ position: "absolute", top: 30, left: 18, width: 358, height: 496, background: "#EEE8F2", borderRadius: 22 }} />
        {/* ImageResponse embeds the original-colour photo without Next.js optimization. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${portrait.toString("base64")}`} alt="" width={358} height={494} style={{ objectFit: "cover", objectPosition: "center 30%", borderRadius: 18 }} />
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Lora", data: lora, weight: 400, style: "normal" },
        { name: "DM Sans", data: dmSans, weight: 400, style: "normal" },
      ],
    },
  );
}
