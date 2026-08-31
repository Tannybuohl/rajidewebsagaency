import { ImageResponse } from "next/og";

export const alt = "Raji Dewebs — Digital Design & Development Studio";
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
          background: "#F4F3EF",
          color: "#111111",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              background: "#C7FF3D",
              transform: "rotate(45deg)",
            }}
          />
          Raji Dewebs
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              lineHeight: 0.95,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              maxWidth: 920,
            }}
          >
            Digital experiences that move businesses forward.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#666666",
              maxWidth: 720,
            }}
          >
            Websites, products, and brands. Designed and built by one studio.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#666666",
          }}
        >
          <span>Design · Build · Grow</span>
          <span>Lagos · Worldwide</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
