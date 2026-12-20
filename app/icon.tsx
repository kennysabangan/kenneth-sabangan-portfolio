import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#865700",
          color: "#fbfaf7",
          borderRadius: 14,
          fontSize: 30,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        KS
      </div>
    ),
    size,
  );
}
