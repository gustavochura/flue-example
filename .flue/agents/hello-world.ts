// .flue/agents/hello-world.ts
import type { FlueContext } from "@flue/sdk/client";
import * as v from "valibot";

// Every agent needs a trigger. This agent is invoked as an API endpoint, via HTTP.
export const triggers = { webhook: true };

// The agent handler. Where the orchestration of the agent lives.
export default async function ({ init, payload }: FlueContext) {
  // `agent` -- Your initialized agent runtime including sandbox, tools, skills, etc.
  const agent = await init({ model: "anthropic/claude-sonnet-4-6" });
  const session = await agent.session();

  // prompt() sends a message in the session, triggering action.
  const result = await session.prompt(
    `Translate this to ${payload.language}: "${payload.text}"`,
    {
      // Pass a result schema to get typed, schema-validated data back from your agent.
      result: v.object({
        translation: v.string(),
        confidence: v.picklist(["low", "medium", "high"]),
      }),
    },
  );

  return result;
}
