import Image from "next/image";
import Link from "next/link";
import { getImage } from "@/lib/images";

// Link card with the guide's photo behind it: dark gradient from the bottom, white title on
// top. Used for related guides and the homepage "More quick guides" grid.
export function PhotoLinkCard({ href, title, imageId, kicker, sizes = "(max-width: 720px) 100vw, 360px", aspect = "4 / 3" }: {
  href: string;
  title: string;
  imageId?: string;
  kicker?: string;
  sizes?: string;
  aspect?: string;
}) {
  const img = imageId ? getImage(imageId) : undefined;
  return (
    <Link href={href} className="hp-photo-card" style={{ position: "relative", display: "flex", alignItems: "flex-end", aspectRatio: aspect, borderRadius: "var(--radius-lg)", overflow: "hidden", background: "var(--ink)", textDecoration: "none", boxShadow: "var(--shadow-sm)" }}>
      {img && <Image src={img.src} alt="" fill sizes={sizes} className="hp-photo-card-img" style={{ objectFit: "cover" }} />}
      <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,29,40,0) 30%, rgba(20,29,40,0.55) 62%, rgba(20,29,40,0.9) 100%)" }} />
      <span style={{ position: "relative", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 4 }}>
        {kicker && <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11.5, letterSpacing: ".07em", textTransform: "uppercase", color: "#F4D9B0" }}>{kicker}</span>}
        <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 16.5, lineHeight: 1.3, color: "#fff", textWrap: "pretty" }}>{title}</span>
      </span>
    </Link>
  );
}
