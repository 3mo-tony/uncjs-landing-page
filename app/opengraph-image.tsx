import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/Logo";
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
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <LogoMark width={154} height={72} />
          <span style={{ fontSize: "36px", fontWeight: 700 }}>.js</span>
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
            Scaffold Express, Fastify, or NestJS APIs with auth, and generate
            full CRUD modules in one command.
          </div>
        </div>

        <div style={{ fontSize: "20px", color: "#4A6B8A" }}>
          Mongoose · Prisma · Sequelize · JWT · Sessions · Passport
        </div>
      </div>
    ),
    { ...size }
  );
}
