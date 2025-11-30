import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { bookTitle, progressType, progressValue, summaryLength, language, bookLanguage } = body;

        const apiKey = process.env.GOOGLE_API_KEY;

        if (!apiKey) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            return NextResponse.json({
                summary: `[MOCK RESPONSE - NO API KEY FOUND]\n\nPlease set GOOGLE_API_KEY in your .env.local file to generate real summaries.\n\nHere is a mock ${summaryLength} summary of "${bookTitle}" up to ${progressType} ${progressValue}:\n\nIn the early chapters, the protagonist discovers a hidden world... (This is a placeholder).`
            });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const languageInstruction = language === 'english' && bookLanguage && bookLanguage !== 'en' && bookLanguage !== 'eng'
            ? '\n\nIMPORTANT: Provide the summary in ENGLISH, even though the book is in another language.'
            : language === 'original' && bookLanguage && bookLanguage !== 'en' && bookLanguage !== 'eng'
                ? `\n\nIMPORTANT: Provide the summary in the ORIGINAL LANGUAGE of the book (language code: ${bookLanguage}).`
                : '';

        const prompt = `
      You are a helpful reading assistant. 
      The user is reading the book "${bookTitle}".
      They have reached ${progressType} ${progressValue}.
      
      Please provide a ${summaryLength} summary of the book UP TO this point.
      
      CRITICAL RULES:
      1. DO NOT spoil anything that happens AFTER this point.
      2. If the progress point is very early, just summarize the beginning.
      3. If the progress point is near the end, summarize the main plot points up to there.
      4. Keep the tone engaging but factual.
      5. The summary should be concise but informative.${languageInstruction}
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const summary = response.text();

        return NextResponse.json({ summary });
    } catch (error) {
        console.error('Recap Generation Error:', error);
        return NextResponse.json(
            { error: 'Failed to generate summary' },
            { status: 500 }
        );
    }
}
