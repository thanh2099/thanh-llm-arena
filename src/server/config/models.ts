import type { ModelId, ProtocolFormat, ProviderId, ProviderOverride } from '../../shared/types';

export interface ProviderEndpointSpec {
  provider: ProviderId;
  protocol: ProtocolFormat;
  targetModel: string;
  endpointUrl: string;
}

export interface ModelCatalogEntry {
  id: ModelId;
  name: string;
  badge: string;
  description: string;
  supportsVision: boolean;
  supportsReasoning: boolean;
  supportsImageGeneration?: boolean;
  primary: ProviderEndpointSpec;
  fallbacks: ProviderEndpointSpec[];
}

export const MODEL_CATALOG: ModelCatalogEntry[] = [
  {
    id: 'auto',
    name: 'Auto',
    badge: 'SMART ROUTER',
    description: 'Automatically selects the best model for coding, reasoning, or vision tasks',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'gemini',
      protocol: 'gemini',
      targetModel: 'gemini-3.8-flash',
      endpointUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:streamGenerateContent',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'google/gemini-3.8-flash',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'beam-free',
    name: 'Beam Free',
    badge: '501B-A23B',
    description: 'Reflection Beam 1.0 501B MoE reasoning and general assistant model',
    supportsVision: false,
    supportsReasoning: true,
    primary: {
      provider: 'opencode-go',
      protocol: 'openai',
      targetModel: 'beam-free',
      endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'reflection/beam-1.0-501b-a23b',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
    ],
  },
  {
    id: 'deepseek-v4.1-flash',
    name: 'DeepSeek V4.1 Flash',
    badge: 'REASONING',
    description: 'High-speed reasoning and software engineering specialist with 1M context',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'opencode-go',
      protocol: 'openai',
      targetModel: 'deepseek-v4.1-flash',
      endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'deepseek/deepseek-v4.1-flash',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'glm-5.3-flash',
    name: 'GLM-5.3-Flash',
    badge: 'AGENTIC',
    description: 'Native multimodal GLM model for coding and long-horizon agent tasks',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'opencode-go',
      protocol: 'openai',
      targetModel: 'glm-5.3-flash',
      endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'z-ai/glm-5.3-flash',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
    ],
  },
  {
    id: 'space-bunny',
    name: 'Space Bunny',
    badge: 'PREVIEW',
    description: 'Anonymous preview reasoning model for coding, agentic tasks, and multimodal input',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'opencode-go',
      protocol: 'openai',
      targetModel: 'minimax-m3.1-flash-free',
      endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'deepseek/deepseek-v4.1-flash',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash',
    badge: 'MULTIMODAL',
    description: "Google's intelligent Flash model for software engineering and multimodal workflows",
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'gemini',
      protocol: 'gemini',
      targetModel: 'gemini-3.8-flash',
      endpointUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:streamGenerateContent',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'google/gemini-3.8-flash',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'opencode-go',
        protocol: 'anthropic',
        targetModel: 'qwen3.8-flash',
        endpointUrl: 'https://opencode.ai/inference/go/anthropic/v1/messages',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'qwen3.8-flash',
    name: 'Qwen3.8 Flash',
    badge: 'VISION-LANG',
    description: 'Qwen vision-language model for visual reasoning, documents, and coding',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'opencode-go',
      protocol: 'anthropic',
      targetModel: 'qwen3.8-flash',
      endpointUrl: 'https://opencode.ai/inference/go/anthropic/v1/messages',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'qwen/qwen3.8-flash',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'gemini-4-hydrogen',
    name: 'Gemini 4 Hydrogen',
    badge: 'REASONING',
    description: 'Next-gen Google reasoning model via OpenRouter with thinking traces',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'openrouter',
      protocol: 'openai',
      targetModel: 'google/gemini-4-hydrogen',
      endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'gemini',
        protocol: 'gemini',
        targetModel: 'gemini-3.8-flash',
        endpointUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:streamGenerateContent',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'kimi-k3',
    name: 'Kimi K3',
    badge: 'REASONING',
    description: 'Moonshot AI Kimi K3 reasoning and coding model via OpenRouter',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'openrouter',
      protocol: 'openai',
      targetModel: 'moonshotai/kimi-k3',
      endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'gpt-6-luna',
    name: 'GPT-6 Luna',
    badge: 'RESPONSES',
    description: 'OpenAI GPT-6 Luna via OpenCode Go Responses API with OpenRouter fallback',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'opencode-go',
      protocol: 'openai-responses',
      targetModel: 'gpt-6-luna',
      endpointUrl: 'https://opencode.ai/inference/go/openai/v1/responses',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'openai/gpt-6-luna',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'gemini-4-argon',
    name: 'Gemini 4 Argon',
    badge: 'OPENCODE GO',
    description: 'Google Gemini 4 Argon via OpenCode Go Chat Completions API with OpenRouter fallback',
    supportsVision: true,
    supportsReasoning: true,
    primary: {
      provider: 'opencode-go',
      protocol: 'openai',
      targetModel: 'gemini-4-argon',
      endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openai',
        targetModel: 'google/gemini-4-argon',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'opencode-go',
        protocol: 'openai',
        targetModel: 'glm-5.3-flash',
        endpointUrl: 'https://opencode.ai/inference/go/openai/v1/chat/completions',
      },
    ],
  },
  {
    id: 'gemini-image',
    name: 'Gemini 3.1 Image Gen',
    badge: 'IMAGE GEN',
    description: 'Generate high-resolution banners, logos, and artwork via Gemini Image on OpenRouter',
    supportsVision: true,
    supportsReasoning: true,
    supportsImageGeneration: true,
    primary: {
      provider: 'openrouter',
      protocol: 'openrouter-image',
      targetModel: 'google/gemini-3.1-flash-lite-image',
      endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
    },
    fallbacks: [
      {
        provider: 'openrouter',
        protocol: 'openrouter-image',
        targetModel: 'google/gemini-3.1-flash-image',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
      {
        provider: 'openrouter',
        protocol: 'openrouter-image',
        targetModel: 'google/gemini-2.5-flash-image',
        endpointUrl: 'https://openrouter.ai/api/v1/chat/completions',
      },
    ],
  },
];

export interface ResolvedModelRoute {
  resolvedModelId: Exclude<ModelId, 'auto'>;
  resolvedModelName: string;
  primary: ProviderEndpointSpec;
  fallbacks: ProviderEndpointSpec[];
}

const IMAGE_GEN_ACTION_REGEX =
  /\b(generate|create|draw|make|design|render|paint|produce|illustrate|sketch)\b[\s\S]{0,40}\b(an?\s+)?(image|picture|photo|photograph|logo|banner|icon|artwork|illustration|poster|avatar|wallpaper|graphic|thumbnail|cover)\b/i;
const IMAGE_OF_REGEX = /\b(image|picture|photo|artwork|illustration|banner|logo)\s+(of|with|for|featuring|showing)\b/i;
const CODE_INTENT_REGEX =
  /\b(html|css|svg|react|code|script|python|javascript|typescript|landing page|component|website|dashboard|app|function|powershell|bash|sql|algorithm)\b/i;

export function isImageGenerationPrompt(prompt: string): boolean {
  const trimmed = prompt.trim();
  if (!trimmed) return false;
  if (CODE_INTENT_REGEX.test(trimmed)) return false;
  return IMAGE_GEN_ACTION_REGEX.test(trimmed) || IMAGE_OF_REGEX.test(trimmed);
}

export function classifyAutoModel(prompt: string, hasImageAttachment: boolean): Exclude<ModelId, 'auto'> {
  if (isImageGenerationPrompt(prompt)) return 'gemini-image';
  if (hasImageAttachment) return 'gemini-3.8-flash';
  const lower = prompt.toLowerCase();
  if (
    /\b(typescript|react|javascript|python|rust|golang|c\+\+|java|sql|algorithm|function|bug|refactor|landing page|dashboard|game|fullstack|storefront|code|html|css|script|powershell|power shell|bash|shell|terminal|sh|zsh|command|cmd|bat|batch|regex|json|yaml|api|backend|frontend|query|git|docker)\b/.test(
      lower
    )
  ) {
    return 'deepseek-v4.1-flash';
  }
  if (/\b(prove|math|theorem|logic|step by step|analyze|architecture|benchmark)\b/.test(lower)) {
    return 'glm-5.3-flash';
  }
  return 'glm-5.3-flash';
}

export function resolveModelRoute(
  modelId: ModelId,
  promptText: string,
  hasImageAttachment: boolean,
  providerOverride: ProviderOverride = 'auto'
): ResolvedModelRoute {
  let targetId: Exclude<ModelId, 'auto'> =
    modelId === 'auto' ? classifyAutoModel(promptText, hasImageAttachment) : modelId;

  let entry = MODEL_CATALOG.find((m) => m.id === targetId) ?? MODEL_CATALOG[5];
  if (isImageGenerationPrompt(promptText) && !entry.supportsImageGeneration) {
    targetId = 'gemini-image';
    entry = MODEL_CATALOG.find((m) => m.id === targetId) ?? entry;
  } else if (hasImageAttachment && !entry.supportsVision) {
    targetId = 'gemini-3.8-flash';
    entry = MODEL_CATALOG.find((m) => m.id === targetId) ?? MODEL_CATALOG[5];
  }
  const allSpecs = [entry.primary, ...entry.fallbacks];

  if (providerOverride !== 'auto') {
    const matching = allSpecs.find((s) => s.provider === providerOverride);
    if (matching) {
      return {
        resolvedModelId: targetId,
        resolvedModelName: entry.name,
        primary: matching,
        fallbacks: [],
      };
    }
  }

  return {
    resolvedModelId: targetId,
    resolvedModelName: entry.name,
    primary: entry.primary,
    fallbacks: entry.fallbacks,
  };
}
