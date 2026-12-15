import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0B0D0F",
        border: "1px solid #23272C",
        color: "#C8A45D",
        fontFamily: "serif",
        fontSize: 82,
        letterSpacing: -6,
      }}
    >
      AA
    </div>,
    size,
  );
}
