import "server-only";

/**
 * Provider-agnostic LLM client.
 *
 * Slices (agents, skills, ...) should call `chatCompletion` instead of
 * talking to a vendor SDK directly, so provider choice stays a shared
 * concern. Configure the default provider via env:
 *
 *   LLM_PROVIDER   = "openai" | "anthropic" | "openai-compatible"
 *   LLM_API_KEY    = provider API key
 *   LLM_BASE_URL   = optional override (OpenAI-compatible gateways)
 *   LLM_MODEL      = default model id
 */

export type ChatRole = "system" | "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface ChatCompletionRequest {
  messages: ChatMessage[];
  model?: string;
  temperature?: number;
  maxTokens?: number;
  /** Overrides LLM_PROVIDER for a single call. */
  provider?: "openai" | "anthropic" | "openai-compatible";
}

export interface ChatCompletionResult {
  text: string;
  model: string;
  provider: string;
  usage?: { inputTokens?: number; outputTokens?: number };
}

export class LlmError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "LlmError";
  }
}

export async function chatCompletion(
  request: ChatCompletionRequest,
): Promise<ChatCompletionResult> {
  const provider = request.provider ?? (process.env.LLM_PROVIDER as never);
  if (!provider) {
    throw new LlmError(
      "No LLM provider configured. Set LLM_PROVIDER (or pass provider) — the LLM client is wired for future features but has no active provider in this template.",
    );
  }

  // Vendor adapters land with the features that need them (agents/skills).
  // Keeping the switch here makes provider support additive per-slice.
  switch (provider) {
    case "openai":
    case "openai-compatible":
    case "anthropic":
      throw new LlmError(
        `Provider "${provider}" adapter is not implemented yet — it ships together with the first feature that calls the LLM.`,
      );
    default:
      throw new LlmError(`Unknown LLM provider: ${String(provider)}`);
  }
}
