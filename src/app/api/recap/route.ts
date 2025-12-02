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
      Task: Provide a spoiler-free summary of the book "${bookTitle}" up to ${progressType} ${progressValue}.

      STRICT INTRO FORMAT:
      Start your response EXACTLY with this sentence:
      "Here is a ${summaryLength} summary of ${bookTitle} up to ${progressType} ${progressValue}:"

      Content Rules:
      1. Base the summary ONLY on the actual book's content. NO generic AI templates.
      2. Only cover material up to the user's reading position (${progressType} ${progressValue}).
      3. ABSOLUTELY NO SPOILERS, foreshadowing, or hints about the future.
      4. Match the tone, vibe, and atmosphere of the original book (e.g., dark, humorous, formal, youthful, eerie) without copying lines.
      5. Do NOT invent characters, scenes, or events.

      Guidelines based on Detail Level:
      - If 'short': Provide exactly 1 paragraph. Be vague but cover the main event if any.
      - If 'medium': Provide 3-5 paragraphs. Focus on key events.
      - If 'detailed': Provide a comprehensive recap up to the point.

      Edge Cases:
      - If progress is ~100% (or end of book): Provide a full-book summary.
      - If progress is very low (e.g., page 1 or < 2%): Summarize ONLY what actually happens in that small span, even if minimal. Do not speculate.

      Formatting:
      - Use Markdown.
      - Use **bold** for key names/places.
      - Do NOT use single asterisks * for bold.
      - NO jokes. NO playful tone in the intro.

      ${languageInstruction}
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
