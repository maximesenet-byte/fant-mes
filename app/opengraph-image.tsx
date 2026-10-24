import { ImageResponse } from "next/og";

export const alt = "Fantômes : débusque les abonnements que tu paies sans t'en servir";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "#F6F1E7", color: "#17203A", padding: 80 }}>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>Tu paies peut-être des abonnements que tu n'utilises plus.</div>
        <div style={{ marginTop: 40, fontSize: 44, color: "#E5532D", fontWeight: 700 }}>9 € par mois = 108 € par an</div>
      </div>
    ),
    size
  );
}
