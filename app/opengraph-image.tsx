import { ImageResponse } from "next/og";

export const alt = "MONEY — Money is more than money.";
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
          background: "#12100E",
          color: "#F4EFE6",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 10 }}>MONEY</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 76,
              lineHeight: 0.95,
              letterSpacing: -1.5,
              maxWidth: 900,
            }}
          >
            Money is more than money.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 24,
              color: "#D5CBC0",
              maxWidth: 720,
            }}
          >
            A physical experience for couples.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
