
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSlogan = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Generate a short, catchy, 4-6 word slogan for a high-end luxury dessert shop and patisserie. Examples: "Artisan Sweets for Every Soul", "Elegance in Every Bite". Just return the slogan text.',
      config: {
        temperature: 0.9,
      }
    });
    return response.text || "WHERE EVERY BITE IS A BLISS";
  } catch (error) {
    console.error("Error generating slogan:", error);
    return "WHERE EVERY BITE IS A BLISS";
  }
};
