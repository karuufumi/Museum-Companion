import { Injectable } from '@nestjs/common';
import { ChromaClient } from 'chromadb';
import { DefaultEmbeddingFunction } from '@chroma-core/default-embed';

@Injectable()
export class ChromaService {
  private readonly client = new ChromaClient({
    path: process.env.CHROMA_URL ?? 'http://localhost:8000',
  });

  private readonly embeddingFunction = new DefaultEmbeddingFunction();

  async getArtworkCollection() {
    return this.client.getOrCreateCollection({
      name: 'museum_artworks',
      embeddingFunction: this.embeddingFunction,
    });
  }

  async upsertArtwork(
    id: string,
    document: string,
    metadata: Record<string, any>,
  ) {
    const collection = await this.getArtworkCollection();

    await collection.upsert({
      ids: [id],
      documents: [document],
      metadatas: [metadata],
    });
  }

  async queryArtworks(query: string, limit = 5) {
    const collection = await this.getArtworkCollection();

    return collection.query({
      queryTexts: [query],
      nResults: limit,
    });
  }
}
