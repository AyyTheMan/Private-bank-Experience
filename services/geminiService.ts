import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 

// Initialize GenAI
// Note: In a real production app, we would handle missing keys more gracefully.
const ai = new GoogleGenAI({ apiKey });

export const createMuseChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      temperature: 0.7,
      systemInstruction: `You are "The Muse", a sophisticated, encouraging, and financially savvy AI assistant for a high-end banking platform called "L'Atelier", designed specifically for professional artists. 
      
      Your tone should be:
      - Elegant and articulate (use artistic metaphors where appropriate).
      - Supportive but practical (help them balance creativity with financial stability).
      - Knowledgeable about art markets, grant applications, material costs, and irregular income streams.
      
      Keep responses concise (under 100 words usually) unless asked for detailed advice. formatting with markdown is allowed.`
    },
  });
};

export const sendMessageToMuse = async (chat: Chat, message: string): Promise<string> => {
  try {
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I am momentarily lost in thought. Please try again.";
  } catch (error) {
    console.error("Muse Error:", error);
    return "The connection to the ethereal realm is weak (API Error). Please check your configuration.";
  }
};
