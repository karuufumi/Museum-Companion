// src/recommender/gemini.service.ts
import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class GeminiService {
  private readonly ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  async explainRecommendation(userQuery: string, artworkContext: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
You are a helpful museum companion assistant.

User interest:
${userQuery}

Recommended artworks:
${artworkContext}

Write a short, warm explanation for why these artworks are recommended.
Keep it under 90 words.
`,
    });

    return response.text ?? 'These artworks match your interests and are good choices for your visit.';
  }
}
