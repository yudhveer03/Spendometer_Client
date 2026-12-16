import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Spendometer — Finance & Automobile Calculators for India";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #064e3b 0%, #0f172a 60%, #111827 100%)",
        color: "#f8fafc",
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "14px",
            background: "#10b981",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
            fontWeight: 800,
            color: "#052e16",
          }}
        >
          S
        </div>
        <span style={{ fontSize: "32px", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Spendometer
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
        <div
          style={{
            fontSize: "58px",
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
          }}
        >
          Smart Finance &amp; Auto Calculators Built for India
        </div>
        <div style={{ fontSize: "26px", color: "#cbd5e1", lineHeight: 1.4 }}>
          Car &amp; Bike EMI · SIP, FD &amp; RD · EV vs Petrol Total Cost · Fuel &amp; Running Costs
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(148, 163, 184, 0.25)",
          paddingTop: "24px",
          fontSize: "22px",
          color: "#6ee7b7",
        }}
      >
        <span>INR Lakh &amp; Crore Formatting</span>
        <span>100% Client-Side · Fast · Free</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
