import { GoogleGenAI } from "@google/genai";
import { GenerationConfig, GeneratedImage } from "../types";

// Define the shape of the error to handle it gracefully
interface GenAIError extends Error {
  status?: number;
  statusText?: string;
}

// Access window.aistudio safely without redeclaring global type causing conflicts.
// The environment injects aistudio, but we treat it as any here to avoid TS conflicts
// with existing global declarations.

export const checkApiKey = async (): Promise<boolean> => {
  const win = window as any;
  if (win.aistudio && win.aistudio.hasSelectedApiKey) {
    return await win.aistudio.hasSelectedApiKey();
  }
  return false;
};

export const promptForApiKey = async (): Promise<void> => {
  const win = window as any;
  if (win.aistudio && win.aistudio.openSelectKey) {
    await win.aistudio.openSelectKey();
  } else {
    console.warn("AI Studio overlay not found.");
  }
};

export const generateBanner = async (
  config: GenerationConfig
): Promise<GeneratedImage> => {
  try {
    // IMPORTANT: Always create a new instance to get the latest key from the overlay
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Construct a rich prompt
    let promptText = `Generate a high-quality, professional advertising banner background image for a product named "${config.productName}".`;
    
    if (config.description) {
      promptText += `\nProduct Description: ${config.description}`;
    }
    
    if (config.productUrl) {
      promptText += `\nProduct URL: ${config.productUrl}`;
      promptText += `\n(Use the URL to inform the visual style and context of the product if possible)`;
    }
    
    promptText += `\nThe image should be clean, visually striking, and suitable for overlaying text. It should have a commercial, premium aesthetic.`;

    const modelParams: any = {
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: promptText }],
      },
      config: {
        imageConfig: {
          aspectRatio: config.aspectRatio,
          imageSize: config.imageSize,
        },
      },
    };

    // If a URL is provided, enable Google Search grounding to help the model understand the product
    if (config.productUrl) {
       modelParams.config.tools = [{ googleSearch: {} }];
    }

    const response = await ai.models.generateContent(modelParams);

    let imageUrl = '';
    
    // Iterate through parts to find the image
    if (response.candidates && response.candidates[0] && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          // Assume PNG as is standard for the API usually, but handle if mimetype is provided
          const mimeType = part.inlineData.mimeType || 'image/png';
          imageUrl = `data:${mimeType};base64,${base64Data}`;
          break; // Found the image
        }
      }
    }

    if (!imageUrl) {
      // Fallback check for text explaining why image wasn't generated (e.g. policy)
      const textPart = response.candidates?.[0]?.content?.parts?.find(p => p.text)?.text;
      if (textPart) {
        throw new Error(`Generation failed: ${textPart}`);
      }
      throw new Error("No image data returned from the API.");
    }

    return {
      url: imageUrl,
      prompt: promptText,
      aspectRatio: config.aspectRatio,
      timestamp: Date.now(),
    };

  } catch (error: unknown) {
    const err = error as GenAIError;
    console.error("Gemini API Error:", err);
    throw new Error(err.message || "Failed to generate banner image.");
  }
};