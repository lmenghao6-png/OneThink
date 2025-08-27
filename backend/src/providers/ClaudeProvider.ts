import { LLMProvider, ProviderResponse, ProviderSendOptions } from '../types/LLMProvider';
import { randomUUID } from 'crypto';

export class ClaudeProvider implements LLMProvider {
  public readonly name = 'anthropic';

  public async send(input: { prompt: string }, options: ProviderSendOptions): Promise<ProviderResponse> {
    const start = Date.now();
    await new Promise(r => setTimeout(r, 180));
    const text = `Claude: ${input.prompt}`;
    return {
      id: randomUUID(),
      provider: this.name,
      text,
      tokens: { in: Math.ceil(input.prompt.length / 4), out: Math.ceil(text.length / 4) },
      latencyMs: Date.now() - start,
      cost: 0.0015
    };
  }
}


