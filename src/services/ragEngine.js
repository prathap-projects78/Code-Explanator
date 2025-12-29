import knowledgeBase from '../data/knowledgeBase.json';
import { aiService } from './aiService';

// Simple "Medium" RAG implementation
// In a real app, this would use embeddings (e.g., TensorFlow.js or an API)
// Here we use a keyword/scoring match for demonstration.

export const ragEngine = {
    // 1. Chunking (Simulated as we are using pre-chunked JSON for this demo)
    chunkCode: (code) => code,

    // 2. Retrieval
    retrieve: (query, codeContext) => {
        const queryTokens = query.toLowerCase().split(/\s+/);

        // Score each document based on token capability
        const scoredDocs = knowledgeBase.map(doc => {
            let score = 0;

            // Match against query keywords
            queryTokens.forEach(token => {
                if (doc.content.toLowerCase().includes(token) || doc.keywords.includes(token)) {
                    score += 2;
                }
            });

            // Boost if relevant to the code context (mock heuristics)
            if (codeContext.includes('for') && doc.keywords.includes('loop')) score += 1;
            if (codeContext.includes('useState') && doc.keywords.includes('react')) score += 1;

            return { ...doc, score };
        });

        // Return top 3 matches with score > 0
        return scoredDocs
            .filter(doc => doc.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
    },

    // 3. Generation / Prompt Augmentation
    generateAnalysis: async (query, code) => {
        // 1. Retrieve Context
        const contextDocs = ragEngine.retrieve(query, code);

        // 2. Try Real API (if key exists)
        try {
            // Check if key exists (simulated check as we can't access localStorage directly in node but this runs in browser)
            // In browser execution, geminiService checks localStorage. 
            // We will try/catch the service call.

            let prompt = `Role: You are an elite AI Coding Assistant.

INSTRUCTIONS:
1. You have access to the user's current code in the editor (see "User Code" below).
2. You must answer the "User Query" based on that code.
3. If the user asks to "fix" or "debug", you MUST analyze the "User Code" line-by-line.
4. If the "User Code" is empty or default, kindly ask them to write code in the editor.
5. Use the "Relevant Knowledge Base" only if helpful.

Relevant Knowledge Base:
${contextDocs.map(d => `- [${d.category}] ${d.content}`).join('\n')}

______________________
USER CODE (Target for analysis):
\`\`\`javascript
${code}
\`\`\`
______________________

USER QUERY:
"${query}"

OUTPUT FORMAT (JSON ONLY):
{
  "content": "Markdown response...",
  "issues": ["Bug 1", "Optimization Tip 2"]
}
IMPORTANT: Return purely valid JSON inside. No code fences.`;

            const responseText = await aiService.generateContent(prompt);
            let data;
            try {
                const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
                data = JSON.parse(cleanJson);
            } catch (e) {
                console.warn("JSON Parse Error, using raw text:", e);
                // Fallback: Use the whole text as content if JSON parsing fails
                data = {
                    content: responseText,
                    issues: ["Response format was unstructured."]
                };
            }

            return {
                role: 'ai',
                content: data.content || responseText,
                analysis: {
                    explanation: "Analysis provided by AI.",
                    issues: data.issues || []
                }
            };

        } catch (err) {
            console.warn("API Error:", err);

            // 3. Fallback: Show Error Message

            // Helpful message logic
            let errorMsg = err.message || "Unknown error";
            if (errorMsg.includes("401")) errorMsg = "Invalid API Key. Please update it in Settings.";
            if (errorMsg.includes("429")) errorMsg = "Rate limit exceeded. Please wait or change model.";
            if (errorMsg.includes("Failed to fetch")) errorMsg = "Network Error. Check your internet connection.";

            let responseContent = `**AI Service Error** ❌\n\n${errorMsg}\n\n*Using offline knowledge base for basic tips:*`;
            let issues = ["System Error: AI unavailable"];

            if (contextDocs.length > 0) {
                contextDocs.forEach(doc => { responseContent += `\n- **${doc.category}**: ${doc.content}`; });
                if (contextDocs.some(d => d.keywords.includes('loop'))) issues.push("Check for infinite loops.");
                if (contextDocs.some(d => d.keywords.includes('react'))) issues.push("Verify state immutability.");
            } else {
                responseContent += "\n\nStandard best practices apply.";
            }

            return {
                role: 'ai',
                content: responseContent,
                analysis: {
                    explanation: "Error encountered. Showing fallback tips.",
                    issues: issues
                }
            };
        }
    }
};
