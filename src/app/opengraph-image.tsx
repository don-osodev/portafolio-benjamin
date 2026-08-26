import { ImageResponse } from "next/og";
import { PERSONAL_INFO } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const alt = "Matías Guajardo Donoso — Frontend Developer";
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
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#2563eb", fontWeight: 600 }}>
          bdonoso.dev
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 64, fontWeight: 700 }}>
          {PERSONAL_INFO.fullName}
        </div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 34, color: "#a3a3a3" }}>
          {PERSONAL_INFO.title} — React, TypeScript, Next.js
        </div>
      </div>
    ),
    { ...size }
  );
}
