const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function listModels() {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    try {
        // For some reason listModels isn't directly on genAI in some versions, 
        // but usually it's on the model manager or we can try a simple generation to test.
        // Actually, the SDK doesn't always expose listModels easily in the simplified client.
        // Let's try to just test a few common model names.

        const modelsToTest = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-1.0-pro', 'gemini-pro'];

        console.log("Testing models with key: " + process.env.GOOGLE_API_KEY.substring(0, 10) + "...");

        for (const modelName of modelsToTest) {
            try {
                console.log(`Testing ${modelName}...`);
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Hello");
                const response = await result.response;
                console.log(`✅ SUCCESS: ${modelName} works!`);
                return; // Found one that works
            } catch (error) {
                console.log(`❌ FAILED: ${modelName} - ${error.message.split('\n')[0]}`);
            }
        }
    } catch (error) {
        console.error("Global error:", error);
    }
}

listModels();
