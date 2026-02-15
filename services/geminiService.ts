
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { LiveSpecData } from "../types";

const API_KEY = process.env.API_KEY || "";

export const parseTranscript = async (transcript: string): Promise<LiveSpecData> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Process this transcript and update the spec: \n\n ${transcript}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          transcript_segments: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                text: { type: Type.STRING },
                status: { type: Type.STRING, description: "active, discarded, or locked" }
              },
              required: ["id", "text", "status"]
            }
          },
          parking_lot: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          technical_schema: {
            type: Type.OBJECT,
            properties: {
              tables: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    fields: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                }
              },
              api_endpoints: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    path: { type: Type.STRING },
                    method: { type: Type.STRING },
                    description: { type: Type.STRING }
                  }
                }
              }
            }
          }
        },
        required: ["transcript_segments", "parking_lot", "technical_schema"]
      }
    }
  });

  try {
    return JSON.parse(response.text) as LiveSpecData;
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("AI returned invalid JSON Spec structure.");
  }
};
