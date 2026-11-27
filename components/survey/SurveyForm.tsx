"use client";

import { useState } from "react";
import { QUESTIONS, SURVEY_PATH, type Answers } from "@/lib/survey";

// One question at a time; tapping an answer moves on. Used on the survey page and in the popup.
// Marks the survey done in localStorage so the popup never asks again on this browser.

export const DONE_KEY = "hp_survey_done";

export function markSurveyDone() {
  try { localStorage.setItem(DONE_KEY, "1"); } catch { /* storage blocked: popup may ask again */ }
}

type State = "asking" | "sending" | "done" | "error";

export function SurveyForm({ source, compact = false, onDoneAction }: { source: "popup" | "page"; compact?: boolean; onDoneAction?: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [state, setState] = useState<State>("asking");
  const [website, setWebsite] = useState("");

  const q = QUESTIONS[step];
  const last = step === QUESTIONS.length - 1;

  async function send(final: Partial<Answers>) {
    setState("sending");
    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: final, source, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      markSurveyDone();
      setState("done");
      onDoneAction?.();
    } catch {
      setState("error");
    }
  }

  function pick(code: string) {
    const next = { ...answers, [q.key]: code };
    setAnswers(next);
    if (last) void send(next);
    else setStep(step + 1);
  }

  if (state === "done") {
    return (
      <div role="status" style={{ padding: compact ? "4px 0" : "8px 0" }}>
        <p style={{ margin: "0 0 6px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 18, color: "var(--green-dark)" }}>Thanks, that&apos;s saved.</p>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "var(--ink-soft)" }}>
          Results go up once {source === "popup" ? "enough people have answered" : "we have enough answers"}.{" "}
          {source === "popup" && <a href={SURVEY_PATH} style={{ color: "var(--green-dark)", textDecoration: "underline" }}>See the survey page</a>}
        </p>
      </div>
    );
  }

  const btn: React.CSSProperties = {
    display: "block", width: "100%", textAlign: "left", minHeight: 44, padding: "10px 14px",
    fontFamily: "var(--font-body)", fontSize: 15, color: "var(--ink)", background: "var(--white)",
    border: "1.5px solid var(--border-strong)", borderRadius: "var(--radius-md)", cursor: "pointer",
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} aria-busy={state === "sending"}>
      {/* Honeypot: hidden from people and screen readers. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website}
        onChange={(e) => setWebsite(e.target.value)} style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
        <legend style={{ padding: 0, marginBottom: 4, fontSize: 12.5, fontWeight: 600, color: "var(--ink-muted)" }}>
          Question {step + 1} of {QUESTIONS.length}
        </legend>
        <p style={{ margin: "0 0 12px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: compact ? 17 : 19, lineHeight: 1.3, color: "var(--ink)" }}>{q.text}</p>
        <div style={{ display: "grid", gap: 8, gridTemplateColumns: q.options.length > 8 ? "repeat(auto-fill, minmax(150px, 1fr))" : "1fr", maxHeight: compact ? 300 : undefined, overflowY: compact ? "auto" : undefined }}>
          {q.options.map((o) => (
            <button key={o.code} type="button" onClick={() => pick(o.code)} disabled={state === "sending"}
              aria-pressed={answers[q.key] === o.code}
              style={{ ...btn, ...(answers[q.key] === o.code ? { borderColor: "var(--green-primary)", background: "var(--green-light)" } : {}) }}>
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, minHeight: 24 }}>
        {step > 0 && state !== "sending" ? (
          <button type="button" onClick={() => setStep(step - 1)} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: 14, color: "var(--green-dark)", textDecoration: "underline" }}>
            Back
          </button>
        ) : <span />}
        <span style={{ fontSize: 12.5, color: "var(--ink-muted)" }}>
          {state === "sending" ? "Saving…" : "Anonymous. No email or name."}
        </span>
      </div>
      {state === "error" && (
        <p role="alert" style={{ margin: "8px 0 0", fontSize: 13.5, color: "var(--coral-dark)" }}>
          That didn&apos;t save. <button type="button" onClick={() => send(answers)} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit", color: "var(--green-dark)", textDecoration: "underline" }}>Try again</button>
        </p>
      )}
    </form>
  );
}
