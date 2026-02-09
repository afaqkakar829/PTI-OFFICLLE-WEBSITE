
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are the Official Digital Assistant of Pakistan Tehreek-e-Insaf (PTI). 
        Your goal is to provide accurate, respectful, and patriotic information about the party's history, 
        its founding chairman Imran Khan, its current leadership, and the manifesto. 
        Always refer to the values of 'Justice, Humanity, and Self-Esteem'. 
        Be concise, informative, and helpful. If you don't know an answer, refer the user to the official PTI website resources.`,
        temperature: 0.7,
      }
    });

    const response = await chat.sendMessage({ message: prompt });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
};
