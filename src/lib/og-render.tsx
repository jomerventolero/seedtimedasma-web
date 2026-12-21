import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

let cachedLogoDataUri: string | null = null;
let cachedBackdropDataUri: string | null = null;

async function getAssetDataUris() {
  if (!cachedLogoDataUri) {
    try {
      const logoBuffer = await fs.readFile(
        path.join(process.cwd(), "public", "logo", "shci-logo.png")
      );
      cachedLogoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;
    } catch {
      cachedLogoDataUri = "";
    }
  }

  if (!cachedBackdropDataUri) {
    try {
      const bgBuffer = await fs.readFile(
        path.join(process.cwd(), "public", "images", "our.jpg")
      );
      cachedBackdropDataUri = `data:image/jpeg;base64,${bgBuffer.toString("base64")}`;
    } catch {
      cachedBackdropDataUri = "";
    }
  }

  return {
    logoUri: cachedLogoDataUri,
    backdropUri: cachedBackdropDataUri,
  };
}

export async function renderSanctuaryOgImage({
  title = "Seedtime & Harvest Church International",
  eyebrow = "Dasmariñas, Cavite · Sunday Worship 10:00 AM",
}: {
  title?: string;
  eyebrow?: string;
}) {
  const { logoUri, backdropUri } = await getAssetDataUris();
  const cleanTitle = title.slice(0, 90);
  const cleanEyebrow = eyebrow.slice(0, 72);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#12100E",
          color: "#F7F3EC",
          padding: "56px 64px",
          overflow: "hidden",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Sanctuary Photograph Backdrop */}
        {backdropUri ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={backdropUri}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "1200px",
              height: "630px",
              objectFit: "cover",
              opacity: 0.28,
            }}
          />
        ) : null}

        {/* Warm Sanctuary Dark Gradient & Harvest Glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(135deg, rgba(18,16,14,0.95) 0%, rgba(18,16,14,0.78) 55%, rgba(200,106,43,0.32) 100%)",
          }}
        />

        {/* Subtle Architectural Border Frame */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            left: "24px",
            right: "24px",
            bottom: "24px",
            border: "1px solid rgba(226,162,94,0.24)",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Top Brand Row */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            {logoUri ? (
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "9999px",
                  backgroundColor: "#FAF7F2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "4px",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoUri}
                  alt="SHCI"
                  style={{
                    width: "56px",
                    height: "56px",
                    objectFit: "contain",
                  }}
                />
              </div>
            ) : null}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#F7F3EC",
                  letterSpacing: "-0.01em",
                }}
              >
                Seedtime &amp; Harvest
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#E2A25E",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  fontFamily: "sans-serif",
                  marginTop: "3px",
                }}
              >
                Church International
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(255,255,255,0.06)",
              fontSize: "14px",
              fontFamily: "sans-serif",
              color: "#E2A25E",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {cleanEyebrow}
          </div>
        </div>

        {/* Main Editorial Headline */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: cleanTitle.length > 48 ? "56px" : "66px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: "#FAF7F2",
              display: "flex",
            }}
          >
            {cleanTitle}
          </div>
          <div
            style={{
              fontSize: "24px",
              fontStyle: "italic",
              color: "#E2A25E",
              display: "flex",
            }}
          >
            Making Jesus Known, One Life at a Time
          </div>
        </div>

        {/* Bottom Sanctuary Strip */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "22px",
            fontFamily: "sans-serif",
            fontSize: "16px",
            color: "#B5ACA0",
          }}
        >
          <span style={{ display: "flex" }}>
            BLK F15 Lot 1, Brgy. San Nicolas II, Dasmariñas, Cavite
          </span>
          <span
            style={{
              display: "flex",
              color: "#FAF7F2",
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            SUN 10:00 AM · WED 7:00 PM · FRI 6:00 PM
          </span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
