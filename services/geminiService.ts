import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ModelMode } from '../types';

// Ensure the API key is available
if (!process.env.API_KEY) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendMessageToGemini = async (
  prompt: string,
  modelMode: ModelMode,
  systemInstruction: string,
  imageBase64?: string,
  mimeType?: string
): Promise<string> => {
  try {
    const modelName = modelMode === 'pro' 
      ? 'gemini-3-pro-preview' 
      : 'gemini-3-flash-preview';

    // Configure Thinking Budget for Pro mode
    const config: any = {
      systemInstruction: systemInstruction,
    };

    if (modelMode === 'pro') {
      config.thinkingConfig = { thinkingBudget: 2048 }; // Allocate tokens for reasoning
    }

    // Construct Content Parts
    const parts: any[] = [];
    
    if (imageBase64 && mimeType) {
      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: imageBase64,
        },
      });
    }

    // Add text prompt
    parts.push({ text: prompt });

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config: config,
    });

    return response.text || "عذراً، لم أتمكن من معالجة الطلب في الوقت الحالي.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بالنظام. يرجى التحقق من مفتاح API أو المحاولة لاحقاً.";
  }
};