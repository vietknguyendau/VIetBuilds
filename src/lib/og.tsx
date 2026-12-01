import { ImageResponse } from "next/og";
import { brand } from "@/content/business";

export const ogSize = { width: 1200, height: 630 };

/** One social-preview template in the brand colors, shared by every page. */
export function ogImage({ kicker, title, footer }: { kicker: string; title: string; footer?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background: "#12271B",
          color: "#EEF0E4",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 700 }}>
          <span>Viet</span>
          <span style={{ color: "#F2B33D", margin: "0 12px" }}>/</span>
          <span style={{ color: "#A3B5A2" }}>builds</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#F2B33D", marginBottom: 22 }}>{kicker}</div>
          <div style={{ fontSize: title.length > 60 ? 58 : 70, fontWeight: 700, lineHeight: 1.06, letterSpacing: -1.5, maxWidth: 1000 }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#A3B5A2" }}>
          <span>{footer ?? brand.tagline}</span>
          <span>Minneapolis · Twin Cities</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
