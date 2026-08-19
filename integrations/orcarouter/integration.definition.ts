import { IntegrationDefinition, z } from '@botpress/sdk'
import { modelId } from 'src/schemas'
import llm from './bp_modules/llm'

export default new IntegrationDefinition({
  name: 'orcarouter',
  title: 'OrcaRouter',
  description:
    'Get access to a curated list of OrcaRouter gateway models for content generation and chat completions within your bot.',
  version: '1.0.0',
  readme: 'hub.md',
  icon: 'icon.svg',
  entities: {
    modelRef: {
      schema: z.object({
        id: modelId,
      }),
    },
  },
  secrets: {
    ORCAROUTER_API_KEY: {
      description: 'OrcaRouter API key',
    },
  },
  attributes: {
    category: 'AI Models',
    repo: 'botpress',
  },
}).extend(llm, ({ entities: { modelRef } }) => ({
  entities: { modelRef },
}))
