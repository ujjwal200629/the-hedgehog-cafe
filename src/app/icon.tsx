import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#38291F",
          color: "#F5F0E7",
          border: "1px solid #A66B43",
          borderRadius: "4px",
          fontFamily: "Georgia, serif",
          fontSize: 19,
          fontWeight: 600,
        }}
      >
        H
      </div>
    ),
    {
      ...size,
    }
  );
}
