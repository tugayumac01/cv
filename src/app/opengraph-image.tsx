import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "center",
          padding: "64px",
          background: "linear-gradient(135deg, #050812 0%, #0b1530 45%, #102746 100%)",
          color: "#f7fbff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: "0.2em", opacity: 0.8 }}>FULL-STACK DEVELOPER</div>
        <div style={{ marginTop: 20, fontSize: 68, fontWeight: 700 }}>Hüseyin Tugay Umaç</div>
        <div style={{ marginTop: 16, fontSize: 30, opacity: 0.9 }}>Laravel, Web Systems, Automation</div>
      </div>
    ),
    {
      ...size,
    },
  );
}
