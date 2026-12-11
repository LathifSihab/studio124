import { ImageResponse } from "next/og";

// Temporary typographic OG image. Production: cyclorama photo with the logo (IMPLEMENTATION.md § 9).
export const alt = "Studio 124 — studio photo & vidéo à Bruxelles";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#252525",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#bdbdbd" }}>
          STUDIO PHOTO & VIDÉO · SCHAERBEEK, BRUXELLES
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", fontSize: 200, fontWeight: 900, lineHeight: 1 }}>
          STUDIO <span style={{ color: "#E8AE43", marginLeft: 36 }}>124</span>
        </div>
        <div style={{ display: "flex", height: 16, width: "100%", background: "#E8AE43" }} />
      </div>
    ),
    size,
  );
}
