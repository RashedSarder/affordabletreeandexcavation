import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";
import { site } from "@/content/site";

export const alt = "Affordable Tree Service & Excavation LLC, White House, TN";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public/brand/logo-lockup-white.png"), "base64");
const logoSrc = `data:image/png;base64,${logo}`;

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#37562c",
          color: "white",
          padding: 60,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={760} height={375} alt="" />
        <div
          style={{
            marginTop: 36,
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          <span>White House, TN</span>
          <span style={{ color: "#f0b429" }}>•</span>
          <span>{site.phone.display}</span>
        </div>
      </div>
    ),
    size,
  );
}
