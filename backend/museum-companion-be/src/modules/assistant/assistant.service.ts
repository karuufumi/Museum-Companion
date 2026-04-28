import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AssistantService {
  private ai: GoogleGenAI;

  constructor(private readonly prisma: PrismaService) {
    this.ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  async ask(question: string) {
    const artworks = await this.retrieveRelevantArtworks(question);

    const prompt = this.buildPrompt(question, artworks);

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return {
      answer: response.text,
      retrievedArtworks: artworks.map((artwork) => ({
        id: artwork.id,
        title: artwork.title,
        artist: artwork.artist?.name,
        imageUrl: artwork.imageUrl,
        thumbnailUrl: artwork.thumbnailUrl,
      })),
    };
  }

  private async retrieveRelevantArtworks(question: string) {
    const keywords = question
      .toLowerCase()
      .split(/\s+/)
      .filter((word) => word.length > 2);

    return this.prisma.artwork.findMany({
      where: {
        OR: [
          {
            title: {
              contains: question,
              mode: 'insensitive',
            },
          },
          {
            summary: {
              contains: question,
              mode: 'insensitive',
            },
          },
          {
            medium: {
              contains: question,
              mode: 'insensitive',
            },
          },
          {
            tags: {
              hasSome: keywords,
            },
          },
          {
            artist: {
              name: {
                contains: question,
                mode: 'insensitive',
              },
            },
          },
        ],
      },
      include: {
        artist: true,
        transcriptSegments: true,
      },
      take: 5,
    });
  }

  private buildPrompt(question: string, artworks: any[]) {
    return `
You are a warm, helpful museum companion assistant for a mobile museum app.

The user asked:
"${question}"

Relevant museum data:
${JSON.stringify(artworks, null, 2)}

Rules:
- Answer only using the provided museum data.
- If the data is not enough, say that the app does not have enough information yet.
- Be concise and friendly.
- Mention artwork titles when relevant.
- Do not invent artists, years, locations, or historical facts.

Answer:
`;
  }
}
