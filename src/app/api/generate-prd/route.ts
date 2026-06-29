import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { generatePrompt } from "@/lib/prompt";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { organ, answers } = body;

    if (!organ || !answers) {
      return NextResponse.json(
        { message: "기관(organ)과 답변(answers) 정보가 누락되었습니다." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY environment variable is not defined");
      return NextResponse.json(
        { message: "AI 선생님 설정(API Key)이 올바르지 않습니다. 관리자에게 문의하세요." },
        { status: 500 }
      );
    }

    const modelName = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

    // Generate the prompt using the prompt template
    const prompt = generatePrompt(organ, answers);

    // Initialize Google Gemini AI client
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });

    // Call Gemini API
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const markdown = response.text();

    return NextResponse.json({ markdown });
  } catch (error: unknown) {
    console.error("Error generating PRD with Gemini:", error);
    return NextResponse.json(
      { message: "AI 선생님이 잠시 쉬는 중이에요. 다시 시도해 보세요!" },
      { status: 500 }
    );
  }
}
