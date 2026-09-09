import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#FAF8F5", color: "#232139", padding: "70px 80px", borderBottom: "18px solid #654889" }}><div style={{ display: "flex", color: "#654889", fontSize: 24, letterSpacing: 5 }}>SOFTWARE ENGINEER</div><div style={{ display: "flex", fontSize: 76, marginTop: 54, letterSpacing: -3 }}>Evelyn Oviangbede</div><div style={{ display: "flex", fontSize: 38, color: "#654889", marginTop: 24 }}>Thoughtful engineering. Dependable software.</div><div style={{ display: "flex", fontSize: 24, marginTop: "auto", color: "#68616F" }}>.NET · Azure · Distributed systems</div></div>, { width: 1200, height: 630 });
}
