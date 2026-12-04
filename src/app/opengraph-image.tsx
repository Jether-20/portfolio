import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

// Build-time Open Graph image (1200x630) for LinkedIn, Facebook, and other link
// previews. Next.js also uses it for twitter:image. Colors match globals.css.
export const alt = `${site.name} — ${site.role}. ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(
    join(process.cwd(), "public/images/jether-portrait-cutout.png"),
  );
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#14161A",
          color: "#F4F5F7",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> only */}
        <img
          src={portraitSrc}
          alt=""
          width={560}
          height={560}
          style={{ position: "absolute", right: 20, bottom: 0 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
            width: 720,
            height: "100%",
          }}
        >
          <div style={{ fontSize: 30, color: "#FF6B6F", letterSpacing: 4, textTransform: "uppercase" }}>
            {site.role}
          </div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, marginTop: 16 }}>
            {site.name}
          </div>
          <div style={{ width: 66, height: 4, background: "#E5484D", marginTop: 32 }} />
          <div style={{ fontSize: 30, color: "#C4C9D1", marginTop: 32, lineHeight: 1.4 }}>
            {site.tagline}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
