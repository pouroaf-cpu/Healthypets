import Image from "next/image";
import Link from "next/link";
import { getImage } from "@/lib/images";
import { AuthorByline } from "./AuthorByline";
import { HPIcon } from "./Icons";

// Guide page header: the guide's photo fills the band behind the title, under a dark ink
// overlay so the white title always reads. Falls back to a plain ink band with no photo.
export function GuideHero({
  title,
  territory,
  territoryLabel,
  imageId,
  author,
  date,
  maxWidth = 760,
  eyebrow = true,
}: {
  title: string;
  territory: string;
  territoryLabel: string;
  imageId?: string;
  author: string;
  date?: string;
  maxWidth?: number;
  eyebrow?: boolean;
}) {
  const img = imageId ? getImage(imageId) : undefined;
  return (
    <section className="hp-guide-hero" style={{ position: "relative", overflow: "hidden", background: "var(--ink)", minHeight: "clamp(340px, 40vw, 480px)", display: "flex", alignItems: "flex-end" }}>
      {img && (
        <Image src={img.src} alt="" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 40%" }} />
      )}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,29,40,0.45) 0%, rgba(20,29,40,0.62) 45%, rgba(20,29,40,0.88) 100%)" }} />
      <div style={{ position: "relative", width: "100%", maxWidth, margin: "0 auto", padding: "clamp(40px,6vw,72px) 20px clamp(28px,4vw,44px)", color: "#fff" }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, marginBottom: 14, flexWrap: "wrap", color: "rgba(255,255,255,0.85)" }}>
          <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>Home</Link>
          <HPIcon name="arrowRight" size={13} color="rgba(255,255,255,0.7)" />
          <Link href={`/${territory}`} style={{ color: "#fff", textDecoration: "none" }}>{territoryLabel}</Link>
        </div>
        {eyebrow && (
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 12.5, letterSpacing: ".08em", textTransform: "uppercase", color: "#F4D9B0", marginBottom: 10 }}>{territoryLabel}</div>
        )}
        <h1 style={{ margin: "0 0 18px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(2rem, 1.4rem + 2.8vw, 3.1rem)", lineHeight: 1.1, letterSpacing: "-0.02em", color: "#fff", textWrap: "balance", textShadow: "0 1px 12px rgba(0,0,0,0.25)" }}>{title}</h1>
        <AuthorByline author={author} role="Healthy Pets" date={date} onDark />
      </div>
    </section>
  );
}
