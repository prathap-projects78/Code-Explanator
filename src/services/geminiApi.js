import { GoogleGenerativeAI } from "@google/generative-ai";

export const geminiService = {
    generateContent: async (prompt) => {
        const apiKey = localStorage.getItem('gemini_api_key');
        if (!apiKey) {
            throw new Error("API Key not found. Please set it in Settings.");
        }

        try {
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error("Gemini API Error:", error);
            throw error;
        }
    }
};
