import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;

let genAI: GoogleGenerativeAI | null = null;

function getClient(): GoogleGenerativeAI {
    if (!genAI) {
        if (!API_KEY || API_KEY === '여기에_API_KEY_입력') {
            throw new Error('Gemini API Key가 설정되지 않았습니다. .env 파일을 확인해주세요.');
        }
        genAI = new GoogleGenerativeAI(API_KEY);
    }
    return genAI;
}

/**
 * 한글 HTML 콘텐츠를 영문으로 번역합니다.
 * HTML 태그와 인라인 스타일은 그대로 유지합니다.
 */
export async function translateHtml(koHtml: string): Promise<string> {
    const client = getClient();
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are a professional Korean-to-English translator for a high-end Japanese sushi restaurant training manual.

Translate the FOLLOWING Korean HTML content to English.

STRICT CONSTRAINTS (CRITICAL):
1. Preserve ALL HTML tags exactly as-is (e.g., <span>, <div>, <br />, <br>). NEVER remove them.
2. Preserve ALL inline attributes like style="color: ..." or class="..." exactly as-is.
3. Preserve ALL emoji characters exactly as-is.
4. DO NOT add extra whitespace, <br> tags, or newlines that aren't in the original.
5. Translate the text into a DIRECT, SIMPLE, and ACCURATE English version. Prioritize matching the original Korean meaning and structure exactly. Avoid "improving" or adding flowery language.
6. Double-check for typos (e.g., use "order" not "oder", "isn't" not "is't").
7. Return ONLY the translated HTML content. No markdown formatting, no code blocks ( \`\`\` ), no "Here is the translation".

Korean HTML to translate:
${koHtml}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    return text.trim();
}
