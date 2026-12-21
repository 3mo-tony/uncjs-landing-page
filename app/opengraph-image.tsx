import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = siteConfig.fullTitle;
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
          padding: "64px",
          backgroundColor: "#0A1E30",
          backgroundImage:
            "linear-gradient(#1E42668C 1px, transparent 1px), linear-gradient(90deg, #1E42668C 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#EAF2FA",
          fontFamily: "ui-monospace, monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              border: "2px solid #1E4266",
              backgroundColor: "#0F2942",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FF6B4A",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            {"{u}"}
          </div>
          <span style={{ fontSize: "36px", fontWeight: 700 }}>unc.js</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            <span>Forge production-ready</span>
            <span style={{ color: "#FF6B4A" }}>backends in seconds.</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#8FB4D9",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Scaffold Express apps, wire your ORM, generate full CRUD modules in
            one command.
          </div>
        </div>

        <div style={{ fontSize: "20px", color: "#4A6B8A" }}>
          CLI for Node backends · Express · Mongoose · Prisma · Sequelize
        </div>
      </div>
    ),
    { ...size }
  );
}
