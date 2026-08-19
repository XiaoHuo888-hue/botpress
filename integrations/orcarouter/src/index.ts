import { llm } from '@botpress/common'
import OpenAI from 'openai'
import { DEFAULT_MODEL_ID, ModelId } from './schemas'
import * as bp from '.botpress'

const orcaRouterClient = new OpenAI({
  baseURL: 'https://api.orcarouter.ai/v1',
  apiKey: bp.secrets.ORCAROUTER_API_KEY,
})

const languageModels: Record<ModelId, llm.ModelDetails> = {
  'orcarouter/auto': {
    name: 'OrcaRouter Auto',
    description:
      'The OrcaRouter smart-routing gateway. Automatically routes each request to the best available model for the task based on your routing strategy, balancing quality, speed, and cost.',
    tags: ['recommended', 'general-purpose', 'agents'],
    input: {
      costPer1MTokens: 0,
      maxTokens: 1_000_000,
    },
    output: {
      costPer1MTokens: 0,
      maxTokens: 128_000,
    },
  },
  'orcarouter/fusion': {
    name: 'OrcaRouter Fusion',
    description:
      'OrcaRouter Fusion routes to a frontier-grade model via the gateway. Delivers state-of-the-art reasoning, coding, and agentic performance with a 1M-token context window.',
    tags: ['general-purpose', 'reasoning', 'coding', 'agents'],
    input: {
      costPer1MTokens: 0,
      maxTokens: 1_000_000,
    },
    output: {
      costPer1MTokens: 0,
      maxTokens: 128_000,
    },
  },
  'orcarouter/fusion-flash': {
    name: 'OrcaRouter Fusion Flash',
    description:
      'OrcaRouter Fusion Flash routes to a fast, efficient frontier model via the gateway. Optimized for high-volume workloads that need strong quality at low latency.',
    tags: ['general-purpose', 'low-cost'],
    input: {
      costPer1MTokens: 0,
      maxTokens: 200_000,
    },
    output: {
      costPer1MTokens: 0,
      maxTokens: 128_000,
    },
  },
  'orcarouter/fusion-mini': {
    name: 'OrcaRouter Fusion Mini',
    description:
      'OrcaRouter Fusion Mini routes to a compact, cost-efficient model via the gateway. Ideal for simple chatbots, summarization, and high-volume classification tasks.',
    tags: ['general-purpose', 'low-cost'],
    input: {
      costPer1MTokens: 0,
      maxTokens: 1_000_000,
    },
    output: {
      costPer1MTokens: 0,
      maxTokens: 128_000,
    },
  },
}

const provider = 'OrcaRouter'

export default new bp.Integration({
  register: async () => {},
  unregister: async () => {},
  actions: {
    generateContent: async ({ input, logger, metadata }) => {
      const output = await llm.openai.generateContent<ModelId>(
        <llm.GenerateContentInput>input,
        orcaRouterClient as any, // TODO: fix mismatch of openai version
        logger,
        {
          provider,
          models: languageModels,
          defaultModel: DEFAULT_MODEL_ID,
        }
      )
      metadata.setCost(output.botpress.cost)
      return output
    },
    listLanguageModels: async ({}) => {
      return {
        models: Object.entries(languageModels).map(([id, model]) => ({ id: <ModelId>id, ...model })),
      }
    },
  },
  channels: {},
  handler: async () => {},
})
