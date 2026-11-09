import { ImageResponse } from "next/og";

export const alt = "MONEY — Where traders meet.";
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
          background: "#121418",
          color: "#F4F1EA",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8 }}>MONEY</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#B7B2A8" }}>
            PRIVATE TRADING CLUB
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 76,
              lineHeight: 1,
              letterSpacing: -1.5,
            }}
          >
            Where traders meet.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
