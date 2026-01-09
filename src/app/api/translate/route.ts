import { NextRequest, NextResponse } from "next/server";

const LANGUAGE_CODES: Record<string, string> = {
  hindi: "hi",
  tamil: "ta",
  telugu: "te",
  kannada: "kn",
  malayalam: "ml",
  marathi: "mr",
  gujarati: "gu",
  bengali: "bn",
  punjabi: "pa",
  odia: "or",
  urdu: "ur",
  assamese: "as",
  english: "en",
};

async function translateWithMyMemory(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> {
  const sourceCode = LANGUAGE_CODES[sourceLang.toLowerCase()] || "en";
  const targetCode = LANGUAGE_CODES[targetLang.toLowerCase()] || "hi";

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    text
  )}&langpair=${sourceCode}|${targetCode}`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.responseStatus === 200 && data.responseData?.translatedText) {
    return data.responseData.translatedText;
  }

  throw new Error("Translation failed");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, targetLanguages, sourceLanguage = "english" } = body;

    if (!text || !targetLanguages || !Array.isArray(targetLanguages)) {
      return NextResponse.json(
        { error: "Invalid request. Provide text and targetLanguages array." },
        { status: 400 }
      );
    }

    const translations: Record<string, string> = {};

    const translationPromises = targetLanguages.map(async (lang: string) => {
      try {
        const translated = await translateWithMyMemory(
          text,
          sourceLanguage,
          lang
        );
        translations[lang] = translated;
      } catch {
        translations[lang] = `[Translation unavailable for ${lang}]`;
      }
    });

    await Promise.all(translationPromises);

    return NextResponse.json({
      success: true,
      sourceText: text,
      sourceLanguage,
      translations,
    });
  } catch {
    return NextResponse.json(
      { error: "Translation service error. Please try again." },
      { status: 500 }
    );
  }
}
