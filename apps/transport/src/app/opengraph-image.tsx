import { ImageResponse } from "next/og";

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
          backgroundColor: "#0B1426",
          color: "#FAF8F3",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "44px", height: "4px", backgroundColor: "#1D4E89" }} />
          <div style={{ fontSize: 22, letterSpacing: "0.2em", color: "#8CB6E8" }}>
            APEX ROYALE TRANSPORT
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}>
            Reliable Transportation. Global Business Movement.
          </div>
          <div style={{ fontSize: 26, color: "#B8C0D0" }}>
            Heavy-Load Logistics • Oman Operations • Portugal & Spain
          </div>
        </div>
        <div style={{ fontSize: 20, color: "#B8C0D0" }}>A Division of Apex Royale Group</div>
      </div>
    ),
    size
  );
}

