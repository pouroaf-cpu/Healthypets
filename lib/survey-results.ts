import { surveyDb } from "@/lib/supabase";
import { QUESTIONS, type QuestionKey } from "@/lib/survey";

// Reads answer totals through the hp_survey_tally() function (counts only; rows can't be read).
export type Tally = { total: number; byQuestion: Record<QuestionKey, { code: string; label: string; n: number }[]> };

export async function surveyTally(): Promise<Tally | null> {
  const db = surveyDb();
  if (!db) return null;
  const { data, error } = await db.rpc("hp_survey_tally");
  if (error || !Array.isArray(data)) return null;
  const rows = data as { question: string; answer: string; n: number | string }[];
  const byQuestion = {} as Tally["byQuestion"];
  for (const q of QUESTIONS) {
    byQuestion[q.key] = q.options.map((o) => ({
      code: o.code,
      label: o.label,
      n: Number(rows.find((r) => r.question === q.key && r.answer === o.code)?.n ?? 0),
    }));
  }
  const total = byQuestion.pets.reduce((s, o) => s + o.n, 0);
  return { total, byQuestion };
}

export type SurveyRow = {
  answered_on: string; source: string; pets: string; flea_freq: string; worm_freq: string;
  combined: string; buy_where: string; spend_year: string; region: string;
};

export async function surveyRows(): Promise<SurveyRow[] | null> {
  const db = surveyDb();
  if (!db) return null;
  const { data, error } = await db.rpc("hp_survey_rows");
  return error || !Array.isArray(data) ? null : (data as SurveyRow[]);
}
