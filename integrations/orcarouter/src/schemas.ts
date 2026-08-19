import { z } from '@botpress/sdk'

export const DEFAULT_MODEL_ID = 'orcarouter/auto'

export const modelId = z
  .enum(['orcarouter/auto', 'orcarouter/fusion', 'orcarouter/fusion-flash', 'orcarouter/fusion-mini'])
  .describe('Model to use for content generation')
  .placeholder(DEFAULT_MODEL_ID)

export type ModelId = z.infer<typeof modelId>
