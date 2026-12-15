import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
        fontSize: 28,
        letterSpacing: -2,
      }}
    >
      AA
    </div>,
    size,
  );
}
