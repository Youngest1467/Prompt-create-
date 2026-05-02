import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function polishPrompt(basePrompt: string) {
  if (!process.env.GEMINI_API_KEY) {
    return basePrompt;
  }

  try {
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(`You are an expert prompt engineer. I have a base prompt created from a template. 
      Your task is to refine, polish, and enhance this prompt to get the absolute best results from an LLM. 
      Add necessary context, formatting instructions (like "output in markdown"), and persona-driven constraints if appropriate.
      
      BASE PROMPT:
      "${basePrompt}"
      
      Return ONLY the polished prompt text. Do not add any preamble or explanations.`);

    const response = await result.response;
    return response.text().trim() || basePrompt;
  } catch (error) {
    console.error("Error polishing prompt:", error);
    return basePrompt;
  }
}
