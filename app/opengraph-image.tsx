import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "My Site";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Site";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A6E6E",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#FDFAF5",
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            {SITE_NAME}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#E2B24A",
              fontWeight: 500,
            }}
          >
            Built with Next.js 15
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
