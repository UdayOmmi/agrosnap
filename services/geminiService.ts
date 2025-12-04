import { GoogleGenAI, Type } from "@google/genai";
import { AgroAnalysis } from "../types";

// Helper to convert File to Base64
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzePlantImage = async (imageFile: File): Promise<AgroAnalysis> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const imagePart = await fileToGenerativePart(imageFile);

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        imagePart,
        {
          text: `You are an expert agricultural botanist and plant pathologist. 
          Analyze the provided image of a plant leaf. 
          
          Task:
          1. Identify the specific disease, pest, or nutrient deficiency. If Healthy, clearly state it.
          2. Provide a detailed report.
          3. CRITICAL: Provide actionable recovery steps.
          4. CRITICAL: Recommend specific fertilizers by name or N-P-K ratio, and any required fungicides or pesticides.
          
          Return the response strictly in JSON format matching the schema.`
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          disease_name: { type: Type.STRING, description: "Common name of the disease or 'Healthy Plant'" },
          health_status: { type: Type.STRING, enum: ["Healthy", "Diseased", "Uncertain"] },
          confidence_score: { type: Type.NUMBER, description: "Confidence score between 0 and 100" },
          description: { type: Type.STRING, description: "Brief scientific description of the condition" },
          symptoms: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of observable symptoms" },
          recovery_steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Step-by-step recovery instructions" },
          recommended_fertilizers: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific fertilizers (N-P-K), fungicides, or treatments" },
          prevention_tips: { type: Type.ARRAY, items: { type: Type.STRING }, description: "How to prevent future outbreaks" },
        },
        required: ["disease_name", "health_status", "confidence_score", "recovery_steps", "recommended_fertilizers", "description"],
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response from AI model.");
  }

  try {
    return JSON.parse(text) as AgroAnalysis;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("Failed to parse analysis results.");
  }
};