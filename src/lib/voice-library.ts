// Voice library — curated catalog for /voices, the create-agent wizard and
// the Agent editor.
//
// Every voice is one of Uplift AI's native Pakistani Urdu voices, shown
// under a Pakistani first name (src/lib/callen-voices.ts). Uplift runs the
// call and speaks with the same voice, so what you preview is exactly what
// callers hear, and it all bills to the one Uplift account.
// Preview clips are synthesised by Uplift on first request and cached at
// the edge (GET /api/voices/:voice/preview).
// Catalogue: https://docs.upliftai.org/orator_voices

import { callenVoiceByUpliftId, callenVoiceByName } from "@/lib/callen-voices";

export type VoiceLanguage = "Urdu";
export type VoiceAccent = "Standard";
export type VoiceGender = "Male" | "Female";
export type VoiceAge = "Young adult" | "Adult" | "Middle aged";
export type VoiceCategory =
  | "Order Taking"
  | "Receptionist"
  | "Customer Service"
  | "Conversational";

export type Voice = {
  id: string;             // agents.voice_id, e.g. "uplift:helpdesk-agent"
  upliftId: string;       // Uplift voice id, e.g. "helpdesk-agent"
  name: string;           // Pakistani display name
  tagline: string;
  edgeVoice: string;      // source provider label (informational only)
  rate?: string;
  pitch?: string;
  language: VoiceLanguage;
  extraLanguages?: VoiceLanguage[];
  accent: VoiceAccent;
  gender: VoiceGender;
  age: VoiceAge;
  category: VoiceCategory;
  useCases: VoiceCategory[];
  sample: string;
  premium?: boolean;
  trending?: boolean;
  audioSrc: string;
};

// Sample lines the previews speak. Feminine / masculine first-person forms
// match the voice, the same rule the live agent follows.
const GREETING = "السلام علیکم! خوش آمدید۔ آج آپ کیا آرڈر کرنا چاہیں گے؟";
const DEAL = "جی بالکل، ایک لارج پیزا اور دو ڈرنکس۔ کیا آپ ہماری فیملی ڈیل بھی دیکھنا چاہیں گے؟";
const ADDRESS = "شکریہ! آپ کا ایڈریس کنفرم کر دیں، آپ کا آرڈر چالیس منٹ میں پہنچ جائے گا۔";
const TABLE = "جی ضرور، آج رات آٹھ بجے چار لوگوں کے لیے ٹیبل بک کر دوں؟";
const SORRY_F = "معذرت چاہتے ہیں، میں آپ کی شکایت مینیجر تک پہنچا دیتی ہوں۔";
const SORRY_M = "معذرت چاہتے ہیں، میں آپ کی شکایت مینیجر تک پہنچا دیتا ہوں۔";

type Entry = {
  upliftId: string;
  age: VoiceAge;
  useCases: VoiceCategory[]; // first one is the headline category
  sample: string;
  trending?: boolean;
};

// Customer-support friendly voices only: warm, clear, patient.
const CATALOG: Entry[] = [
  // Women
  { upliftId: "helpdesk-agent",  age: "Adult",       useCases: ["Customer Service", "Receptionist", "Order Taking"], sample: GREETING, trending: true },
  { upliftId: "paediatrician",   age: "Adult",       useCases: ["Customer Service", "Receptionist"],                 sample: SORRY_F,  trending: true },
  { upliftId: "news-reader",     age: "Adult",       useCases: ["Order Taking", "Customer Service"],                 sample: ADDRESS },
  { upliftId: "late-night-rj",   age: "Young adult", useCases: ["Conversational", "Order Taking"],                   sample: DEAL,     trending: true },
  { upliftId: "family-lawyer",   age: "Adult",       useCases: ["Receptionist", "Customer Service"],                 sample: TABLE },
  { upliftId: "female-narrator", age: "Adult",       useCases: ["Receptionist", "Order Taking"],                     sample: GREETING },
  // Men
  { upliftId: "broadband-support", age: "Adult",       useCases: ["Customer Service", "Receptionist"],               sample: SORRY_M,  trending: true },
  { upliftId: "diabetologist",     age: "Adult",       useCases: ["Customer Service", "Conversational"],             sample: ADDRESS },
  { upliftId: "senior-anchor",     age: "Middle aged", useCases: ["Receptionist", "Customer Service"],               sample: GREETING },
  { upliftId: "shopkeeper",        age: "Middle aged", useCases: ["Order Taking", "Conversational"],                 sample: DEAL,     trending: true },
  { upliftId: "podcast-host",      age: "Adult",       useCases: ["Conversational", "Order Taking"],                 sample: TABLE },
  { upliftId: "urdu-professor",    age: "Adult",       useCases: ["Receptionist", "Customer Service"],               sample: ADDRESS },
  { upliftId: "wholesale-trader",  age: "Middle aged", useCases: ["Order Taking", "Customer Service"],               sample: GREETING },
  { upliftId: "biryani-reviewer",  age: "Young adult", useCases: ["Order Taking", "Conversational"],                 sample: DEAL },
];

export const VOICES: Voice[] = CATALOG.map((e) => {
  const c = callenVoiceByUpliftId(e.upliftId);
  if (!c) throw new Error(`Voice ${e.upliftId} is missing from callen-voices.ts`);
  return {
    id: `uplift:${e.upliftId}`,
    upliftId: e.upliftId,
    name: c.name,
    tagline: c.style,
    edgeVoice: `Uplift AI · ${e.upliftId}`,
    language: "Urdu",
    accent: "Standard",
    gender: c.gender,
    age: e.age,
    category: e.useCases[0],
    useCases: e.useCases,
    sample: e.sample,
    trending: e.trending,
    audioSrc: `/api/voices/${e.upliftId}/preview`,
  };
});

export const DEFAULT_VOICE_ID = "uplift:helpdesk-agent";

// Agents saved before the switch to Uplift voices hold "soniox:<Voice>"
// ids (and some older ones a bare Uplift id). Each maps to the Uplift
// voice with the same Pakistani name, or failing that one of the same
// gender, so old agents keep a sensible voice.
const SONIOX_NAMES: Record<string, { name: string; gender: VoiceGender }> = {
  Maya: { name: "Ayesha", gender: "Female" }, Nina: { name: "Hira", gender: "Female" },
  Grace: { name: "Amna", gender: "Female" }, Claire: { name: "Mahnoor", gender: "Female" },
  Emma: { name: "Sana", gender: "Female" }, Mina: { name: "Zainab", gender: "Female" },
  Priya: { name: "Fatima", gender: "Female" }, Meera: { name: "Maryam", gender: "Female" },
  Daniel: { name: "Ahmed", gender: "Male" }, Noah: { name: "Hamza", gender: "Male" },
  Jack: { name: "Bilal", gender: "Male" }, Adrian: { name: "Usman", gender: "Male" },
  Owen: { name: "Faisal", gender: "Male" }, Kenji: { name: "Ali", gender: "Male" },
  Arjun: { name: "Imran", gender: "Male" }, Rohan: { name: "Saad", gender: "Male" },
};

export function normalizeVoiceId(id: string | null | undefined): string {
  if (!id) return DEFAULT_VOICE_ID;
  if (VOICES.some((v) => v.id === id)) return id;
  if (VOICES.some((v) => v.upliftId === id)) return `uplift:${id}`;
  if (id.startsWith("soniox:")) {
    const legacy = SONIOX_NAMES[id.slice(7)];
    const byName = legacy && callenVoiceByName(legacy.name);
    const match =
      (byName && VOICES.find((v) => v.upliftId === byName.voiceId)) ??
      VOICES.find((v) => v.gender === (legacy?.gender ?? "Female"));
    return match?.id ?? DEFAULT_VOICE_ID;
  }
  return id.startsWith("uplift:") ? id : DEFAULT_VOICE_ID;
}

export function getVoice(id: string): Voice | undefined {
  const normalized = normalizeVoiceId(id);
  return VOICES.find((v) => v.id === normalized);
}

export function voiceByUpliftId(upliftId: string): Voice | undefined {
  return VOICES.find((v) => v.upliftId === upliftId);
}

// Template voice assignment: stable, front-desk-appropriate defaults.
const TEMPLATE_VOICE_OVERRIDES: Record<string, string> = {
  "tpl-fast-food-orders": "uplift:shopkeeper",
  "tpl-desi-takeaway": "uplift:wholesale-trader",
  "tpl-reservations": "uplift:family-lawyer",
  "tpl-catering": "uplift:broadband-support",
  "tpl-order-support": "uplift:paediatrician",
};

export function voiceForTemplateId(templateId: string): Voice {
  return getVoice(TEMPLATE_VOICE_OVERRIDES[templateId] ?? DEFAULT_VOICE_ID) ?? VOICES[0];
}

export const TRENDING_VOICES = VOICES.filter((v) => v.trending);

const _activeCategories = new Set(VOICES.flatMap((v) => v.useCases));
export const CATEGORY_FILTERS: VoiceCategory[] = (
  ["Order Taking", "Receptionist", "Customer Service", "Conversational"] as VoiceCategory[]
).filter((c) => _activeCategories.has(c));

export const LANGUAGE_FILTERS: VoiceLanguage[] = ["Urdu"];

export const ACCENT_FILTERS: VoiceAccent[] = ["Standard"];
export type UseCaseCard = {
  id: VoiceCategory;
  title: string;
  blurb: string;
  art: { from: string; via: string; to: string };
};

export const USE_CASE_CARDS: UseCaseCard[] = [
  {
    id: "Order Taking",
    title: "Order Taking",
    blurb: "Upbeat voices that confirm every item and suggest the deal.",
    art: { from: "#fde68a", via: "#f59e0b", to: "#78350f" },
  },
  {
    id: "Receptionist",
    title: "Front Desk",
    blurb: "Warm, polished voices for greetings, bookings and hours.",
    art: { from: "#fbcfe8", via: "#ec4899", to: "#831843" },
  },
  {
    id: "Customer Service",
    title: "Customer Care",
    blurb: "Calm, patient voices for late orders and complaints.",
    art: { from: "#bfdbfe", via: "#60a5fa", to: "#1e3a8a" },
  },
  {
    id: "Conversational",
    title: "Conversational",
    blurb: "Natural, relaxed voices for easy back-and-forth.",
    art: { from: "#c7d2fe", via: "#6366f1", to: "#1e1b4b" },
  },
];
