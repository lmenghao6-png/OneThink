import { LLMProvider, ProviderResponse } from '../types/LLMProvider';
import { OpenAIProvider } from '../providers/OpenAIProvider';
import { ClaudeProvider } from '../providers/ClaudeProvider';
import { GeminiProvider } from '../providers/GeminiProvider';
import { randomUUID } from 'crypto';

export type Mode = 'aggregate' | 'single';

export interface HandleInput {
  requestId: string;
  conversationId?: string | null;
  message: string;
  mode: Mode;
  model: string;
  signal?: AbortSignal;
}

export interface StreamCallbacks {
  onToken: (delta: string) => void;
  onCandidatesReady: (meta: Array<{ id: string; provider: string; latencyMs: number; cost: number }>) => void;
  onIntermediate: (payload: Record<string, unknown>) => void;
  onError: (error: { code: string; message: string }) => void;
  onDone: (final: { conversationId: string; finalAnswer: any; candidatesMeta: Array<any> }) => void;
}

/**
 * 编排器：聚合多 Provider，进行过滤/排序/回退，并支持流式回传。
 */
export class Orchestrator {
  private providers: LLMProvider[];

  public constructor() {
    this.providers = [
      new OpenAIProvider(),
      new ClaudeProvider(),
      new GeminiProvider()
    ];
  }

  /**
   * 非流式一次性返回。
   */
  public async handleOnce(input: HandleInput): Promise<{ conversationId: string; finalAnswer: any; candidatesMeta: any[] }> {
    const start = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const results = await this.invokeAll(input.message, { signal: controller.signal });
      const filtered = this.filterCandidates(results);
      const sorted = this.rankCandidates(filtered);
      const final = sorted[0];
      return {
        conversationId: input.conversationId || randomUUID(),
        finalAnswer: final,
        candidatesMeta: sorted.map(c => ({ id: c.id, provider: c.provider, latencyMs: c.latencyMs, cost: c.cost }))
      };
    } finally {
      clearTimeout(timeout);
      void start;
    }
  }

  /**
   * 流式：先返回候选元信息，再持续返回 tokens，最后返回 done。
   */
  public async handleStream(input: HandleInput, cb: StreamCallbacks): Promise<void> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const results = await this.invokeAll(input.message, { signal: input.signal ?? controller.signal });
      const filtered = this.filterCandidates(results);
      const sorted = this.rankCandidates(filtered);
      cb.onCandidatesReady(sorted.map(c => ({ id: c.id, provider: c.provider, latencyMs: c.latencyMs ?? 0, cost: c.cost ?? 0 })));

      const final = sorted[0];
      // 简化：模拟流式拆分
      const chunks = this.chunkString(final.text, 50);
      for (const chunk of chunks) {
        if (input.signal?.aborted) break;
        await new Promise(r => setTimeout(r, 10));
        cb.onToken(chunk);
      }
      cb.onDone({ conversationId: input.conversationId || randomUUID(), finalAnswer: final, candidatesMeta: sorted.map(c => ({ id: c.id, provider: c.provider, latencyMs: c.latencyMs ?? 0, cost: c.cost ?? 0 })) });
    } catch (e: any) {
      cb.onError({ code: 'INTERNAL', message: e?.message || 'unknown' });
    } finally {
      clearTimeout(timeout);
    }
  }

  private async invokeAll(prompt: string, opts: { signal?: AbortSignal }): Promise<ProviderResponse[]> {
    const tasks = this.providers.map(p => p.send({ prompt }, { timeoutMs: 5000, stream: false, signal: opts.signal }));
    const results = await Promise.allSettled(tasks);
    return results
      .filter(r => r.status === 'fulfilled')
      .map((r: any) => r.value as ProviderResponse)
      .filter(r => !!r && !!r.text);
  }

  private filterCandidates(cands: ProviderResponse[]): ProviderResponse[] {
    const seen = new Set<string>();
    const filtered: ProviderResponse[] = [];
    for (const c of cands) {
      if (!c.text || c.text.trim().length < 5) continue;
      const key = c.text.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      filtered.push(c);
    }
    return filtered;
  }

  private rankCandidates(cands: ProviderResponse[]): ProviderResponse[] {
    return [...cands].sort((a, b) => {
      // 简化：按延迟与成本加权排序，低优先
      const sa = (a.latencyMs ?? 9999) * 0.7 + (a.cost ?? 1) * 0.3;
      const sb = (b.latencyMs ?? 9999) * 0.7 + (b.cost ?? 1) * 0.3;
      return sa - sb;
    });
  }

  private chunkString(s: string, size: number): string[] {
    const out: string[] = [];
    for (let i = 0; i < s.length; i += size) out.push(s.slice(i, i + size));
    return out;
  }
}


