// @ts-nocheck

// Author byline with avatar, name, role, and date.
// Defaults are deliberately the brand, not a person: Healthy Pets publishes team-authored
// content with no named author and no vet reviewer. A placeholder name here would ship an
// invented editor with an invented credential on a site whose whole pitch is not overclaiming.
export function AuthorByline({
  author = "The Healthy Pets Team",
  role = "Healthy Pets",
  date,
  avatar,
  readTime,
  onDark = false,
  style = {},
}) {
  const initials = (author || "HP").split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: "11px" }}>
        {avatar ? (
          <img src={avatar} alt={author} style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }} />
        ) : (
          <span style={{ width: "44px", height: "44px", borderRadius: "50%", flex: "none", background: "var(--green-primary)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "16px" }}>{initials}</span>
        )}
        <div style={{ lineHeight: 1.35 }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "15px", color: onDark ? "#fff" : "var(--ink)" }}>By {author}</div>
          <div style={{ fontSize: "13px", color: onDark ? "rgba(255,255,255,0.82)" : "var(--ink-muted)" }}>{role}{date ? ` · ${date}` : ""}{readTime ? ` · ${readTime}` : ""}</div>
        </div>
      </div>
    </div>
  );
}
