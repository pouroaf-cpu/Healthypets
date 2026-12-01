import Image from "next/image";
import { getProductImage } from "@/lib/product-images";

// Row of retailer product photos for MDX, keyed by affiliate linkKey. Shows only the keys we
// have a photo for; renders nothing if none. Photos are the retailer's own listing images.
export function ProductPhotos({ keys }: { keys: string }) {
  const imgs = keys.split(",").map((k) => getProductImage(k.trim())).filter((i) => i !== undefined);
  if (!imgs.length) return null;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${imgs.length}, minmax(0, 220px))`, gap: 16, margin: "1.2rem 0 1.4rem" }}>
      {imgs.map((img) => (
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={440}
          height={440}
          sizes="(max-width: 560px) 45vw, 220px"
          loading="lazy"
          style={{ width: "100%", height: "auto", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-soft)", background: "#fff" }}
        />
      ))}
    </div>
  );
}
