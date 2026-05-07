// .flue/agents/resumen.ts
import type { FlueContext } from "@flue/sdk/client";
import * as v from "valibot";

export const triggers = {};

export default async function ({ init, payload }: FlueContext) {
  const agent = await init({
    model: "anthropic/claude-sonnet-4-6",
  });

  const session = await agent.session();

  return await session.prompt(
    `Resume este texto en máximo ${payload.maxWords} palabras:

${payload.text}`,
    {
      result: v.object({
        summary: v.string(),
        important_points: v.array(v.string()),
      }),
    },
  );
}
