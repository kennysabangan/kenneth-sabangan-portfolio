import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}, ${site.roleLine}`;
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
          padding: "72px 80px",
          background: "linear-gradient(135deg, #ffffff 0%, #eef2ff 100%)",
          color: "#0b1220",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#0b1220",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            KS
          </div>
          <div style={{ fontSize: 28, color: "#475569" }}>{site.url.replace("https://", "")}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 38, marginTop: 16, color: "#0b1220" }}>{site.role}</div>
          <div style={{ fontSize: 32, marginTop: 8, color: "#475569" }}>{`Founder of ${site.company}`}</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 26 }}>
          {["AI chatbots", "Automations", "Websites & funnels", "SaaS dashboards"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                background: "#2453ff",
                color: "#fff",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
