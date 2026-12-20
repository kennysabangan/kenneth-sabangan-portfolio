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
          background: "#fbfaf7",
          color: "#1c1a17",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#865700",
              color: "#fbfaf7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            KS
          </div>
          <div style={{ fontSize: 28, color: "#5e5a53" }}>{site.url.replace("https://", "")}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 400, letterSpacing: -3, fontFamily: "serif" }}>{site.name}</div>
          <div style={{ fontSize: 38, marginTop: 16, color: "#1c1a17" }}>{site.role}</div>
          <div style={{ fontSize: 32, marginTop: 8, color: "#5e5a53" }}>{`Founder of ${site.company}`}</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 26 }}>
          {["AI agents", "Chatbots", "SaaS MVPs", "Websites"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 6,
                border: "1px solid #dcd8cf",
                background: "#f1efea",
                color: "#1c1a17",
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
