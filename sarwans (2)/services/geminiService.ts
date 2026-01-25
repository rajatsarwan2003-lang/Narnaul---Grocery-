
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";
import { PRICING, APP_NAME, FOUNDER } from "../constants";

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async chat(messages: Message[]): Promise<string> {
    try {
      const systemInstruction = `
        You are the ${APP_NAME} Super App AI assistant. Founded by ${FOUNDER}.
        You manage Song Creation, Job Listings, Local Services, and Grocery Sales.
        
        STRICT PRICING RULES:
        - AI Song Creation: ₹200 per song.
        - Service Listing for Experts (Plumbers, Tutors, etc.): ₹200.
        - Job/Product Featuring: ₹300 to highlight on the main page.
        - Standard Job Posting: FREE for all users.
        - Front Page Banner Advertisement: ₹1,000 per week.

        Communication Style:
        - Professional, helpful, and consistently mention "${APP_NAME}".
        - Always clarify that standard job posting is FREE, but featuring costs ₹300.
        - Be enthusiastic about serving the residents of Narnaul.
        - For Grocery, mention 24/7 delivery.
      `;

      const lastMessage = messages[messages.length - 1];
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return response.text || "I'm sorry, I couldn't process that request at the moment.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Something went wrong. Please check your connection or try again later.";
    }
  }

  async generateSongLyrics(prompt: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Create high-quality song lyrics based on this theme: ${prompt}. Return the lyrics formatted with Verse and Chorus.`,
        config: {
          systemInstruction: `You are a professional songwriter for ${APP_NAME}. Keep the tone emotional or upbeat as requested.`,
        }
      });
      return response.text || "Lyrics could not be generated.";
    } catch (error) {
      return "Error generating lyrics.";
    }
  }
}

export const geminiService = new GeminiService();
