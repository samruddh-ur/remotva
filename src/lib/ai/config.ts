// Real AI is enabled once a Gemini key is present. Free key from Google AI
// Studio (https://aistudio.google.com/apikey). Until then the resume analysis
// falls back to the built-in mock engine.
export function isAiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

// Free-tier friendly default; override with GEMINI_MODEL if you like.
export const AI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
