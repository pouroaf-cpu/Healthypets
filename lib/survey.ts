// NZ pet owner flea and worm habits survey. One source of truth for questions and answer codes:
// the form, the API route, the results page and the CSV all read from here.
// Answer codes must match the CHECK constraints in db/hp_survey_responses.sql.

export const SURVEY_PATH = "/research/nz-pet-owner-flea-worm-survey-2027";
export const SURVEY_OPENED = "2026-11-28";
// Results stay hidden until this many people have answered, so a handful of answers can't be
// read as a finding.
export const RESULTS_MIN = 100;

export type Option = { code: string; label: string };
export type Question = { key: QuestionKey; text: string; hint?: string; options: Option[] };
export type QuestionKey = "pets" | "flea_freq" | "worm_freq" | "combined" | "buy_where" | "spend_year" | "region";

export const QUESTIONS: Question[] = [
  {
    key: "pets",
    text: "Which pets do you have?",
    options: [
      { code: "dog", label: "Dog(s)" },
      { code: "cat", label: "Cat(s)" },
      { code: "both", label: "Dogs and cats" },
    ],
  },
  {
    key: "flea_freq",
    text: "How often do you treat for fleas?",
    options: [
      { code: "monthly", label: "Every month" },
      { code: "every-3-months", label: "Every 3 months" },
      { code: "few-times-year", label: "A few times a year" },
      { code: "when-see-fleas", label: "Only when I see fleas" },
      { code: "never", label: "Never" },
      { code: "not-sure", label: "Not sure" },
    ],
  },
  {
    key: "worm_freq",
    text: "How often do you worm?",
    options: [
      { code: "monthly", label: "Every month" },
      { code: "every-3-months", label: "Every 3 months" },
      { code: "every-6-months", label: "Every 6 months" },
      { code: "yearly", label: "Once a year" },
      { code: "rarely-never", label: "Rarely or never" },
      { code: "not-sure", label: "Not sure" },
    ],
  },
  {
    key: "combined",
    text: "Do you use one product that covers both fleas and worms?",
    options: [
      { code: "yes", label: "Yes" },
      { code: "no", label: "No, separate products" },
      { code: "not-sure", label: "Not sure" },
    ],
  },
  {
    key: "buy_where",
    text: "Where do you usually buy flea and worm treatment?",
    options: [
      { code: "vet", label: "Vet clinic" },
      { code: "pet-shop", label: "Pet shop" },
      { code: "online", label: "Online" },
      { code: "supermarket", label: "Supermarket" },
      { code: "farm-store", label: "Farm or rural store" },
      { code: "other", label: "Somewhere else" },
    ],
  },
  {
    key: "spend_year",
    text: "Roughly what do you spend a year on flea and worm treatment, per pet?",
    options: [
      { code: "under-100", label: "Under $100" },
      { code: "100-199", label: "$100 to $199" },
      { code: "200-299", label: "$200 to $299" },
      { code: "300-plus", label: "$300 or more" },
      { code: "not-sure", label: "Not sure" },
    ],
  },
  {
    key: "region",
    text: "Which region do you live in?",
    options: [
      { code: "northland", label: "Northland" },
      { code: "auckland", label: "Auckland" },
      { code: "waikato", label: "Waikato" },
      { code: "bay-of-plenty", label: "Bay of Plenty" },
      { code: "gisborne", label: "Gisborne" },
      { code: "hawkes-bay", label: "Hawke's Bay" },
      { code: "taranaki", label: "Taranaki" },
      { code: "manawatu-whanganui", label: "Manawatū-Whanganui" },
      { code: "wellington", label: "Wellington" },
      { code: "tasman", label: "Tasman" },
      { code: "nelson", label: "Nelson" },
      { code: "marlborough", label: "Marlborough" },
      { code: "west-coast", label: "West Coast" },
      { code: "canterbury", label: "Canterbury" },
      { code: "otago", label: "Otago" },
      { code: "southland", label: "Southland" },
      { code: "outside-nz", label: "Outside New Zealand" },
      { code: "prefer-not", label: "Prefer not to say" },
    ],
  },
];

export type Answers = Record<QuestionKey, string>;

// Returns the cleaned answers, or null if any answer is missing or not one of the fixed codes.
export function validAnswers(input: unknown): Answers | null {
  if (!input || typeof input !== "object") return null;
  const src = input as Record<string, unknown>;
  const out = {} as Answers;
  for (const q of QUESTIONS) {
    const v = src[q.key];
    if (typeof v !== "string" || !q.options.some((o) => o.code === v)) return null;
    out[q.key] = v;
  }
  return out;
}

export const labelFor = (key: QuestionKey, code: string) =>
  QUESTIONS.find((q) => q.key === key)?.options.find((o) => o.code === code)?.label ?? code;
