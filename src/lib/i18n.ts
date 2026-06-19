// 22 official languages of India + English, with BCP-47 codes for Web Speech API.
export interface LangInfo {
  label: string;       // English name
  native: string;      // native script label
  code: string;        // BCP-47 for SpeechRecognition / SpeechSynthesis
}

export const INDIAN_LANGUAGES: LangInfo[] = [
  { label: "English",   native: "English",   code: "en-IN" },
  { label: "Hindi",     native: "हिन्दी",    code: "hi-IN" },
  { label: "Bengali",   native: "বাংলা",     code: "bn-IN" },
  { label: "Marathi",   native: "मराठी",     code: "mr-IN" },
  { label: "Telugu",    native: "తెలుగు",    code: "te-IN" },
  { label: "Tamil",     native: "தமிழ்",     code: "ta-IN" },
  { label: "Gujarati",  native: "ગુજરાતી",   code: "gu-IN" },
  { label: "Urdu",      native: "اُردُو",     code: "ur-IN" },
  { label: "Kannada",   native: "ಕನ್ನಡ",     code: "kn-IN" },
  { label: "Odia",      native: "ଓଡ଼ିଆ",     code: "or-IN" },
  { label: "Malayalam", native: "മലയാളം",   code: "ml-IN" },
  { label: "Punjabi",   native: "ਪੰਜਾਬੀ",    code: "pa-IN" },
  { label: "Assamese",  native: "অসমীয়া",   code: "as-IN" },
  { label: "Maithili",  native: "मैथिली",    code: "mai-IN" },
  { label: "Santali",   native: "ᱥᱟᱱᱛᱟᱲᱤ",   code: "sat-IN" },
  { label: "Kashmiri",  native: "کٲشُر",     code: "ks-IN" },
  { label: "Nepali",    native: "नेपाली",    code: "ne-IN" },
  { label: "Sindhi",    native: "سنڌي",     code: "sd-IN" },
  { label: "Konkani",   native: "कोंकणी",    code: "kok-IN" },
  { label: "Dogri",     native: "डोगरी",     code: "doi-IN" },
  { label: "Manipuri",  native: "মৈতৈলোন্",  code: "mni-IN" },
  { label: "Bodo",      native: "बड़ो",      code: "brx-IN" },
  { label: "Sanskrit",  native: "संस्कृतम्",  code: "sa-IN" },
];

export type LangCode = string;