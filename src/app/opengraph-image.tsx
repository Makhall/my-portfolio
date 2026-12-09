import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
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
          background: "#07090F",
          color: "#F2F5FC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-120px",
            width: "520px",
            height: "520px",
            borderRadius: "999px",
            background: "radial-gradient(circle, rgba(124,158,255,0.28), transparent 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "-80px",
            bottom: "-180px",
            width: "440px",
            height: "440px",
            borderRadius: "999px",
            background: "radial-gradient(circle, rgba(94,234,212,0.16), transparent 65%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #A5B8FF, #5EEAD4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#071018",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: "24px", fontWeight: 600 }}>{site.wordmark}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "78px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-3px",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              marginTop: "18px",
              fontSize: "28px",
              color: "#A5B8FF",
              fontWeight: 500,
            }}
          >
            {site.role}
          </div>
          <div
            style={{
              marginTop: "22px",
              maxWidth: "860px",
              fontSize: "26px",
              lineHeight: 1.35,
              color: "#98A2B3",
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#7A8597",
            fontSize: "18px",
          }}
        >
          <span>{new URL(site.url).host}</span>
          <span>Data cleaning · ETL · Dashboards</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
