"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SURVEY_PATH } from "@/lib/survey";
import { DONE_KEY, SurveyForm } from "./SurveyForm";

// Small corner card inviting readers to the flea and worm survey. Non-modal: the page stays usable.
// Shows once per visit, only after the reader has scrolled 60% of the page (no timer: a card
// that pops up while someone is still reading the top pick covers the buttons they came for). Never again after an answer is
// saved, and not for 30 days after "No thanks". Every storage call is guarded: if storage is
// blocked the card just behaves as a fresh visit.

const DISMISS_KEY = "hp_survey_dismissed";
const SEEN_KEY = "hp_survey_seen"; // sessionStorage: one showing per visit
const QUIET_DAYS = 30;
const SKIP = [SURVEY_PATH, "/privacy", "/contact"];

const get = (s: () => Storage, k: string) => { try { return s().getItem(k); } catch { return null; } };
const set = (s: () => Storage, k: string, v: string) => { try { s().setItem(k, v); } catch { /* blocked */ } };
const local = () => localStorage;
const session = () => sessionStorage;

export function SurveyPopup() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (SKIP.includes(path)) return;
    if (get(local, DONE_KEY) || get(session, SEEN_KEY)) return;
    const dismissed = Number(get(local, DISMISS_KEY) || 0);
    if (dismissed && Date.now() - dismissed < QUIET_DAYS * 864e5) return;

    let fired = false;
    const show = () => {
      if (fired) return;
      fired = true;
      set(session, SEEN_KEY, "1");
      setOpen(true);
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.6) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() { window.removeEventListener("scroll", onScroll); }
    return cleanup;
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") dismiss(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    set(local, DISMISS_KEY, String(Date.now()));
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="hp-survey-title" className="hp-survey-pop"
      style={{
        position: "fixed", right: 16, bottom: 16, zIndex: 60, width: "min(380px, calc(100vw - 32px))",
        background: "var(--white)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)",
        boxShadow: "0 16px 40px rgba(11,46,30,0.22)", padding: "18px 18px 16px",
      }}>
      <button type="button" onClick={dismiss} aria-label="Close survey"
        style={{ position: "absolute", top: 6, right: 6, width: 40, height: 40, border: "none", background: "none", cursor: "pointer", fontSize: 22, lineHeight: 1, color: "var(--ink-muted)" }}>
        ×
      </button>
      {!started ? (
        <div style={{ paddingRight: 28 }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)", marginBottom: 6 }}>Quick survey</div>
          <p id="hp-survey-title" style={{ margin: "0 0 6px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 18, lineHeight: 1.3, color: "var(--ink)" }}>
            How do you handle fleas and worms?
          </p>
          <p style={{ margin: "0 0 14px", fontSize: 14.5, lineHeight: 1.55, color: "var(--ink-soft)" }}>
            7 tap-to-answer questions for NZ pet owners. About a minute, and anonymous. We publish the results for everyone.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button type="button" onClick={() => setStarted(true)}
              style={{ minHeight: 44, padding: "10px 20px", border: "none", borderRadius: "var(--radius-pill)", background: "var(--green-primary)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
              Start
            </button>
            <button type="button" onClick={dismiss}
              style={{ minHeight: 44, padding: "10px 16px", border: "none", background: "none", color: "var(--ink-soft)", fontSize: 14.5, cursor: "pointer", textDecoration: "underline" }}>
              No thanks
            </button>
          </div>
        </div>
      ) : (
        <div style={{ paddingRight: 24 }}>
          <span id="hp-survey-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Flea and worm survey</span>
          <SurveyForm source="popup" compact />
        </div>
      )}
    </div>
  );
}
