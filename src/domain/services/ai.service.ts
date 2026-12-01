export interface AIService {
  generateText(prompt: unknown): Promise<string>;
}
