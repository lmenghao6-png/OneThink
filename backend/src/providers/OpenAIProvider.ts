import { LLMProvider, ProviderResponse, ProviderSendOptions } from '../types/LLMProvider';
import { randomUUID } from 'crypto';

/**
 * OpenAI Provider 示例（MVP：用占位实现，真实实现接入官方 SDK 或 HTTP）
 */
export class OpenAIProvider implements LLMProvider {
  public readonly name = 'openai';

  public async send(input: { prompt: string }, options: ProviderSendOptions): Promise<ProviderResponse> {
    const start = Date.now();
    await new Promise(r => setTimeout(r, 120));
    const text = `OpenAI: ${input.prompt}`;
    return {
      id: randomUUID(),
      provider: this.name,
      text,
      tokens: { in: Math.ceil(input.prompt.length / 4), out: Math.ceil(text.length / 4) },
      latencyMs: Date.now() - start,
      cost: 0.001
    };
  }
}


