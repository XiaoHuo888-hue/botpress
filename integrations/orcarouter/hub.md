# OrcaRouter Integration

This integration allows your bot to choose from a curated list of models from [OrcaRouter](https://www.orcarouter.ai) for content generation and chat completions.

[OrcaRouter](https://www.orcarouter.ai) is a model gateway that routes every request to the best available model for the task — reaching OpenAI, Anthropic, Google, DeepSeek, and 150+ models through a single API key. It also runs gateway-level, zero-trust security for AI agents on the same endpoint.

Usage is charged to the AI Spend of your workspace in Botpress Cloud at the same pricing (at cost) as directly with OrcaRouter.

## Getting Started

1. Create a free account at [orcarouter.ai](https://www.orcarouter.ai).
2. Get your API key from the [console](https://www.orcarouter.ai/console).
3. In Botpress, install the OrcaRouter integration and set the `ORCAROUTER_API_KEY` secret.
4. Select a model — we recommend starting with `orcarouter/auto`, which automatically routes each request to the best model for the task.

## Models

The integration exposes the OrcaRouter gateway routing models:

| Model                     | Description                                                             |
| ------------------------- | ----------------------------------------------------------------------- |
| `orcarouter/auto`         | Smart routing gateway — routes each request to the best available model |
| `orcarouter/fusion`       | Frontier-grade model via the gateway (1M context)                       |
| `orcarouter/fusion-flash` | Fast, efficient frontier model (200K context)                           |
| `orcarouter/fusion-mini`  | Compact, cost-efficient model (1M context)                              |

The full catalog of 150+ models available through the gateway can be found at [orcarouter.ai/models](https://www.orcarouter.ai/models).
