import { ImageResponse } from "next/og";
import { copy } from "@/lib/copy";
import { brand } from "@/lib/site";

export const alt = copy.fr.meta.homeTitle;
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
          background: "#0d0d0d",
          color: "#f4f2ee",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6 }}>{brand.toUpperCase()}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 18, letterSpacing: 4, color: "#a88a5c" }}>CLUB PRIVÉ</div>
          <div
            style={{
              marginTop: 18,
              fontSize: 58,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              maxWidth: 980,
            }}
          >
            {copy.fr.hero.title.join(" ")}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
