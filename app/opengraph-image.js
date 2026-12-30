import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "VYOM — Jarvis-style AI assistant for Android and PC";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#050509",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 70,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", color: "#a5a5c2", fontSize: 26, letterSpacing: 6 }}>
            DUAL-BODY AI ASSISTANT
          </div>
          <div style={{ display: "flex", color: "#22d3ee", fontSize: 26 }}>CLOUDFLARE WORKERS INSIDE</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 230, fontWeight: 900, color: "#ffffff" }}>VYOM</div>
          <div
            style={{
              display: "flex",
              marginTop: 8,
              height: 12,
              width: 520,
              borderRadius: 99,
              background: "linear-gradient(90deg, #7c3aed, #d946ef, #22d3ee)",
            }}
          />
          <div style={{ display: "flex", marginTop: 34, fontSize: 46, color: "#e9d5ff" }}>
            Your personal JARVIS — for Android and PC
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 28, color: "#a5a5c2" }}>
            One soul. Two bodies. One secret code.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", color: "#d946ef", fontSize: 26 }}>SECRET-CODE PAIRING</div>
          <div style={{ display: "flex", color: "#a5a5c2", fontSize: 26 }}>BY KUSHAL · @Build_with_kushal</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
