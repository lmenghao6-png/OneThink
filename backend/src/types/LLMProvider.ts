export interface ProviderSendOptions {
  timeoutMs: number;
  stream?: boolean;
  signal?: AbortSignal;
}

export interface ProviderResponse {
  id: string;
  provider: string;
  text: string;
  tokens?: { in: number; out: number };
  latencyMs?: number;
  cost?: number;
}

/**
 * LLM Provider 接口定义
 */
export interface LLMProvider {
  name: string;
  send(input: { prompt: string }, options: ProviderSendOptions): Promise<ProviderResponse>;
}


