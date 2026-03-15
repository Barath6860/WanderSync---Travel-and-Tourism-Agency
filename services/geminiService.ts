
import { GoogleGenAI, Type } from "@google/genai";
import { TripPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateItinerary = async (
  destination: string, 
  duration: number, 
  budget: string, 
  preferences: string
): Promise<TripPlan> => {
  const prompt = `Generate a detailed travel itinerary for ${duration} days in ${destination} for a ${budget} traveler. 
  Preferences: ${preferences}. Include specific times, activities, and estimated costs for each item. 
  Focus on unique experiences for foreigners and families.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          duration: { type: Type.NUMBER },
          budget: { type: Type.STRING },
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                activity: { type: Type.STRING },
                location: { type: Type.STRING },
                cost: { type: Type.STRING }
              },
              required: ["time", "activity", "location", "cost"]
            }
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["destination", "duration", "budget", "itinerary", "recommendations"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}") as TripPlan;
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("Failed to generate itinerary. Please try again.");
  }
};

export const getFoodRecommendations = async (location: string, preferences: string) => {
    const prompt = `Suggest 5 local food options and restaurants in ${location} based on these preferences: ${preferences}. Return a JSON array of objects with 'name', 'cuisine', 'priceRange', and 'reason'.`;
    
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        cuisine: { type: Type.STRING },
                        priceRange: { type: Type.STRING },
                        reason: { type: Type.STRING }
                    },
                    required: ["name", "cuisine", "priceRange", "reason"]
                }
            }
        }
    });
    return JSON.parse(response.text || "[]");
};

/**
 * DATABASE INTEGRATION (MongoDB Instructions)
 * -----------------------------------------
 * To migrate this to a real MongoDB backend:
 * 1. Setup a Node.js/Express server.
 * 2. Define Mongoose Schemas:
 *    - User: { name, email, password, bookings: [ObjectId], preferences: Object }
 *    - Location: { name, category, description, priceLevel, rating, reviews: [ReviewSchema], amenities: [String], coordinates: Object }
 *    - Booking: { userId, itemDetails, type, date }
 * 3. Use 'mongoose.connect(process.env.MONGODB_URI)' in your server entry point.
 * 4. Replace localStorage calls in App.tsx with 'fetch' or 'axios' calls to your API endpoints.
 */

export const getPersonalizedRecommendations = async (userPreferences: string) => {
  const prompt = `Based on these user travel preferences: "${userPreferences}", suggest 4 global travel destinations that would be a perfect match. For each, give a 'name', 'matchScore' (0-100), and a short 'reason'.`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            matchScore: { type: Type.NUMBER },
            reason: { type: Type.STRING }
          },
          required: ["name", "matchScore", "reason"]
        }
      }
    }
  });
  return JSON.parse(response.text || "[]");
};
