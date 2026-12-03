import { ImageResponse } from "next/og";

export const alt = "Amal Digital | Digital Marketer in Kannur";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#080812",
          color: "white",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #7C3AED, #3B82F6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            AD
          </div>
          <div style={{ fontSize: 28, color: "#CBD5E1" }}>Amal Digital</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 700, maxWidth: 980 }}>
            Turning Digital Marketing Into Measurable Growth.
          </div>
          <div style={{ fontSize: 30, color: "#A5B4FC", maxWidth: 900 }}>
            SEO, Meta Ads, and performance marketing for businesses in Kannur and Kerala.
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#E2E8F0" }}>
          <div style={{ border: "1px solid rgba(255,255,255,0.18)", borderRadius: 999, padding: "12px 22px" }}>
            SEO
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.18)", borderRadius: 999, padding: "12px 22px" }}>
            Meta Ads
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.18)", borderRadius: 999, padding: "12px 22px" }}>
            Performance Marketing
          </div>
        </div>
      </div>
    ),
    size
  );
}
