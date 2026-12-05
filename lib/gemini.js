import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Tried in order. The "-latest" aliases always point at Google's current
// models, so a model retirement doesn't break the app. If one model is
// overloaded, the next one usually isn't.
const MODELS = [
  "gemini-flash-latest",
  "gemini-3.5-flash",
  "gemini-flash-lite-latest",
];

const ATTEMPTS_PER_MODEL = 2;

// 429 = rate limited, 500/503 = Google overloaded or temporarily failing.
// Anything else (bad key, bad request) won't be fixed by retrying.
const isTemporary = (error) => [429, 500, 503].includes(error?.status);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Sends a prompt to Gemini and returns the response text, retrying and
 * falling back to other models when Google is temporarily unavailable.
 */
export async function generateText(prompt) {
  let lastError;

  for (const modelName of MODELS) {
    const model = genAI.getGenerativeModel({ model: modelName });

    for (let attempt = 1; attempt <= ATTEMPTS_PER_MODEL; attempt++) {
      try {
        const result = await model.generateContent(prompt);
        return result.response.text();
      } catch (error) {
        lastError = error;
        if (!isTemporary(error)) throw error;
        console.warn(
          `Gemini ${modelName} unavailable (attempt ${attempt}/${ATTEMPTS_PER_MODEL}): ${error.status}`
        );
        if (attempt < ATTEMPTS_PER_MODEL) await wait(1500 * attempt);
      }
    }
  }

  throw new Error(
    "The AI service is busy right now. Please try again in a minute.",
    { cause: lastError }
  );
}
