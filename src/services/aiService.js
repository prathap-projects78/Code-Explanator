import { GoogleGenerativeAI } from "@google/generative-ai";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

export const aiService = {
    generateContent: async (prompt) => {
        // 1. Get Key
        const apiKey = localStorage.getItem('gemini_api_key') || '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';
        // ^ Fallback to the user-provided key if not in local storage yet.

        if (!apiKey) {
            throw new Error("API Key not found.");
        }

        // 2. Detect Provider
        const isOpenRouter = apiKey.startsWith('sk-or-');

        if (isOpenRouter) {
            return await generateViaOpenRouter(apiKey, prompt);
        } else {
            return await generateViaGoogle(apiKey, prompt);
        }
    }
};

// --- Providers ---

async function generateViaGoogle(apiKey, prompt) {
    try {
        console.log("Using Google Provider (gemini-1.5-flash)...");
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Google API Error:", error);
        throw error;
    }
}

async function generateViaOpenRouter(apiKey, prompt) {
    const models = [
        "google/gemini-2.0-flash-exp:free",      // Best for code
        "meta-llama/llama-3.3-70b-instruct:free", // Strong fallback
        "mistralai/mistral-nemo:free",           // Reliable, fast
        "huggingfaceh4/zephyr-7b-beta:free"      // Final backup
    ];

    let lastError = null;

    for (const model of models) {
        try {
            console.log(`Attempting OpenRouter model: ${model}...`);
            const response = await fetch(OPENROUTER_API_URL, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                    "HTTP-Referer": window.location.origin,
                    "X-Title": "CodeMentor AI"
                },
                body: JSON.stringify({
                    "model": model,
                    "messages": [{ "role": "user", "content": prompt }]
                })
            });

            if (!response.ok) {
                // If it's a Rate Limit (429) or Service Unavailable (503), try next model
                if (response.status === 429 || response.status === 503) {
                    console.warn(`Model ${model} rate limited/unavailable. Switching...`);
                    continue;
                }

                const errBody = await response.text();
                throw new Error(`OpenRouter Error: ${response.status} ${response.statusText} - ${errBody}`);
            }

            const data = await response.json();
            return data.choices[0].message.content; // Success!

        } catch (error) {
            console.error(`Error with ${model}:`, error);
            lastError = error;
            // For network errors (fetch failed), we also try next model just in case
        }
    }

    // If all failed
    throw lastError || new Error("All AI models are currently busy. Please try again later.");
}
