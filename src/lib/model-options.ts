export type AiProviderId = "openai" | "gemini" | "mistral";

export type AiModelOption = {
  description: string;
  geminiThinkingLevel?: "medium" | "high";
  id: string;
  /** Explicit Mistral reasoning level; models without it keep the provider default. */
  mistralReasoningEffort?: "low" | "medium" | "high";
  inputUsdPerMillionTokens: number;
  label: string;
  outputUsdPerMillionTokens: number;
  price: string;
  provider: AiProviderId;
  providerModel: string;
  reasoningEffort?: AiReasoningEffort;
  reasoningEfforts?: readonly AiReasoningEffort[];
  supportsTemperature?: boolean;
};

export const aiReasoningEfforts = ["low", "medium", "high", "xhigh", "max"] as const;
export type AiReasoningEffort = (typeof aiReasoningEfforts)[number];
export const DEFAULT_AI_REASONING_EFFORT: AiReasoningEffort = "medium";
export const DEFAULT_AI_TEMPERATURE = 0.3;
export const DEFAULT_AI_MODEL_ID = "gpt-6.2-sol";
export const DEFAULT_GEMINI_MODEL_ID = "gemini-4-hydrogen";

// AI_MODEL_QUALITY_GUIDANCE explains the practical quality and review tradeoff shared by AI surfaces.
export const AI_MODEL_QUALITY_GUIDANCE =
  "Silnější modely obvykle zachytí více souvislostí. Menším a levnějším modelům může uniknout více detailů, úkolů nebo důkazů; žádný model nezaručuje úplnost.";

export const aiModelIds = [
  "gpt-6.2-sol", "gpt-6.3-astra", "gemini-3.8-flash", "gemini-4-hydrogen", "gemini-4-neon", "gemini-4-carbon",
  "mistral-small-2603", "mistral-large-4"
] as const;

export const legacyAiModelOptions: AiModelOption[] = [
  {
    description: "Nejsilnější GPT-5.6 model pro nejnáročnější zápisy, důkazy a práci s dlouhým přepisem; používá reasoning XHigh.",
    id: "gpt-5.6-sol",
    inputUsdPerMillionTokens: 4,
    label: "GPT-5.6 Sol · XHigh",
    outputUsdPerMillionTokens: 20,
    price: "$4.00 input / $20.00 output za 1M tokenů",
    provider: "openai",
    providerModel: "gpt-5.6-sol",
    reasoningEffort: "xhigh",
    supportsTemperature: false
  },
  {
    description: "Vyvážený GPT-5.6 model pro kvalitní zápisy a složitější práci s dlouhými přepisy; používá reasoning High.",
    id: "gpt-5.6-terra",
    inputUsdPerMillionTokens: 2,
    label: "GPT-5.6 Terra · High",
    outputUsdPerMillionTokens: 12,
    price: "$2.00 input / $12.00 output za 1M tokenů",
    provider: "openai",
    providerModel: "gpt-5.6-terra",
    reasoningEffort: "high",
    supportsTemperature: false
  },
  {
    description: "Úsporný GPT-5.6 model pro strukturované výstupy a vysoký objem; používá reasoning XHigh.",
    id: "gpt-5.6-luna",
    inputUsdPerMillionTokens: 0.2,
    label: "GPT-5.6 Luna · XHigh",
    outputUsdPerMillionTokens: 1.2,
    price: "$0.20 input / $1.20 output za 1M tokenů",
    provider: "openai",
    providerModel: "gpt-5.6-luna",
    reasoningEffort: "xhigh",
    supportsTemperature: false
  },
  {
    description: "Rychlý Google model s explicitním thinking Medium pro vícekrokové zápisy a strukturované výstupy.",
    geminiThinkingLevel: "medium",
    id: "gemini-3.6-flash",
    inputUsdPerMillionTokens: 1.5,
    label: "Gemini 3.6 Flash · Thinking",
    outputUsdPerMillionTokens: 7.5,
    price: "$1.50 input / $7.50 output za 1M tokenů",
    provider: "gemini",
    providerModel: "gemini-3.6-flash",
    supportsTemperature: false
  },
  {
    description: "Osvědčený rychlý Google model pro zápisy a strukturované výstupy; používá thinking Medium.",
    geminiThinkingLevel: "medium",
    id: "gemini-3.8-flash",
    inputUsdPerMillionTokens: 1.5,
    label: "Gemini 3.8 Flash · Thinking Medium",
    outputUsdPerMillionTokens: 7.5,
    price: "$1.50 input / $7.50 output za 1M tokenů (do 31. 12. 2026 poloviční zaváděcí cena)",
    provider: "gemini",
    providerModel: "gemini-3.8-flash",
    supportsTemperature: false
  },
  {
    description: "Nejsilnější OpenAI model s nižším reasoning úsilím pro rychlejší náročné zápisy.",
    id: "gpt-6-astra-low",
    inputUsdPerMillionTokens: 10,
    label: "GPT-6 Astra · Low",
    outputUsdPerMillionTokens: 50,
    price: "$10.00 input / $50.00 output za 1M tokenů",
    provider: "openai",
    providerModel: "gpt-6-astra",
    reasoningEffort: "low",
    supportsTemperature: false
  },
  {
    description: "Nejsilnější OpenAI model s vyváženým reasoning úsilím pro důležité a složité hovory.",
    id: "gpt-6-astra-medium",
    inputUsdPerMillionTokens: 10,
    label: "GPT-6 Astra · Medium",
    outputUsdPerMillionTokens: 50,
    price: "$10.00 input / $50.00 output za 1M tokenů",
    provider: "openai",
    providerModel: "gpt-6-astra",
    reasoningEffort: "medium",
    supportsTemperature: false
  },
  {
    description: "Úsporný Mistral model pro rychlé strukturované zápisy a větší objem hovorů.",
    id: "mistral-small-2603",
    inputUsdPerMillionTokens: 0.15,
    label: "Mistral Small 4",
    outputUsdPerMillionTokens: 0.6,
    price: "$0.15 input / $0.60 output za 1M tokenů",
    provider: "mistral",
    providerModel: "mistral-small-2603",
    supportsTemperature: true
  },
  {
    description: "Výkonný Mistral model pro složitější zápisy a práci s rozsáhlým kontextem.",
    id: "mistral-large-2512",
    inputUsdPerMillionTokens: 0.5,
    label: "Mistral Large 3",
    outputUsdPerMillionTokens: 1.5,
    price: "$0.50 input / $1.50 output za 1M tokenů",
    provider: "mistral",
    providerModel: "mistral-large-2512",
    supportsTemperature: true
  },
  {
    id: "gpt-6.1-sol", label: "GPT-6.1 Sol", provider: "openai", providerModel: "gpt-6.1-sol",
    description: "Vyvážený model pro zápisy a práci s dlouhým přepisem.",
    inputUsdPerMillionTokens: 2, outputUsdPerMillionTokens: 10,
    price: "$2.00 input / $10.00 output za 1M tokenů",
    reasoningEffort: "medium", reasoningEfforts: aiReasoningEfforts, supportsTemperature: false
  },
  {
    id: "gpt-6-astra", label: "GPT-6 Astra", provider: "openai", providerModel: "gpt-6-astra",
    description: "Silný model pro složité hovory, souvislosti a důkazy.",
    inputUsdPerMillionTokens: 10, outputUsdPerMillionTokens: 50,
    price: "$10.00 input / $50.00 output za 1M tokenů",
    reasoningEffort: "medium", reasoningEfforts: aiReasoningEfforts, supportsTemperature: false
  }
];

export const aiModelOptions: AiModelOption[] = [
  {
    id: "gpt-6.2-sol", label: "GPT-6.2 Sol", provider: "openai", providerModel: "gpt-6.2-sol",
    description: "Vyvážený model pro zápisy a práci s dlouhým přepisem.",
    inputUsdPerMillionTokens: 2, outputUsdPerMillionTokens: 10,
    price: "$2.00 input / $10.00 output za 1M tokenů",
    reasoningEffort: "medium", reasoningEfforts: aiReasoningEfforts, supportsTemperature: false
  },
  {
    id: "gpt-6.3-astra", label: "GPT-6.3 Astra", provider: "openai", providerModel: "gpt-6.3-astra",
    description: "Nejsilnější OpenAI model pro složité hovory, souvislosti a důkazy.",
    inputUsdPerMillionTokens: 8, outputUsdPerMillionTokens: 40,
    price: "$8.00 input / $40.00 output za 1M tokenů",
    reasoningEffort: "medium", reasoningEfforts: aiReasoningEfforts, supportsTemperature: false
  },
  ...legacyAiModelOptions.filter((option) => option.id === "gemini-3.8-flash")
    .map((option) => ({ ...option, supportsTemperature: true })),
  {
    id: "gemini-4-hydrogen", label: "Gemini 4 Hydrogen", provider: "gemini", providerModel: "gemini-4-hydrogen",
    description: "Rychlý a úsporný model Gemini 4 pro běžné zápisy a strukturované výstupy; používá thinking Medium.",
    inputUsdPerMillionTokens: 1.5, outputUsdPerMillionTokens: 7.5,
    price: "$1.50 input / $7.50 output za 1M tokenů",
    geminiThinkingLevel: "medium", supportsTemperature: false
  },
  {
    id: "gemini-4-neon", label: "Gemini 4 Neon", provider: "gemini", providerModel: "gemini-4-neon",
    description: "Silný a rychlý model Gemini 4 pro delší a složitější hovory; používá thinking Medium.",
    inputUsdPerMillionTokens: 3, outputUsdPerMillionTokens: 15,
    price: "$3.00 input / $15.00 output za 1M tokenů, jen placený účet Google AI",
    geminiThinkingLevel: "medium", supportsTemperature: false
  },
  {
    id: "gemini-4-carbon", label: "Gemini 4 Carbon", provider: "gemini", providerModel: "gemini-4-carbon",
    description: "Model Google s nejhlubším uvažováním pro nejnáročnější rozbory; používá thinking Medium.",
    inputUsdPerMillionTokens: 4, outputUsdPerMillionTokens: 20,
    price: "$4.00 input / $20.00 output za 1M tokenů, jen placený účet Google AI",
    geminiThinkingLevel: "medium", supportsTemperature: false
  },
  ...legacyAiModelOptions.filter((option) => option.id === "mistral-small-2603"),
  {
    id: "mistral-large-4", label: "Mistral Large 4", provider: "mistral", providerModel: "mistral-large-4",
    description: "Nejsilnější Mistral model pro složitější zápisy a rozsáhlý kontext; používá reasoning Medium.",
    inputUsdPerMillionTokens: 0.7, outputUsdPerMillionTokens: 2.1,
    price: "$0.70 input / $2.10 output za 1M tokenů",
    mistralReasoningEffort: "medium", supportsTemperature: true
  }
];

// getActiveAiModelOption restricts new requests to the current picker catalogue.
export function getActiveAiModelOption(modelId: string) {
  return aiModelOptions.find((option) => option.id === modelId) ?? null;
}

// resolveNewAiModelSelection rejects unsupported effort instead of silently changing a request.
export function resolveNewAiModelSelection(modelId: string, effort?: unknown) {
  const option = getActiveAiModelOption(modelId);
  return option && applyReasoningEffort(option, effort);
}

// resolveKnownAiModelSelection also accepts retired models, only to rebuild the snapshot of an already accepted request.
export function resolveKnownAiModelSelection(modelId: string, effort?: unknown) {
  const option = getAiModelOption(modelId);
  return option && applyReasoningEffort(option, effort);
}

// applyReasoningEffort binds one supported effort to the model or rejects the combination.
function applyReasoningEffort(option: AiModelOption, effort?: unknown): AiModelOption | null {
  if (option.reasoningEfforts) {
    const reasoningEffort = effort ?? DEFAULT_AI_REASONING_EFFORT;
    return option.reasoningEfforts.includes(reasoningEffort as AiReasoningEffort)
      ? { ...option, reasoningEffort: reasoningEffort as AiReasoningEffort } : null;
  }
  return effort === undefined || effort === null ? option : null;
}

export const openAiModelOptions = aiModelOptions.filter((option) => option.provider === "openai");

export const sonioxRealtimeModelOptions = [
  {
    description: "Nejnovější Soniox realtime STT model pro živé titulky, nízkou latenci a rozpoznání mluvčích.",
    id: "stt-rt-v6",
    label: "Soniox realtime v6",
    price: "Soniox účtuje STT zvlášť podle jejich aktuálního API ceníku."
  }
] as const;

export const sonioxRealtimeModelIds = ["stt-rt-v6"] as const;

// Older realtime models that saved settings may still name; Soniox retires v5 on 15.12.2026, so they move to v6.
export const legacySonioxRealtimeModelIds: readonly string[] = ["stt-rt-v4", "stt-rt-v5"];

// Reviewed async models the transcription worker may send to Soniox. The first one is the default for new work;
// v5 stays accepted only so work frozen before the switch can finish. Each one also needs an active row in
// public.recording_transcription_models_v1, so adding a model is always a code change plus a migration.
export const sonioxAsyncModelIds = ["stt-async-v6", "stt-async-v5"] as const;
export const DEFAULT_SONIOX_ASYNC_MODEL = sonioxAsyncModelIds[0];

// Readable names for the reviewed async models shown in Settings.
export const sonioxAsyncModelLabels: Record<(typeof sonioxAsyncModelIds)[number], string> = {
  "stt-async-v5": "Soniox async v5",
  "stt-async-v6": "Soniox async v6"
};

// isApprovedSonioxAsyncModel tells whether a model name is on the reviewed async allowlist above.
export function isApprovedSonioxAsyncModel(model: string): model is (typeof sonioxAsyncModelIds)[number] {
  return (sonioxAsyncModelIds as readonly string[]).includes(model);
}

const legacyAiModelAliases: Readonly<Record<string, (typeof aiModelIds)[number]>> = {
  "gemini-3.1-flash-lite": DEFAULT_GEMINI_MODEL_ID,
  "gemini-3.1-pro-preview": DEFAULT_GEMINI_MODEL_ID,
  "gemini-3.5-flash": DEFAULT_GEMINI_MODEL_ID,
  "gpt-5.6-sol": DEFAULT_AI_MODEL_ID,
  "gpt-5.6-terra": DEFAULT_AI_MODEL_ID,
  "gpt-5.6-luna": DEFAULT_AI_MODEL_ID,
  "gemini-3.6-flash": DEFAULT_GEMINI_MODEL_ID,
  "gpt-6.1-sol": DEFAULT_AI_MODEL_ID,
  "gpt-6-astra": "gpt-6.3-astra",
  "gpt-6-astra-low": "gpt-6.3-astra",
  "gpt-6-astra-medium": "gpt-6.3-astra",
  "mistral-large-2512": "mistral-large-4",
  "gpt-4.1-mini": DEFAULT_AI_MODEL_ID,
  "gpt-4.1-nano": DEFAULT_AI_MODEL_ID,
  "gpt-5.4": DEFAULT_AI_MODEL_ID,
  "gpt-5.4-mini": DEFAULT_AI_MODEL_ID,
  "gpt-5.4-nano": DEFAULT_AI_MODEL_ID
};

// normalizeAiModelId upgrades only explicitly known legacy picker values and leaves unknown input invalid.
export function normalizeAiModelId(value: unknown) {
  if (typeof value !== "string") {
    return value;
  }

  return aiModelIds.includes(value as (typeof aiModelIds)[number])
    ? value
    : legacyAiModelAliases[value] ?? value;
}

// getAiModelOption finds known model metadata for routing, price display and usage estimates.
export function getAiModelOption(modelId: string) {
  return getActiveAiModelOption(modelId) ?? legacyAiModelOptions.find((option) => option.id === modelId) ?? null;
}

export type ResolvedAiModelExecution = {
  option: AiModelOption;
  profileId: string;
  provider: AiProviderId;
  providerModel: string;
};

// resolveAiModelExecution validates a durable profile/provider snapshot and resolves its exact API model.
export function resolveAiModelExecution(input: {
  model: string;
  provider: unknown;
  providerConfig: unknown;
}): ResolvedAiModelExecution | null {
  const option: AiModelOption | null | undefined = legacyAiModelOptions.find((candidate) => candidate.id === input.model)
    ?? getActiveAiModelOption(input.model);

  if (!option || input.provider !== option.provider) {
    return null;
  }

  if (!input.providerConfig || typeof input.providerConfig !== "object" || Array.isArray(input.providerConfig)) {
    return null;
  }

  const providerConfig = input.providerConfig as Record<string, unknown>;
  const snapshottedProvider = providerConfig.provider;
  const snapshottedProviderModel = providerConfig.provider_model;
  const snapshottedReasoning = providerConfig.reasoning_effort;
  const snapshottedThinking = providerConfig.thinking_level;

  if (snapshottedProvider !== undefined && snapshottedProvider !== option.provider) {
    return null;
  }

  if (snapshottedProviderModel !== undefined && snapshottedProviderModel !== option.providerModel) {
    return null;
  }

  if (snapshottedReasoning !== undefined && snapshottedReasoning !== null && !(option.reasoningEfforts
    ? option.reasoningEfforts.includes(snapshottedReasoning as AiReasoningEffort)
    : snapshottedReasoning === option.reasoningEffort)) {
    return null;
  }

  if (snapshottedThinking !== undefined && snapshottedThinking !== null && snapshottedThinking !== option.geminiThinkingLevel) {
    return null;
  }

  return {
    option: { ...option, supportsTemperature: option.provider === "gemini"
      ? providerConfig.sampling_temperature_supported === true : option.supportsTemperature },
    profileId: option.id,
    provider: option.provider,
    providerModel: option.providerModel
  };
}

// getAiModelDescription returns provider-aware UI copy for a selected model.
export function getAiModelDescription(modelId: string) {
  const option = getAiModelOption(modelId);

  return option ? `${option.description} ${option.price}` : "Cena podle aktuálního ceníku providera.";
}

// isGeminiSamplingSupported separates Gemini 3 from Gemini 4, whose API asks clients to omit sampling parameters.
export function isGeminiSamplingSupported(option: AiModelOption) {
  return option.provider === "gemini" && !option.providerModel.startsWith("gemini-4-");
}

// supportsModelTemperature tells UI and provider callers whether sampling temperature should be sent.
export function supportsModelTemperature(modelId: string) {
  const option = getAiModelOption(modelId)
    ?? aiModelOptions.find((candidate) => candidate.providerModel === modelId)
    ?? null;

  return option?.supportsTemperature ?? !modelId.startsWith("gpt-5");
}

export type OpenAiModelId = (typeof openAiModelOptions)[number]["id"];
export type SonioxRealtimeModelId = (typeof sonioxRealtimeModelOptions)[number]["id"];
