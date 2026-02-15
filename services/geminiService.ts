
import { GoogleGenAI, Type } from "@google/genai";
import { ComextResponse } from "../types";

export const analyzeTradeOperation = async (query: string): Promise<ComextResponse> => {
  // Always use a new instance with the direct process.env.API_KEY reference
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analiza la siguiente operación de comercio exterior y proporciona asesoramiento técnico: "${query}"`,
    config: {
      systemInstruction: "Eres un experto senior en Comercio Exterior y Logística Internacional. Tu objetivo es ayudar a usuarios de Comextoolbox.com a entender sus operaciones. Proporciona siempre respuestas precisas sobre Incoterms 2020, documentos necesarios y sugerencias de códigos HS (Partida Arancelaria). Responde siempre en formato JSON.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          incotermAdvice: {
            type: Type.OBJECT,
            properties: {
              recommended: { type: Type.STRING },
              explanation: { type: Type.STRING },
              responsibilities: {
                type: Type.OBJECT,
                properties: {
                  buyer: { type: Type.ARRAY, items: { type: Type.STRING } },
                  seller: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          },
          documents: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                importance: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          hsCodeSuggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                code: { type: Type.STRING },
                description: { type: Type.STRING },
                confidence: { type: Type.NUMBER }
              }
            }
          },
          logisticsTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["incotermAdvice", "documents", "hsCodeSuggestions", "logisticsTips"]
      }
    },
  });

  // Correctly extract text output using the .text property
  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as ComextResponse;
};
