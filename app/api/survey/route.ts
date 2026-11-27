import { NextResponse } from "next/server";
import { surveyDb } from "@/lib/supabase";
import { validAnswers } from "@/lib/survey";

// Stores one anonymous survey response. No personal data: only the fixed answer codes.
// `website` is a honeypot field that people never see; bots that fill it are dropped quietly.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad request" }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website !== "") return NextResponse.json({ ok: true });

  const answers = validAnswers(body.answers);
  if (!answers) return NextResponse.json({ ok: false, error: "invalid answers" }, { status: 400 });
  const source = body.source === "popup" ? "popup" : "page";

  const db = surveyDb();
  if (!db) return NextResponse.json({ ok: false, error: "not configured" }, { status: 503 });
  const { error } = await db.from("hp_survey_responses").insert({ source, ...answers });
  if (error) return NextResponse.json({ ok: false, error: "save failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
