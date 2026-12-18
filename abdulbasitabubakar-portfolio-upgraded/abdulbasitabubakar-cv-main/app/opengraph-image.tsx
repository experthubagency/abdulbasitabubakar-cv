import { ImageResponse } from "next/og";

export const alt = "Abdulbasit Abubakar — Digital Brand Designer & Resume Strategist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0B0D0F",
          color: "#F5F3EE",
          border: "1px solid #23272C",
        }}
      >
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 14, color: "#C8A45D", fontSize: 18, letterSpacing: 4 }}>
          <span style={{ width: 42, height: 1, backgroundColor: "#C8A45D" }} />
          <span>INDEPENDENT DESIGN &amp; CAREER PRACTICE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "serif", fontSize: 76, lineHeight: 1.02, letterSpacing: -2 }}>
            <span>Digital storefronts.</span>
            <span>Career stories that matter.</span>
          </div>
          <div style={{ display: "flex", color: "#9A9DA0", fontSize: 23 }}>
            <span>Abdulbasit Abubakar · Working worldwide</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", color: "#C8A45D", fontSize: 16, letterSpacing: 3 }}>
          <span>ABDULBASITABUBAKAR.CV</span>
          <span>01 — 02</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
