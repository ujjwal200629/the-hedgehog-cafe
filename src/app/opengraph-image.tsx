import { ImageResponse } from "next/og";
import { businessConfig } from "@/data/business";

export const alt =
  "The Hedgehog Café — Literary café and coffee house in Sector 7-C, Chandigarh";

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
          justifyContent: "space-between",
          backgroundColor: "#F5F0E7",
          color: "#29231F",
          padding: "64px 72px",
          border: "14px solid #38291F",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(56,41,31,0.22)",
            paddingBottom: "22px",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#844C27",
              fontWeight: 600,
            }}
          >
            {businessConfig.wordmarkSubtitle}
          </span>
          <span
            style={{
              fontSize: 18,
              color: "#5A534B",
            }}
          >
            {businessConfig.hours.display}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 74,
              fontWeight: 600,
              color: "#38291F",
              lineHeight: 1.06,
            }}
          >
            {businessConfig.name}
          </span>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 36,
              fontStyle: "italic",
              color: "#844C27",
            }}
          >
            Where Every Cup Has a Story.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(56,41,31,0.22)",
            paddingTop: "22px",
            fontSize: 22,
            color: "#5A534B",
          }}
        >
          <span>{businessConfig.address.full}</span>
          <span style={{ color: "#38291F", fontWeight: 600 }}>
            {businessConfig.contact.phoneDisplay}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
