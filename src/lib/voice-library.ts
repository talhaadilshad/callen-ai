// Voice library — curated catalog for /voices, the create-agent wizard and
// the Agent editor.
//
// Every voice is one of Uplift AI's native Pakistani Urdu voices, shown under
// a Pakistani first name (women's names for female voices, men's for male)
// with Uplift's own description. Uplift runs the call and speaks with
// the same voice, so what you preview is exactly what callers hear, and it
// all bills to the one Uplift account.
// Two previews per voice, synthesised by Uplift on first request and cached
// at the edge (GET /api/voices/:voice/preview):
//   - the Voices page plays Uplift's own sample line, to judge the voice
//     itself (pronunciation, delivery);
//   - the agent builder plays a restaurant line (?script=agent), to hear it
//     as your agent.
// Catalogue: https://docs.upliftai.org/orator_voices

import { callenVoiceByName, callenVoiceByUpliftId } from "@/lib/callen-voices";
import { UPLIFT_VOICES } from "@/lib/uplift/voices";

export type VoiceLanguage = "Urdu";
export type VoiceAccent = "Standard";
export type VoiceGender = "Male" | "Female";
export type VoiceAge = "Young" | "Adult" | "Senior";
export type VoiceCategory =
  | "Order Taking"
  | "Receptionist"
  | "Customer Service"
  | "Conversational";

export type Voice = {
  id: string;             // agents.voice_id, e.g. "uplift:helpdesk-agent"
  upliftId: string;       // Uplift voice id, e.g. "helpdesk-agent"
  name: string;           // Pakistani first name, matching the voice's gender
  tagline: string;        // Uplift's own description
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
  sample: string;         // Uplift's own sample line, read on the Voices page
  agentSample: string;    // a restaurant line, read in the agent builder
  premium?: boolean;
  trending?: boolean;
  audioSrc: string;       // plays `sample`: hear the voice as it is
  agentAudioSrc: string;  // plays `agentSample`: hear it as your agent
  // Recorded samples made in Uplift: listen-only on the Voices page, not
  // offered to agents (no voice id to run calls with yet).
  listenOnly?: boolean;
};

// Restaurant lines for the agent builder. Feminine / masculine first-person
// forms match the voice, the same rule the live agent follows.
const GREETING = "السلام علیکم! خوش آمدید۔ آج آپ کیا آرڈر کرنا چاہیں گے؟";
const DEAL = "جی بالکل، ایک لارج پیزا اور دو ڈرنکس۔ کیا آپ ہماری فیملی ڈیل بھی دیکھنا چاہیں گے؟";
const ADDRESS = "شکریہ! آپ کا ایڈریس کنفرم کر دیں، آپ کا آرڈر چالیس منٹ میں پہنچ جائے گا۔";
const SORRY_F = "معذرت چاہتے ہیں، میں آپ کی شکایت مینیجر تک پہنچا دیتی ہوں۔";
const SORRY_M = "معذرت چاہتے ہیں، میں آپ کی شکایت مینیجر تک پہنچا دیتا ہوں۔";

type Entry = {
  upliftId: string;
  name: string;
  tagline: string;
  gender: VoiceGender;
  age: VoiceAge;
  useCases: VoiceCategory[]; // first one is the headline category
  sample: string;            // Uplift's sample text for this voice
  agentSample: string;
  trending?: boolean;
};

// Exactly the voices picked from Uplift's library, with Uplift's own
// descriptions and sample lines. Names match src/lib/callen-voices.ts, so a
// voice is called the same on the landing page and in the dashboard (https://docs.upliftai.org/voices.json).
const CATALOG: Entry[] = [
  {
    upliftId: "senior-anchor",
    name: "Faisal",
    tagline: "Senior veteran anchor with gravitas-heavy voice on national crisis.",
    gender: "Male", age: "Senior",
    useCases: ["Receptionist", "Customer Service"],
    sample: "نور جہاں، صبیحہ خانم، اور سنتوش کمار جیسے فنکاروں نے، نہ صرف اداکاری، بلکہ فن کی دنیا میں، نئی روح پھونکی۔ انیس سو ساٹھ اور ستر کی دہائیاں، پاکستانی فلم انڈسٹری کے سنہری دور کے طور پر، جانی جاتی ہیں۔",
    agentSample: GREETING,
  },
  {
    upliftId: "helpdesk-agent",
    name: "Ayesha",
    tagline: "Warm school helpdesk patiently resolving a parent's fee query.",
    gender: "Female", age: "Young",
    useCases: ["Customer Service", "Receptionist", "Order Taking"],
    sample: "اکثر وہاں ایسی صورت میں کچھ کمپنسیشن کی گنجائش ہوتی ہے۔ میں آپ کے لیے ابھی ٹیمپریری ہولڈ لگا دیتی ہوں یعنی آپ کی سیٹ فوراً کینسل نہیں ہوگی۔ آپ گھر والوں یا دفتر سے مشورہ کر کے اگلے چند گھنٹوں کے اندر فیصلہ کر سکتے ہیں کہ آپ کو ری بکنگ چاہیے یا ریفنڈ، اور اسی کے مطابق آپ کی درخواست آگے بڑھا دوں گی۔",
    agentSample: GREETING,
    trending: true,
  },
  {
    upliftId: "broadband-support",
    name: "Ahmed",
    tagline: "Polished telecom support: empathetic, methodical, formal Urdu register.",
    gender: "Male", age: "Adult",
    useCases: ["Customer Service", "Receptionist"],
    sample: "جی بہت شکریہ فیضان صاحب۔ برائے کرم پیشنٹ آئی ڈی یا انوائس نمبر بتا دیجیے، میں سسٹم میں چیک کر لیتا ہوں۔ جی فیضان صاحب، میں دیکھ رہا ہوں کہ ایک test اور ایک consultancy فیس واقعی دوبارہ اپیئر ہو رہی ہے۔ لاگ چیک کرنے پر لگ رہا ہے کہ کیشیئر نے ایڈجسٹمنٹ کرتے وقت ریورسل نہیں لگایا بلکہ نئی انٹری ایڈ ہو گئی ہے۔",
    agentSample: SORRY_M,
    trending: true,
  },
  {
    upliftId: "paediatrician",
    name: "Sana",
    tagline: "Warm paediatrician educating anxious mothers with calm authority.",
    gender: "Female", age: "Adult",
    useCases: ["Customer Service", "Receptionist"],
    sample: "نیند بھی خراب، پڑھائی بھی خراب، زبان بھی عجیب سی۔ تو آخر مائیں سوچتی ہیں کہ کیا کیا جائے؟ میں یہ سمجھتی ہوں کہ آج کل تقریباً ہر گھر کا یہی حال ہے۔ اسکرین ٹائم کی زیادتی کیا ہوتی ہے؟ کہ توجہ، نیند، مزاج اور زبان سیکھنے ان چاروں پر اثر ڈالتی ہے۔",
    agentSample: SORRY_F,
    trending: true,
  },
  {
    upliftId: "diabetologist",
    name: "Asad",
    tagline: "Plain-speaking diabetologist: calm authority and a teacher's warmth.",
    gender: "Male", age: "Adult",
    useCases: ["Customer Service", "Conversational"],
    sample: "یہ جو دل کی رگیں ہوتی ہیں نا، آپ کے گھر میں جو پائپ ہوتا ہے، بالکل اس جیسی ہیں۔ کولیسٹرول اندر جم کر نالی کو تنگ کر دیتا ہے۔ اگر یہ جو پانی کا پائپ ہے، آپ کے گھر میں جو پانی کا پائپ جاتا ہے، اس میں مسلسل کچرا جمع ہوتا رہے، جمع ہوتا رہے، تو کیا پانی آپ تک پہنچے گا؟ نہیں پہنچے گا نا؟",
    agentSample: ADDRESS,
  },
  {
    upliftId: "shopkeeper",
    name: "Nadeem",
    tagline: "Charming kiryana dukandaar who haggles with warmth and swears by his scales.",
    gender: "Male", age: "Adult",
    useCases: ["Order Taking", "Conversational"],
    sample: "ہاں خورشید میں بھی نا آج کل دو نمبر پنکھے آ رہے ہیں بالکل آ رہے ہیں، لیکن میں آپ کو ایک نمبر پنکھا دوں گا جھوٹ نہیں بولوں گا۔ یہ خورشید کا پنکھا آپ ساڑھے بارہ ہزار کا لے لینا مجھ سے، پچاس واٹ کا ہوگا۔ تیس واٹ کا پنکھا بھی ہے میرے پاس۔",
    agentSample: DEAL,
    trending: true,
  },
  {
    upliftId: "urdu-professor",
    name: "Kamran",
    tagline: "University Urdu literature professor mid-lecture: measured, erudite.",
    gender: "Male", age: "Adult",
    useCases: ["Receptionist", "Customer Service"],
    sample: "مِیر، غَالِب، سودا، اِقبال اِن سب سے سیکھنا ضَرُوری ہے۔ اِن کے عِلاوہ بھی بے شُمار بڑے نام ہیں جِن سے سِیکھنا ضروری ہے۔ مگر اِن کی نَقل نہیں کرنی۔ انداز ہمیشہ اپنا ہونا چاہیے۔",
    agentSample: ADDRESS,
  },
];

export const VOICES: Voice[] = CATALOG.map((e) => ({
  id: `uplift:${e.upliftId}`,
  upliftId: e.upliftId,
  name: e.name,
  tagline: e.tagline,
  edgeVoice: `Uplift AI · ${e.upliftId}`,
  language: "Urdu",
  accent: "Standard",
  gender: e.gender,
  age: e.age,
  category: e.useCases[0],
  useCases: e.useCases,
  sample: e.sample,
  agentSample: e.agentSample,
  trending: e.trending,
  audioSrc: `/api/voices/${e.upliftId}/preview`,
  agentAudioSrc: `/api/voices/${e.upliftId}/preview?script=agent`,
}));

// Samples made in Uplift's studio for Callen's niche, played exactly as
// recorded (public/voices/uplift/sample-N.mp3): no script, no synthesis.
// Listen-only on the Voices page until their Uplift voice ids are known.
const SAMPLE_NAMES: Record<VoiceGender, string[]> = {
  Female: ["Hira", "Zainab", "Fatima", "Maryam", "Amna", "Mahnoor", "Rabia", "Iqra"],
  Male: ["Usman", "Hamza", "Bilal", "Imran", "Ali", "Saad", "Tariq", "Danish"],
};
const SAMPLE_GENDERS: VoiceGender[] = [
  "Male", "Male", "Female", "Female", "Female", "Female", "Male", "Female",
];

export const SAMPLE_VOICES: Voice[] = (() => {
  const used: Record<VoiceGender, number> = { Female: 0, Male: 0 };
  return SAMPLE_GENDERS.map((gender, i) => {
    const name = SAMPLE_NAMES[gender][used[gender]++];
    const src = `/voices/uplift/sample-${i + 1}.mp3`;
    return {
      id: `sample:${i + 1}`,
      upliftId: "",
      name,
      tagline: "Recorded in Uplift for restaurant calls.",
      edgeVoice: "Uplift AI · recorded sample",
      language: "Urdu",
      accent: "Standard",
      gender,
      age: "Adult",
      category: "Customer Service",
      useCases: ["Customer Service", "Order Taking"],
      sample: "",
      agentSample: "",
      audioSrc: src,
      agentAudioSrc: src,
      listenOnly: true,
    } satisfies Voice;
  });
})();

// Everything the Voices page lists: the agent voices, then the samples.
export const LIBRARY_VOICES: Voice[] = [...VOICES, ...SAMPLE_VOICES];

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

function firstOfGender(gender: VoiceGender | undefined): string {
  return VOICES.find((v) => v.gender === (gender ?? "Female"))?.id ?? DEFAULT_VOICE_ID;
}

// Always returns a catalog id. Voices that are no longer offered map to a
// catalog voice of the same gender, so the editor and the call agree.
export function normalizeVoiceId(id: string | null | undefined): string {
  if (!id) return DEFAULT_VOICE_ID;
  if (VOICES.some((v) => v.id === id)) return id;
  if (id.startsWith("soniox:")) {
    const legacy = SONIOX_NAMES[id.slice(7)];
    const byName = legacy && callenVoiceByName(legacy.name);
    const match = byName && VOICES.find((v) => v.upliftId === byName.voiceId);
    return match?.id ?? firstOfGender(legacy?.gender);
  }
  const bare = id.startsWith("uplift:") ? id.slice(7) : id;
  if (VOICES.some((v) => v.upliftId === bare)) return `uplift:${bare}`;
  const gender =
    callenVoiceByUpliftId(bare)?.gender ?? UPLIFT_VOICES.find((v) => v.id === bare)?.gender;
  return gender ? firstOfGender(gender) : DEFAULT_VOICE_ID;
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
  "tpl-desi-takeaway": "uplift:diabetologist",
  "tpl-reservations": "uplift:helpdesk-agent",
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
