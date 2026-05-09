import { GoogleGenAI } from "@google/genai";
import { useState } from "react";

const apiKey = process.env.GEMINI_API_KEY;

export function useAI() {
  const [loading, setLoading] = useState(false);

  const askAI = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
    if (!apiKey) {
      return "AI Assistant is currently offline (Missing API Key).";
    }

    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: "user",
            parts: [{ text: `You are the AI Assistant for Noxity (Omar). You answer questions about his portfolio, projects (Web Developer, Gamer), and personality. 
            Noxity is a developer into Valorant, Discord, and currently transitioning to college. He values loyalty and honesty.
            Keep your responses cinematic, concise, and helpful. 
            Current context: ${prompt}` }]
          },
          ...history.map(h => ({ role: h.role, parts: h.parts })),
          { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          temperature: 0.7,
        }
      });

      return response.text || "I'm sorry, I couldn't process that.";
    } catch (error) {
      console.error("AI Error:", error);
      return "An error occurred while reaching the neural network.";
    } finally {
      setLoading(false);
    }
  };

  return { askAI, loading };
}
