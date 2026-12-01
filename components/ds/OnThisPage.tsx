import { tocFromBody } from "@/lib/toc";

// Jump list of the guide's sections. Only on guides long enough to need one.
export function OnThisPage({ body }: { body: string }) {
  const items = tocFromBody(body);
  if (items.length < 4) return null;
  return (
    <nav aria-labelledby="hp-toc-title" className="hp-toc">
      <div id="hp-toc-title" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 16, color: "var(--ink)" }}>On this page</div>
      <ol>
        {items.map((it) => (
          <li key={it.id}><a href={`#${it.id}`}>{it.text}</a></li>
        ))}
      </ol>
    </nav>
  );
}
