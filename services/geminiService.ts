
import { GoogleGenAI, Type } from "@google/genai";
import { StudyCoachResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateStudyMaterials = async (notes: string): Promise<StudyCoachResponse> => {
  const model = "gemini-3-flash-preview";
  
  const response = await ai.models.generateContent({
    model,
    contents: `Please analyze these notes and act as an AI Study Coach. Provide a clear explanation (under 200 words), break down key concepts into simple points, generate 5 quiz questions (mix of multiple choice and short answer), and include a friendly, motivating closing message.\n\nNotes:\n${notes}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          explanation: {
            type: Type.STRING,
            description: "A clear, teaching-style explanation under 200 words."
          },
          keyPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of key simplified concepts."
          },
          quiz: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                type: { 
                  type: Type.STRING,
                  enum: ['multiple-choice', 'short-answer']
                },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                answer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["question", "type", "answer", "explanation"]
            }
          },
          motivation: {
            type: Type.STRING,
            description: "A motivating and friendly closing message."
          }
        },
        required: ["explanation", "keyPoints", "quiz", "motivation"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as StudyCoachResponse;
};
