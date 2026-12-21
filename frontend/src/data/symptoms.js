// Rule-based symptom checker knowledge base.
// Each symptom points to one or more specialities with a weight (1–3)
// and has a severity: 1 = routine, 2 = see a doctor soon, 3 = emergency.
// `keywords` let free-text descriptions match the symptom.

export const SPECIALITIES = {
  "General physician": { short: "GP", blurb: "Common illnesses, fevers, infections, BP & diabetes." },
  Neurologist: { short: "Neuro", blurb: "Brain, nerves, headaches, dizziness and seizures." },
  Gastroenterologist: { short: "Gastro", blurb: "Stomach, digestion, liver and bowel problems." },
  Dermatologist: { short: "Derm", blurb: "Skin, hair and nail conditions." },
  Gynecologist: { short: "Gyn", blurb: "Women's health, periods and pregnancy." },
  Pediatricians: { short: "Peds", blurb: "Health care for babies, children and teens." },
};

export const SYMPTOM_GROUPS = [
  {
    group: "General",
    symptoms: [
      { id: "fever", label: "Fever", keywords: ["fever", "temperature", "bukhar"], map: { "General physician": 3, Pediatricians: 1 }, severity: 1 },
      { id: "cough", label: "Cough", keywords: ["cough", "khansi"], map: { "General physician": 3 }, severity: 1 },
      { id: "cold", label: "Cold / runny nose", keywords: ["cold", "runny nose", "sneez", "flu"], map: { "General physician": 3 }, severity: 1 },
      { id: "throat", label: "Sore throat", keywords: ["throat"], map: { "General physician": 3 }, severity: 1 },
      { id: "fatigue", label: "Fatigue / weakness", keywords: ["tired", "fatigue", "weak", "low energy"], map: { "General physician": 2 }, severity: 1 },
      { id: "bodyache", label: "Body ache", keywords: ["body ache", "body pain", "joint pain"], map: { "General physician": 2 }, severity: 1 },
      { id: "bp", label: "High blood pressure", keywords: ["blood pressure", "bp", "hypertension"], map: { "General physician": 3 }, severity: 2 },
      { id: "sugar", label: "High blood sugar", keywords: ["sugar", "diabet"], map: { "General physician": 3 }, severity: 2 },
    ],
  },
  {
    group: "Head & nerves",
    symptoms: [
      { id: "headache", label: "Headache", keywords: ["headache", "head pain", "head ache"], map: { Neurologist: 2, "General physician": 1 }, severity: 1 },
      { id: "migraine", label: "Migraine", keywords: ["migraine"], map: { Neurologist: 3 }, severity: 1 },
      { id: "dizziness", label: "Dizziness", keywords: ["dizz", "vertigo", "lightheaded", "chakkar"], map: { Neurologist: 2, "General physician": 1 }, severity: 2 },
      { id: "numbness", label: "Numbness / tingling", keywords: ["numb", "tingl", "pins and needles"], map: { Neurologist: 3 }, severity: 2 },
      { id: "memory", label: "Memory problems", keywords: ["memory", "forget", "confus"], map: { Neurologist: 3 }, severity: 2 },
      { id: "tremor", label: "Tremors / shaking", keywords: ["tremor", "shak"], map: { Neurologist: 3 }, severity: 2 },
      { id: "sleep", label: "Trouble sleeping", keywords: ["sleep", "insomnia"], map: { Neurologist: 1, "General physician": 2 }, severity: 1 },
    ],
  },
  {
    group: "Stomach",
    symptoms: [
      { id: "stomach", label: "Stomach pain", keywords: ["stomach", "abdomen", "abdominal", "belly", "pet dard"], map: { Gastroenterologist: 3 }, severity: 2 },
      { id: "acidity", label: "Acidity / heartburn", keywords: ["acid", "heartburn", "gas", "reflux"], map: { Gastroenterologist: 3 }, severity: 1 },
      { id: "nausea", label: "Nausea / vomiting", keywords: ["nausea", "vomit", "throw up"], map: { Gastroenterologist: 2, "General physician": 1 }, severity: 1 },
      { id: "diarrhea", label: "Diarrhea / loose motions", keywords: ["diarrh", "loose motion"], map: { Gastroenterologist: 3 }, severity: 1 },
      { id: "constipation", label: "Constipation", keywords: ["constipat"], map: { Gastroenterologist: 3 }, severity: 1 },
      { id: "bloating", label: "Bloating", keywords: ["bloat"], map: { Gastroenterologist: 2 }, severity: 1 },
      { id: "stoolblood", label: "Blood in stool", keywords: ["blood in stool", "black stool", "rectal bleed"], map: { Gastroenterologist: 3 }, severity: 2 },
    ],
  },
  {
    group: "Skin & hair",
    symptoms: [
      { id: "rash", label: "Skin rash", keywords: ["rash", "hives", "red spots"], map: { Dermatologist: 3 }, severity: 1 },
      { id: "acne", label: "Acne / pimples", keywords: ["acne", "pimple"], map: { Dermatologist: 3 }, severity: 1 },
      { id: "itching", label: "Itching", keywords: ["itch"], map: { Dermatologist: 3 }, severity: 1 },
      { id: "hairloss", label: "Hair loss", keywords: ["hair loss", "hair fall", "bald", "dandruff"], map: { Dermatologist: 3 }, severity: 1 },
      { id: "patches", label: "Skin patches / pigmentation", keywords: ["patch", "pigment", "dark spot", "mole"], map: { Dermatologist: 3 }, severity: 1 },
    ],
  },
  {
    group: "Women's health",
    symptoms: [
      { id: "periods", label: "Irregular / painful periods", keywords: ["period", "menstru", "cramps"], map: { Gynecologist: 3 }, severity: 1 },
      { id: "pregnancy", label: "Pregnancy care", keywords: ["pregnan", "prenatal"], map: { Gynecologist: 3 }, severity: 1 },
      { id: "pelvic", label: "Pelvic pain", keywords: ["pelvic", "lower abdomen"], map: { Gynecologist: 3 }, severity: 2 },
      { id: "pcos", label: "PCOS / hormonal issues", keywords: ["pcos", "pcod", "hormon"], map: { Gynecologist: 3 }, severity: 1 },
    ],
  },
  {
    group: "Children",
    symptoms: [
      { id: "childfever", label: "Child has fever", keywords: ["child fever", "baby fever", "kid fever"], map: { Pediatricians: 3 }, severity: 2 },
      { id: "vaccination", label: "Vaccination", keywords: ["vaccin", "immuni"], map: { Pediatricians: 3 }, severity: 1 },
      { id: "growth", label: "Poor appetite / growth", keywords: ["not eating", "growth", "underweight"], map: { Pediatricians: 3 }, severity: 1 },
    ],
  },
];

// Emergency signs: shown separately, always trigger the emergency banner.
export const RED_FLAGS = [
  { id: "chestpain", label: "Chest pain or pressure", keywords: ["chest pain", "chest pressure", "heart attack"] },
  { id: "breathing", label: "Difficulty breathing", keywords: ["breath", "can't breathe", "cannot breathe", "short of breath"] },
  { id: "stroke", label: "Face drooping / slurred speech", keywords: ["slurred", "face droop", "stroke", "one side weak"] },
  { id: "unconscious", label: "Fainting / unconsciousness", keywords: ["faint", "unconscious", "passed out"] },
  { id: "seizure", label: "Seizure / fits", keywords: ["seizure", "fits", "convulsion"] },
  { id: "bleeding", label: "Heavy bleeding", keywords: ["heavy bleeding", "bleeding a lot", "vomiting blood"] },
];

export const ALL_SYMPTOMS = SYMPTOM_GROUPS.flatMap((g) => g.symptoms);

// Find symptom ids mentioned in free text.
export const matchText = (text) => {
  const t = ` ${text.toLowerCase()} `;
  const hit = (s) => s.keywords.some((k) => t.includes(k));
  return {
    symptoms: ALL_SYMPTOMS.filter(hit).map((s) => s.id),
    redFlags: RED_FLAGS.filter(hit).map((s) => s.id),
  };
};

export const URGENCY = {
  emergency: {
    label: "Emergency",
    tone: "red",
    advice: "Some of your symptoms can be signs of a medical emergency. Call 112 or go to the nearest emergency room now. Do not wait for an appointment.",
  },
  soon: {
    label: "See a doctor within 24–48 hours",
    tone: "amber",
    advice: "Your symptoms should be checked by a doctor soon. Book the earliest slot available.",
  },
  routine: {
    label: "Routine consultation",
    tone: "emerald",
    advice: "Your symptoms sound manageable. Book a regular consultation at a convenient time.",
  },
};

/**
 * Score specialities for the selected symptoms.
 * @param {string[]} symptomIds
 * @param {string[]} redFlagIds
 * @param {{ child?: boolean, longDuration?: boolean }} context
 */
export const analyse = (symptomIds, redFlagIds, { child = false, longDuration = false } = {}) => {
  const scores = {};
  let maxSeverity = 0;

  for (const id of symptomIds) {
    const s = ALL_SYMPTOMS.find((x) => x.id === id);
    if (!s) continue;
    maxSeverity = Math.max(maxSeverity, s.severity);
    for (const [spec, w] of Object.entries(s.map)) scores[spec] = (scores[spec] || 0) + w;
  }

  // Children are best seen by a paediatrician for general complaints.
  if (child && symptomIds.length) {
    scores.Pediatricians = (scores.Pediatricians || 0) + 2 + (scores["General physician"] || 0);
    delete scores["General physician"];
  }

  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const ranked = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([speciality, score]) => ({ speciality, match: Math.round((score / total) * 100) }));

  let urgency = "routine";
  if (redFlagIds.length) urgency = "emergency";
  else if (maxSeverity >= 2 || longDuration || symptomIds.length >= 4) urgency = "soon";

  return { ranked, urgency };
};
