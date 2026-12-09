import { ImageResponse } from "next/og";

export const alt = "Milemaster Integrated Services: industrial solutions in fuel, lubrication and renewable energy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1a2e", color: "#edf1f6", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#d3241b", color: "#fff", fontSize: 48, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>M</div>
          <span style={{ fontSize: 40, fontWeight: 700 }}>Milemaster</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>Engineered</div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -3, color: "#d3241b" }}>for progress.</div>
        </div>
        <div style={{ fontSize: 24, color: "#8a9bb0" }}>Fuel · Lubrication · Renewable energy</div>
      </div>
    ),
    size,
  );
}
