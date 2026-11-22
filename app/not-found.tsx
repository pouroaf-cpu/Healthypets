import Link from "next/link";
import type { Metadata } from "next";
import { TERRITORIES } from "@/lib/navigation";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="prose-content mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-heading text-3xl font-bold">We can&apos;t find that page</h1>
      <p>
        It may have moved, or the link has a typo. Try one of our topic pages, or{" "}
        <Link href="/guides">browse every guide</Link>.
      </p>
      <ul>
        {TERRITORIES.map((t) => (
          <li key={t.href}>
            <Link href={t.href}>{t.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
